"""WhiskyDB — a whisky collection for Home Assistant.

WhiskyDB — international rework of ha-whisky (github.com/silventjeremie-lgtm/
ha-whisky), which itself derives from Millésime (github.com/Redsklns/ha-millesime,
MIT). Same architecture (local JSON storage, content-agnostic racks/slots,
self-served Lovelace card), own domain "whiskydb", a multilingual UI (12
languages, German as source language) and an OpenAI-compatible AI backend
(default: Mistral) instead of Gemini.

No 3D visualisation and no AI sommelier. No dependency on Whiskybase or any
other closed database — without an AI API key everything is manual entry,
no automatic fallback (documented limitation).
"""
from __future__ import annotations

import asyncio
import base64
import json
import time
import logging
import math
import os
import re
import uuid
from datetime import datetime

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession

_LOGGER = logging.getLogger(__name__)

DOMAIN    = "whiskydb"
PLATFORMS = ["sensor"]
DATA_FILE = "whiskydb_data.json"


def _read_manifest_version() -> str:
    """Reads the version from manifest.json — the SINGLE source of truth for
    the card's cache-busting (see _async_register_card, url = .../whisky-
    card.js?v=VERSION). REGRESSION FIXED HERE: a hand-duplicated VERSION
    constant was stuck at "1.0.0" while manifest.json and whisky-card.js
    moved on with every release (1.0.1, 1.0.2, 1.1.0, 1.2.0) — so the
    Lovelace resource URL never changed and the browser kept serving the
    very first cached whisky-card.js indefinitely, no matter which update
    was actually installed. By deriving VERSION from manifest.json, a single
    value bumped per release (already done for every release) is enough."""
    try:
        manifest_path = os.path.join(os.path.dirname(__file__), "manifest.json")
        with open(manifest_path, "r", encoding="utf-8") as f:
            return json.load(f).get("version") or "0.0.0"
    except Exception:
        return "0.0.0"


VERSION = _read_manifest_version()

# ── Whisky classification ─────────────────────────────────────────────────────
# Closed list used to validate whisky_meta.whisky_type. "Other" covers any
# unlisted style without blocking input.
WHISKY_TYPE_VALUES = [
    "Single Malt", "Blended Malt", "Blended Whisky", "Single Grain",
    "Bourbon", "Rye", "Tennessee Whiskey", "Corn Whiskey",
    "Irish Single Malt", "Irish Pot Still", "Japanese Whisky",
    "World Whisky", "Other",
]

# Cask examples — INDICATIVE only: the cask_type field stays a free string
# (too many real-world variants for a closed list, e.g. "2nd Fill Oloroso
# Sherry Hogshead"); this list only feeds the card's autocomplete.
CASK_TYPE_SUGGESTIONS = [
    "Bourbon", "First Fill Bourbon", "Refill Bourbon", "Sherry", "Oloroso",
    "PX", "Port", "Madeira", "Wine", "Virgin Oak", "Mizunara",
    "Multiple Casks", "Other",
]

# State of a PHYSICAL bottle (carried by each slot, not by the record —
# see _mk_slot below: you can own several bottles of the same whisky in
# different states).
BOTTLE_STATUS_VALUES = ("sealed", "opened", "finished")

# ── Tasting diary (tasting_log) ─────────────────────────────────────────────
# A tasting is an EVENT, not a possession: it may be linked to a collection
# whisky (linked_whisky_id) or stand completely free (sample, bar, friend's
# bottle). All extension fields are optional; entries written before v2.3.0
# keep working unchanged (legacy "rating" 0-5 stays untouched, never refilled).
TASTING_SOURCES = ("own_bottle", "sample", "bar", "friend", "festival", "shop", "other")

# Sub-scores 0-5 in 0.25 steps; the total is the WEIGHTED mean, rounded to the
# nearest 0.25 (ties round UP). Weights sum to 1.0. Quality stays purely
# sensory: price-performance and repurchase wish are separate (wishlist)
# fields and deliberately NOT part of the score.
SCORE_WEIGHTS = {
    "score_nose": 0.20,
    "score_taste": 0.35,
    "score_finish": 0.25,
    "score_complexity": 0.12,
    "score_presentation": 0.08,
}
SCORE_FIELDS = tuple(SCORE_WEIGHTS)

TASTING_TEXT_FIELDS = (
    "name", "distillery", "whisky_type", "region", "country", "place",
    "tasted_date", "comment", "source", "linked_whisky_id",
    "occasion", "company", "glass", "wishlist",
    "nose_notes", "palate_notes", "finish_notes", "official_notes",
)
TASTING_NUM_FIELDS = (
    "rating", "official_rating", "opened_minutes", "wishlist_price",
) + SCORE_FIELDS
TASTING_BOOL_FIELDS = ("water", "notes_revealed")

# Repurchase verdict (v2.6.0): a plain categorical field, NOT part of the
# quality score. wishlist_price (max price willing to pay) is only meaningful
# for "only_at_price". A tasting's verdict grounds the wishlist recommendation.
WISHLIST_VALUES = ("again", "only_at_price", "never")


def _validate_wishlist(raw) -> str:
    v = str(raw or "").strip()
    if v and v not in WISHLIST_VALUES:
        raise HomeAssistantError(
            f"Invalid wishlist '{v}' — must be one of: {', '.join(WISHLIST_VALUES)}")
    return v


def _round_quarter_up(x: float) -> float:
    """Nearest 0.25 step, ties round UP: floor(x*4 + 0.5) / 4."""
    return math.floor(x * 4 + 0.5 + 1e-9) / 4


def _score_value(raw) -> float | None:
    """Parses a 0-5 sub-score (0.25 steps enforced, ties up); None if unset/invalid."""
    if raw is None or str(raw).strip() == "":
        return None
    try:
        v = float(str(raw).replace(",", "."))
    except (TypeError, ValueError):
        return None
    if not 0 <= v <= 5:
        return None
    return _round_quarter_up(v)


def _apply_tasting_scores(entry: dict) -> None:
    """Recomputes score_total (0.25-rounded) and score_exact (2 decimals) from
    the sub-scores. Missing sub-scores are skipped and the weights renormalise
    over the ones present. No sub-score at all -> both None."""
    vals = {k: _score_value(entry.get(k)) for k in SCORE_FIELDS}
    vals = {k: v for k, v in vals.items() if v is not None}
    if not vals:
        entry["score_total"] = None
        entry["score_exact"] = None
        return
    wsum = sum(SCORE_WEIGHTS[k] for k in vals)
    exact = sum(SCORE_WEIGHTS[k] * vals[k] for k in vals) / wsum
    entry["score_exact"] = round(exact, 2)
    entry["score_total"] = _round_quarter_up(exact)

# ── Fields editable via the add_whisky/update_whisky services ───────────────
# Split into two groups: COMMON (record level, shared with any future
# beverage) and META (whisky_meta only). Service calls stay FLAT
# (as in Millésime): add_whisky(distillery=..., cask_type=...) instead of
# requiring a nested dict — easier to fill in from Developer Tools → Actions.
# Routing to whisky_meta is internal.
COMMON_FIELDS = [
    "image_url", "label_image_url", "label_image_discarded",
    "price", "current_value", "currency",
    "current_value_source", "current_value_date",
    "purchase_date", "purchase_location", "storage_location", "notes",
    "favorite", "rating", "barcode", "external_id", "external_url",
]

# Market value rule (v2.4.0): current_value is a researched MARKET price, kept
# strictly separate from the purchase price. Only regular retail prices count
# (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL — no promo/portal
# low prices; documented in services.yaml + card hint). current_value_date is
# REQUIRED whenever current_value > 0.
_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


# ── Security helpers (v2.8.2) ──────────────────────────────────────────────
# S4: only https:// URLs are accepted for stored link/image fields
# (no http mixed content, no data:/javascript:, no tracking pixels).
_URL_FIELDS_COMMON = ("image_url", "label_image_url", "external_url", "current_value_source_url")
_URL_FIELDS_META = ("whiskybase_url",)
_HTTPS_URL_RE = re.compile(r"^https://[^\s]+$", re.IGNORECASE)


def _check_https_field(container: dict, key: str, where: str) -> None:
    """Raises HomeAssistantError when a stored URL field is not https://."""
    val = str(container.get(key, "") or "").strip()
    if val and not _HTTPS_URL_RE.match(val):
        raise HomeAssistantError(
            f"{where}: only https:// URLs are allowed for '{key}' — got '{val[:80]}'."
        )


def _validate_record_urls(record: dict) -> None:
    for k in _URL_FIELDS_COMMON:
        _check_https_field(record, k, "whisky")
    meta = record.get("whisky_meta") or {}
    for k in _URL_FIELDS_META:
        _check_https_field(meta, k, "whisky_meta")


# S2: token bucket per AI action (per instance), 10 calls / 60 s each
_AI_RATE_BUCKETS: dict = {"photo": [], "research": []}


def _rate_allow(bucket: str, limit: int = 10, window: float = 60.0) -> bool:
    now = time.monotonic()
    ts = _AI_RATE_BUCKETS.setdefault(bucket, [])
    while ts and now - ts[0] > window:
        ts.pop(0)
    if len(ts) >= limit:
        return False
    ts.append(now)
    return True


def _ws_user_is_admin(connection) -> bool:
    """S2: KI-WS-Commands are admin-only (they trigger paid API calls)."""
    user = getattr(connection, "user", None)
    return bool(user and getattr(user, "is_admin", False))


# S3: analyze_photo input limits
_MAX_IMAGE_B64 = 8_000_000  # ~8 MB base64 ≈ 6 MB image
_ALLOWED_MIME = ("image/png", "image/jpeg", "image/webp")

# S5: plausibility bound for market values
MAX_CURRENT_VALUE = 1_000_000.0


def _validate_value_fields(record: dict) -> None:
    """Enforces the market-value rule on a whisky record: a current_value > 0
    must carry a current_value_date (YYYY-MM-DD); source should name a regular
    retail source. Raises HomeAssistantError otherwise."""
    try:
        cv = float(record.get("current_value") or 0)
    except (TypeError, ValueError):
        cv = 0.0
    if cv <= 0:
        return
    date = str(record.get("current_value_date") or "").strip()
    if not date:
        raise HomeAssistantError(
            "current_value requires current_value_date (YYYY-MM-DD) — market values "
            "must be traceable to a research date.")
    if not _DATE_RE.match(date):
        raise HomeAssistantError(f"current_value_date must be YYYY-MM-DD, got '{date}'.")
    # v2.8.2 (S5): plausibility bound — no market value above 1,000,000
    if cv > MAX_CURRENT_VALUE:
        raise HomeAssistantError(f"current_value above {MAX_CURRENT_VALUE:,.0f} is not plausible — rejected.")
META_FIELDS = [
    "distillery", "bottler", "brand", "expression",
    "country", "region", "distillery_location",
    "whisky_type",
    "age", "vintage", "bottling_year", "abv", "volume_ml",
    "chill_filtered", "natural_colour", "peated", "peat_level", "ppm",
    "maturation", "cask_type", "cask_number", "finish", "maturation_years",
    "batch", "edition", "bottle_number", "number_of_bottles",
    "limited_edition", "independent_bottler",
    "tasting_notes", "nose_notes", "palate_notes", "finish_notes",
    "whiskybase_id", "whiskybase_url",
]

# ── Data model ───────────────────────────────────────────────────────────────
# cellars[] : storage collections (physical structure, reused as-is from the
#             Millésime fork — already content-agnostic).
# whiskies[]: whisky records. One record = one product; slots[] = its
#             physical bottles (like wines[]/slots[] in Millésime).
DEFAULT_DATA: dict = {
    "cellars": [{"id": "main", "name": "Collection", "racks": []}],
    "whiskies": [],
    "tasting_log": [],
}


def _path(hass: HomeAssistant) -> str:
    return hass.config.path(DATA_FILE)


def _load(hass: HomeAssistant) -> dict:
    try:
        p = _path(hass)
        if os.path.exists(p):
            with open(p, "r", encoding="utf-8") as f:
                return json.load(f)
    except Exception as exc:
        _LOGGER.error("WhiskyDB — Lesefehler: %s", exc)
    return json.loads(json.dumps(DEFAULT_DATA))


def _save(hass: HomeAssistant, data: dict) -> None:
    try:
        with open(_path(hass), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    except Exception as exc:
        _LOGGER.error("WhiskyDB — Speicherfehler: %s", exc)


def _uid() -> str:
    return str(uuid.uuid4())[:8]


# ── Collection/slot helpers (taken verbatim from Millésime: the physical
#    storage structure is already content-agnostic) ──────────────────────────

def _cellars(d: dict) -> list[dict]:
    """List of collections/cabinets; guarantees that one always exists."""
    cs = d.setdefault("cellars", [])
    if not cs:
        cs.append({"id": "main", "name": "Collection", "racks": []})
    return cs


def _cellar(d: dict, cellar_id: str | None = None) -> dict:
    """Collection with the given ID, or the first one by default."""
    cs = _cellars(d)
    if cellar_id:
        for c in cs:
            if c.get("id") == cellar_id:
                return c
    return cs[0]


def _all_racks(d: dict) -> list[dict]:
    """All racks across all collections (rack_id stays unique)."""
    return [r for c in _cellars(d) for r in c.get("racks", [])]


def _rack_capacity(rk: dict) -> int:
    """Capacity of a rack: columns × shelves × levels (stacked)."""
    levels = max(1, min(4, int(rk.get("levels", 1) or 1)))
    return rk.get("columns", 8) * rk.get("shelves", 2) * levels


def _slot_taken(d: dict, rack_id: str, slot: int,
                exclude_whisky_id: str | None = None,
                exclude_slot_idx: int | None = None) -> bool:
    """Returns True if the slot is already occupied in this rack.

    An empty/falsy rack_id means "no assigned slot" (bottle counted in the
    collection without a physical placement — the card's v1 form does not
    offer a rack selector yet, see commit 6): such bottles can never collide
    with each other, otherwise only a single "unplaced" bottle could exist
    in the whole collection before the service refuses the following ones.
    """
    if not rack_id:
        return False
    for w in d.get("whiskies", []):
        for i, s in enumerate(w.get("slots", [])):
            if s["rack_id"] == rack_id and s["slot"] == slot:
                if w["id"] == exclude_whisky_id and exclude_slot_idx is not None and i == exclude_slot_idx:
                    continue
                return True
    return False


def _mk_slot(rack_id: str, slot: int, comment=None, size=None,
             bottle_status: str = "sealed") -> dict:
    """Builds a slot = ONE physical bottle.

    bottle_status/opened_date/remaining_percent live HERE (per bottle),
    not on the whisky record: you can own several bottles of the same
    whisky in different states (one opened, two sealed).
    """
    s: dict = {
        "rack_id": rack_id,
        "slot": slot,
        "bottle_status": bottle_status if bottle_status in BOTTLE_STATUS_VALUES else "sealed",
    }
    if comment:
        s["comment"] = str(comment)
    if size:
        s["size"] = str(size)
    return s


def _new_whisky_record(name: str, whisky_meta: dict | None = None, **fields) -> dict:
    """Builds a blank whisky record (common fields + nested whisky_meta).

    Used by the services (commit 3) and by the tests (commit 10) —
    centralises the exact shape of the object to avoid divergence.
    """
    record = {
        "id":               _uid(),
        "beverage_type":    "whisky",
        "name":             name,
        "image_url":        fields.get("image_url", ""),
        "label_image_url":  fields.get("label_image_url", ""),
        # v2.7.0: true after the user discarded the AI label — batch research
        # must NOT refill it (missing field = false, no migration needed)
        "label_image_discarded": bool(fields.get("label_image_discarded", False)),
        "price":            float(fields.get("price", 0) or 0),
        "current_value":    float(fields.get("current_value", 0) or 0),
        "current_value_source": str(fields.get("current_value_source", "") or "").strip(),
        "current_value_date":   str(fields.get("current_value_date", "") or "").strip(),
        "currency":         fields.get("currency", "EUR"),
        "purchase_date":    fields.get("purchase_date", ""),
        "purchase_location":fields.get("purchase_location", ""),
        "storage_location": fields.get("storage_location", ""),
        "notes":            fields.get("notes", ""),
        "favorite":         bool(fields.get("favorite", False)),
        "rating":           float(fields.get("rating", 0) or 0),
        "barcode":          fields.get("barcode", ""),
        "external_id":      fields.get("external_id", ""),
        "external_url":     fields.get("external_url", ""),
        "added_date":       fields.get("added_date") or datetime.now().strftime("%Y-%m-%d"),
        "slots":            fields.get("slots", []),
        "whisky_meta": {
            "distillery":          "",
            "bottler":              "",
            "brand":                "",
            "expression":           "",
            "country":              "",
            "region":               "",
            "distillery_location":  "",
            "whisky_type":          "",
            "age":                  "",
            "vintage":              "",
            "bottling_year":        "",
            "abv":                  0.0,
            "volume_ml":            700,
            "chill_filtered":       None,
            "natural_colour":       None,
            "peated":               None,
            "peat_level":           "",
            "ppm":                  0,
            "maturation":           "",
            "cask_type":            "",
            "cask_number":          "",
            "finish":               "",
            "maturation_years":     "",
            "batch":                "",
            "edition":              "",
            "bottle_number":        "",
            "number_of_bottles":    "",
            "limited_edition":      False,
            "independent_bottler":  False,
            "tasting_notes":        "",
            "nose_notes":           "",
            "palate_notes":         "",
            "finish_notes":         "",
            "whiskybase_id":        "",
            "whiskybase_url":       "",
            **(whisky_meta or {}),
        },
    }
    return record


# ── AI backend: OpenAI-compatible endpoint (Mistral, Ollama, LM Studio …) ───
# Instead of a proprietary Gemini call, WhiskyDB uses a generic
# OpenAI-compatible chat-completions endpoint. The default is Mistral
# (La Plateforme, https://console.mistral.ai) — any provider with
# /v1/chat/completions works (Ollama, LM Studio, OpenRouter, …).

AI_BASE_URL_DEFAULT = "https://api.mistral.ai/v1"


def _web_search_default(api_base: str) -> bool:
    """v2.7.0 default for the web-search toggle: ON at the Mistral endpoint
    (has the web_search tool), OFF at foreign endpoints (Ollama/LM Studio …
    have no web-search tool)."""
    return "api.mistral.ai" in (api_base or "")


def _web_search_supported(api_base: str) -> bool:
    """v2.7.1: web search runs ONLY at the Mistral endpoint — the
    web_search tool exists only via the Agents/Conversations API
    (api.mistral.ai), not via /v1/chat/completions and not at foreign
    endpoints."""
    return "api.mistral.ai" in (api_base or "")
AI_TEXT_MODEL       = "mistral-small-latest"
AI_VISION_MODEL     = "mistral-medium-latest"
AI_TEXT_FALLBACK    = "open-mistral-nemo"
AI_VISION_FALLBACK  = "mistral-medium-latest"

# Preferred models (in this order), once discovery has run.
# v2.6.1: pixtral-12b is deprecated (02.11.2025) and retired (31.12.2025) —
# removed from the vision lists; mistral-medium-latest / mistral-small-latest
# are the current multimodal Mistral models.
_PREF_TEXT = [
    "mistral-small-latest", "mistral-medium-latest", "mistral-large-latest",
    "open-mistral-nemo", "mistral-tiny",
]
_PREF_VISION = [
    "mistral-medium-latest", "mistral-small-latest",
]
_AI_MODELS: dict = {"text": None, "vision": None, "discovered": False}

ERR_QUOTA_EXCEEDED = "quota_exceeded"
ERR_INVALID_KEY    = "invalid_key"
ERR_UNAVAILABLE    = "service_unavailable"
ERR_PARSE_ERROR    = "parse_error"
ERR_NO_MODEL       = "no_model"
ERR_TIMEOUT        = "timeout"
ERR_TRUNCATED      = "truncated"
ERR_NO_KEY         = "no_key"


def _base_url(api_base: str) -> str:
    """Normalises the base URL: no trailing slash, no stale endpoint."""
    b = (api_base or AI_BASE_URL_DEFAULT).strip().rstrip("/")
    if b.endswith("/chat/completions"):
        b = b[: -len("/chat/completions")]
    return b


async def _discover_ai_models(hass: HomeAssistant, api_key: str, api_base: str) -> None:
    """Picks the actually available text/vision models via
    GET {base}/models (OpenAI-compatible: {"data": [{"id": ...}]}).
    Silent and non-blocking: on failure the stable fallbacks stay active."""
    if not api_key:
        return
    session = async_get_clientsession(hass)
    try:
        async with session.get(
            f"{_base_url(api_base)}/models",
            headers={"Authorization": f"Bearer {api_key}"},
            timeout=15,
        ) as resp:
            if resp.status != 200:
                _LOGGER.warning("WhiskyDB — Modell-Discovery: HTTP %s, Fallback aktiv", resp.status)
                return
            data = await resp.json(content_type=None)
    except Exception as exc:
        _LOGGER.warning("WhiskyDB — model discovery failed (%s), fallbacks active", exc)
        return

    available: set[str] = set()
    for m in data.get("data", []):
        mid = m.get("id") or ""
        if mid:
            available.add(mid)
    if not available:
        _LOGGER.warning("WhiskyDB — Modell-Discovery: leere Liste, Fallback aktiv")
        return

    def _pick(prefs: list[str], fallback: str) -> list[str]:
        chosen = [m for m in prefs if m in available]
        if fallback in available and fallback not in chosen:
            chosen.append(fallback)
        if not chosen:
            chosen = sorted(available)[:2]
        return chosen

    _AI_MODELS["text"] = _pick(_PREF_TEXT, AI_TEXT_FALLBACK)
    _AI_MODELS["vision"] = _pick(_PREF_VISION, AI_VISION_FALLBACK)
    _AI_MODELS["discovered"] = True
    _LOGGER.info("WhiskyDB — Modelle entdeckt: text=%s | vision=%s",
                 _AI_MODELS["text"], _AI_MODELS["vision"])


def _text_models() -> list[str]:
    return _AI_MODELS["text"] or [AI_TEXT_MODEL, AI_TEXT_FALLBACK]


def _vision_models() -> list[str]:
    return _AI_MODELS["vision"] or [AI_VISION_MODEL, AI_VISION_FALLBACK]


def _ai_error_code(status: int) -> str:
    if status == 429:
        return ERR_QUOTA_EXCEEDED
    if status in (401, 403):
        return ERR_INVALID_KEY
    return ERR_UNAVAILABLE


async def _ai_call(
    hass: HomeAssistant, api_key: str, api_base: str, models: list[str],
    messages: list[dict], timeout: int, label: str,
    temperature: float = 0.1, session=None,
    attempts: list | None = None,
) -> tuple[dict | None, str | None]:
    """Unified OpenAI-compatible chat-completions call.

    `attempts` is a list of (messages, use_response_format, tools) tried IN
    ORDER per model; on HTTP 400 the next attempt runs, after the last one the
    next model is tried. Default: [(messages, True, None), (messages, False, None)]
    — i.e. one retry without response_format (JSON mode) on 400. Photo analysis
    passes [(nested_image, True, None), (string_image, True, None)] instead:
    v2.6.1 first tries the OpenAI/Ollama-standard nested image_url object, and
    on HTTP 400 once retries with the plain-string variant that Mistral expects
    ({"type":"image_url","image_url":"data:...;base64,..."}), then moves to the
    next model. v2.7.1: no attempt carries tools anymore — the web_search
    tool is not supported on /v1/chat/completions (HTTP 400 invalid_tools);
    web research runs as a separate stage via the Agents/Conversations API
    (see _ai_agents_research). Immediate abort on 429/401/403."""
    session = session or async_get_clientsession(hass)
    saw_404 = saw_timeout = saw_other = False
    if attempts is None:
        attempts = [(messages, True, None), (messages, False, None)]

    for model in models:
        for msgs, use_rf, tools in attempts:
            body: dict = {
                "model": model,
                "messages": msgs,
                "temperature": temperature,
                "max_tokens": 2048,
            }
            if use_rf:
                body["response_format"] = {"type": "json_object"}
            if tools:
                body["tools"] = tools
            try:
                async with session.post(
                    f"{_base_url(api_base)}/chat/completions",
                    json=body,
                    headers={
                        "Authorization": f"Bearer {api_key}",
                        "Content-Type": "application/json",
                    },
                    timeout=timeout,
                ) as resp:
                    status = resp.status
                    if status == 200:
                        data = await resp.json(content_type=None)
                        _LOGGER.debug("%s: Antwort von %s", label, model)
                        return data, None
                    # v2.6.1: log the response body (first ~300 chars) on any
                    # non-200 so 400s are unambiguously explainable.
                    try:
                        snippet = (await resp.text())[:300]
                    except Exception:
                        snippet = "<unreadable>"
                    if status == 400:
                        _LOGGER.warning("%s: HTTP 400 bei %s — body: %.300s", label, model, snippet)
                        continue
                    if status == 404:
                        saw_404 = True
                        _LOGGER.warning("%s: model %s unavailable (404), falling back", label, model)
                        break
                    if status in (429, 401, 403):
                        saw_other = True
                        _LOGGER.warning("%s: HTTP %s bei %s — body: %.300s", label, status, model, snippet)
                        return None, _ai_error_code(status)
                    saw_other = True
                    _LOGGER.warning("%s: HTTP %s bei %s, Fallback — body: %.300s", label, status, model, snippet)
                    break
            except asyncio.TimeoutError:
                saw_timeout = True
                _LOGGER.warning("%s: timeout (%s, %ss)", label, model, timeout)
                break
            except Exception as exc:
                saw_other = True
                _LOGGER.warning("%s: error (%s) %s", label, model, exc)
                break

    if saw_404 and not saw_other and not saw_timeout:
        _LOGGER.error(
            "%s: NO usable model (%s). Check the API key and the endpoint's models.",
            label, ", ".join(models))
        if not _AI_MODELS["discovered"] and api_key:
            hass.async_create_task(_discover_ai_models(hass, api_key, api_base))
        return None, ERR_NO_MODEL
    if saw_timeout and not saw_other:
        return None, ERR_TIMEOUT
    return None, ERR_UNAVAILABLE


def _ai_text(data: dict) -> tuple[str, str]:
    """Usable answer of a chat-completions response + finish_reason
    ('length' = truncated because of the token limit)."""
    choice = (data.get("choices") or [{}])[0] or {}
    finish = choice.get("finish_reason") or ""
    msg = choice.get("message") or {}
    content = msg.get("content")
    if isinstance(content, list):  # some providers return content parts
        content = "".join(p.get("text", "") for p in content if isinstance(p, dict))
    return (content or "").strip(), finish


def _json_salvage(txt: str):
    """Rescues complete JSON objects from a response truncated by the
    token limit, instead of discarding everything because of one
    truncated trailing object."""
    if not txt:
        return None
    s = txt.strip()
    if s.startswith("["):
        objs, depth, start, in_str, esc = [], 0, None, False, False
        for i, ch in enumerate(s):
            if in_str:
                if esc:
                    esc = False
                elif ch == "\\":
                    esc = True
                elif ch == '"':
                    in_str = False
                continue
            if ch == '"':
                in_str = True
            elif ch == "{":
                if depth == 0:
                    start = i
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0 and start is not None:
                    frag = s[start:i + 1]
                    try:
                        objs.append(json.loads(frag))
                    except Exception:
                        pass
                    start = None
        return objs or None
    if s.startswith("{"):
        for cut in range(len(s), 0, -1):
            frag = s[:cut].rstrip().rstrip(",")
            for suffix in ("", "}", '"}', "]}", '"]}'):
                try:
                    return json.loads(frag + suffix)
                except Exception:
                    continue
            if len(s) - cut > 4000:
                break
    return None


def _ai_payload(data: dict):
    """JSON from an AI answer, tolerant of ```json wrappers, noise and
    responses truncated by the token limit."""
    raw, finish = _ai_text(data)
    if not raw.strip():
        raise ValueError(f"leere Antwort (finish_reason={finish or '?'})")
    txt = re.sub(r"^```(?:json)?\s*", "", raw.strip())
    txt = re.sub(r"\s*```$", "", txt).strip()
    try:
        return json.loads(txt)
    except Exception:
        pass
    for op, cl in (("{", "}"), ("[", "]")):
        i, j = txt.find(op), txt.rfind(cl)
        if i != -1 and j > i:
            try:
                return json.loads(txt[i:j + 1])
            except Exception:
                continue
    salvaged = _json_salvage(txt)
    if salvaged:
        _LOGGER.warning("WhiskyDB — Antwort abgeschnitten (finish_reason=%s), Teilinhalt gerettet", finish or "?")
        return salvaged
    raise ValueError(f"JSON not found (finish_reason={finish or '?'}, {len(raw)} characters)")


# ── AI system prompt WHISKY (deliberately kept German — functional) ──────────
# Critical point (inherited from the original): an independent bottler
# (Signatory Vintage, Gordon & MacPhail, Cadenhead's, Douglas Laing, Berry
# Bros. & Rudd, That Boutique-y Whisky Company ...) is NOT the distillery.
# The prompt names explicit examples to avoid this common confusion on
# independent-bottler labels.
_AI_SYSTEM_WHISKY = """\
Du bist ein weltweit erfahrener Whisky-Experte (Single Malt, Blended, Bourbon, \
Rye, japanischer Whisky ...) und kannst Flaschenetiketten lesen.

Analysiere die bereitgestellten Fotos: Vorderetikett, Rückenetikett, \
Kapsel/Verschluss, Tube oder Schachtel, falls sichtbar. Gib AUSSCHLIESSLICH \
ein gültiges JSON-Objekt {} zurück — ohne Markdown, ohne Backticks — mit \
genau diesen Feldern:
  name, distillery, bottler, brand, expression,
  country, region, whisky_type,
  age, vintage, bottling_year, abv, volume_ml,
  cask_type, finish, batch, edition, cask_number, bottle_number,
  limited_edition, peated,
  market_value, market_value_source, market_value_source_url, label_image_url,
  confidence_score, field_confidence

ABSOLUTE REGEL — NIE ETWAS ERFINDEN: Für JEDES Feld, das du nicht mit \
Sicherheit vom Bild ablesen oder zweifelsfrei herleiten kannst, gib JSON \
null zurück. Null ist immer besser als eine Vermutung. Nutze NIEMALS einen \
plausiblen, aber nicht ablesbaren Wert.

KRITISCHE UNTERSCHEIDUNG distillery / bottler — bei unabhängigen Abfüllungen \
steht der Name des Abfüllers meist viel größer auf dem Etikett als die \
Ursprungsdestillerie (die mitunter gar nicht auftaucht). Setze NIEMALS \
automatisch den auffälligsten Namen als Destillerie an. Bekannte \
unabhängige Abfüller — immer in "bottler", NIEMALS in "distillery": \
Signatory Vintage, Gordon & MacPhail, Cadenhead's, Douglas Laing \
(Old Particular, Xtra Old Particular ...), Berry Bros. & Rudd, That \
Boutique-y Whisky Company, Hunter Laing, The Single Cask, Adelphi. \
Beispiel: Ein Etikett "Signatory Vintage — Caol Ila 2012, 11 Year Old" \
ergibt bottler="Signatory Vintage" und distillery="Caol Ila" — niemals \
umgekehrt. Ist kein Destilleriename erkennbar, aber ein Abfüller, dann \
lasse "distillery" null, statt den Abfüllernamen zu übernehmen.

Feldregeln:
- name: vollständiger Name, wie er zu einem Sammlungseintrag passt \
  (z. B. "Caol Ila 11 Year Old — Signatory Vintage"), nie null, wenn ein \
  Etikett lesbar ist
- whisky_type: AUSSCHLIESSLICH einer dieser Werte, sonst null: \
  "Single Malt", "Blended Malt", "Blended Whisky", "Single Grain", \
  "Bourbon", "Rye", "Tennessee Whiskey", "Corn Whiskey", \
  "Irish Single Malt", "Irish Pot Still", "Japanese Whisky", \
  "World Whisky", "Other"
- age: Alter in Jahren als Zeichenkette (z. B. "16"), null bei NAS \
  (ohne Altersangabe)
- vintage / bottling_year: vierstellige Jahreszahl als Zeichenkette, oder null
- abv: Dezimalzahl (% vol, z. B. 43.0), null falls unlesbar
- volume_ml: Ganzzahl (meist 700), null falls unlesbar
- cask_type: Fasstyp als freier Text (z. B. "First Fill Oloroso Sherry \
  Butt"), null falls nicht angegeben
- peated: true/false nur wenn angegeben oder sicher ableitbar (z. B. \
  notorisch torfige Destillerie UND nichts widerspricht dem); im Zweifel \
  null — NICHT nur anhand des Destillerienamens raten
- limited_edition: true wenn "limited edition"/"limitierte Auflage"/\
sichtbare Nummerierung erkennbar, sonst null
- confidence_score: Dezimalzahl 0.0 bis 1.0 — GLOBALE Konfidenz der \
  Erkennung
- field_confidence: Objekt {"feld": 0.0-1.0, ...} — Konfidenz nur für die \
  tatsächlich ausgefüllten (nicht-null) Felder; null-Felder weglassen

RECHERCHE-FELDER (v2.7.0) — nur wenn du Websuche nutzen kannst, sonst ALLE \
null (NIEMALS aus dem Modellgedächtnis raten):
- market_value: üblicher AKTUELLER Fachhandelspreis in EUR (Zahl, z. B. \
  45.90) — NUR aus verifizierbaren Websuche-Treffern echter Shops \
  (whisky.de, whisky.com, whiskyfass.de, amazon.de, sonstiger Fachhandel). \
  KEINE Foren-, Auktions- oder Archivpreise. Ohne verifizierbaren Fund: null.
- market_value_source: Name des Shops, aus dem der Preis stammt (z. B. \
  "whisky.de"); null wenn kein market_value
- market_value_source_url: URL der Shop-Seite mit dem Preis; null falls unbekannt
- label_image_url: echte, öffentliche PRODUKTFOTO-URL dieser exakten Flasche \
  (identisches Etikett wie das Original — kein KI-generiertes Bild), aus \
  verifizierbaren Websuche-Treffern; null ohne verifizierbaren Fund

Falls das Bild erkennbar KEINE Whiskyflasche zeigt, gib \
{"name": null, "confidence_score": 0.0, "field_confidence": {}} zurück und \
lasse alle anderen Felder null.\
"""

# ── Currency (v2.8.0): base currency + manual reference rates ──────────────
DEFAULT_BASE_CURRENCY = "EUR"
# Reference rates "currency -> factor to base currency" (stand 2026-11;
# editable in the integration options, no live FX fetch in stage 1).
DEFAULT_FX_RATES = {
    "SEK": 0.085, "NOK": 0.080, "DKK": 0.134, "TRY": 0.021, "CZK": 0.041,
    "ILS": 0.24, "THB": 0.025, "IDR": 0.000058, "VND": 0.000037, "INR": 0.0097,
    "HUF": 0.0025, "PLN": 0.23, "GBP": 1.17,
}
# HA language -> preferred research market (renowned shops, see prompt)
_LANG_MARKET_HINT = {
    "sv": "Schweden — Systembolaget (systembolaget.se, Preise in SEK)",
    "nb": "Norwegen — Vinmonopolet (vinmonopolet.no, Preise in NOK)",
    "nn": "Norwegen — Vinmonopolet (vinmonopolet.no, Preise in NOK)",
    "fi": "Finnland — Alko (alko.fi, Preise in EUR)",
    "da": "Dänemark — renommierte dänische Fachhändler (Preise in DKK)",
    "de": "Deutschland — whisky.de, whiskyzone.de, whic.de (Preise in EUR)",
    "en": "UK/International — thewhiskyexchange.com, masterofmalt.com, whiskyshop.com (GBP)",
    "fr": "Frankreich — La Maison du Whisky (maisonduwhisky.com, EUR)",
    "es": "Spanien — renommierte spanische Fachhändler (EUR)",
    "it": "Italien — renommierte italienische Fachhändler (EUR)",
    "nl": "Niederlande — renommierte niederländische Fachhändler (EUR)",
    "pl": "Polen — renommierte polnische Fachhändler (PLN)",
    "pt": "Portugal — renommierte portugiesische Fachhändler (EUR)",
    "cs": "Tschechien — renommierte tschechische Fachhändler (CZK)",
    "hu": "Ungarn — renommierte ungarische Fachhändler (HUF)",
    "el": "Griechenland — renommierte griechische Fachhändler (EUR)",
    "tr": "Türkei — renommierte türkische Fachhändler (TRY)",
    "ru": "internationale Shops (USD/EUR)",
    "uk": "internationale Shops (USD/EUR)",
    "id": "internationale Shops (USD/EUR)",
    "vi": "internationale Shops (USD/EUR)",
    "th": "internationale Shops (USD/EUR)",
    "hi": "internationale Shops (USD/EUR)",
    "ca": "Spanien/Katalonien — renommierte Fachhändler (EUR)",
    "ja": "internationale Shops (USD/EUR)",
    "ko": "internationale Shops (USD/EUR)",
    "zh": "internationale Shops (USD/EUR)",
}
_ANCHOR_SHOPS = ("thewhiskyexchange.com, masterofmalt.com, whiskyshop.com, "
                 "systembolaget.se, vinmonopolet.no, alko.fi, maisonduwhisky.com, "
                 "whisky.de, whiskyzone.de, whic.de")


def _clean_currency(raw, default: str = DEFAULT_BASE_CURRENCY) -> str:
    """ISO-4217 check: 3 letters, uppercase; anything else -> default."""
    cur = str(raw or "").strip().upper()
    return cur if re.fullmatch(r"[A-Z]{3}", cur) else default


def _parse_fx_rates(raw) -> dict:
    """Parses the editable rate table: dict or text like 'SEK=0.085, NOK: 0.08'."""
    out: dict = {}
    if isinstance(raw, dict):
        items = raw.items()
        for k, v in items:
            cur = str(k).strip().upper()
            try:
                f = float(v)
            except (TypeError, ValueError):
                continue
            if re.fullmatch(r"[A-Z]{3}", cur) and f > 0:
                out[cur] = f
        return out
    for part in re.split(r"[,;\n]+", str(raw or "")):
        m = re.match(r"\s*([A-Za-z]{3})\s*[=: ]\s*([0-9]+(?:[.,][0-9]+)?)\s*$", part)
        if m:
            f = float(m.group(2).replace(",", "."))
            if f > 0:
                out[m.group(1).upper()] = f
    return out


def _entry_currency_cfg(entry) -> tuple:
    """(base_currency, fx_rates) from options, falling back to data/defaults."""
    base = _clean_currency(
        entry.options.get("base_currency") or entry.data.get("base_currency") or DEFAULT_BASE_CURRENCY
    )
    rates = _parse_fx_rates(entry.options.get("fx_rates", entry.data.get("fx_rates")))
    if not rates:
        rates = dict(DEFAULT_FX_RATES)
    return base, rates


def _lang_market_hint(language: str) -> str:
    base = (language or "de").split("-")[0].lower()
    return _LANG_MARKET_HINT.get(base, "International — " + _ANCHOR_SHOPS)


# ── Language switch: the AI answers in the user's HA language (i18n v2.1.0) ──
_AI_LANGUAGE_NAMES = {
    "de": "Deutsch", "en": "Englisch", "fr": "Französisch", "es": "Spanisch",
    "it": "Italienisch", "nl": "Niederländisch", "pt": "Portugiesisch",
    "zh": "Chinesisch", "ja": "Japanisch", "ko": "Koreanisch", "pl": "Polnisch",
    # v2.8.0: 16 additional languages
    "sv": "Schwedisch", "da": "Dänisch", "nb": "Norwegisch", "nn": "Norwegisch (Nynorsk)",
    "fi": "Finnisch", "tr": "Türkisch", "cs": "Tschechisch", "ru": "Russisch",
    "uk": "Ukrainisch", "hu": "Ungarisch", "ca": "Katalanisch", "el": "Griechisch",
    "id": "Indonesisch", "vi": "Vietnamesisch", "th": "Thailändisch", "hi": "Hindi",
}


def _ai_system_for(language: str) -> str:
    """System prompt + instruction for the user's answer language.

    The procedural prompt stays German (its JSON keys are fixed data-model
    identifiers); the answer language is set via instruction — LLMs follow
    this instruction reliably.
    """
    base = (language or "de").split("-")[0].lower()
    name = _AI_LANGUAGE_NAMES.get(base, "Deutsch")
    return _AI_SYSTEM_WHISKY + (
        f"\n\nSPRACHE DER ANTWORT: Antworte AUSSCHLIESSLICH auf {name}. "
        f"Beschreibende Textwerte (z. B. region) auf {name}; Eigennamen "
        "(Destillerie, Marke, Produktname) bleiben wie auf dem Etikett. "
        "JSON-Schlüssel und JSON-Struktur bleiben unverändert."
    )


def _safe_float_or_none(value):
    if value is None:
        return None
    try:
        return float(str(value).replace(",", "."))
    except (TypeError, ValueError):
        return None


def _safe_bool_or_none(value):
    if isinstance(value, bool):
        return value
    if value is None:
        return None
    s = str(value).strip().lower()
    if s in ("true", "1", "oui", "yes", "ja"):
        return True
    if s in ("false", "0", "non", "no", "nein"):
        return False
    return None


def _clean_str_or_none(value) -> str | None:
    if value is None:
        return None
    s = str(value).strip()
    return s or None


def _map_research_fields(parsed: dict, base_currency: str = DEFAULT_BASE_CURRENCY) -> dict:
    """v2.7.1: maps the research fields (market_value / market_value_source /
    market_value_source_url / label_image_url) onto the record's value/label
    fields. current_value_date = today (research date), only set when a
    verifiable market_value exists. The purchase price is NEVER touched here.
    No verifiable find -> null (anti-hallucination: never guess)."""
    mv = _safe_float_or_none(parsed.get("market_value"))
    source = _clean_str_or_none(parsed.get("market_value_source"))
    # Quelle ist Pflicht: ohne verifizierbare Quellenangabe (Shop-Name) wird
    # der Preis auf null gesetzt — niemals raten.
    # v2.8.2 (S5): Werte über der Plausibilitätsgrenze -> null statt Müll.
    current_value = round(mv, 2) if (mv is not None and 0 < mv <= MAX_CURRENT_VALUE and source) else None
    src_url = _clean_str_or_none(parsed.get("market_value_source_url")) if current_value else None
    # v2.8.2 (S4): nur https://-Quell-URLs werden übernommen
    if src_url and not _HTTPS_URL_RE.match(src_url):
        src_url = None
    label_url = _clean_str_or_none(parsed.get("label_image_url"))
    if label_url and not _HTTPS_URL_RE.match(label_url):
        label_url = None
    return {
        "current_value": current_value,
        "current_value_source": source if current_value else None,
        "current_value_source_url": src_url,
        "current_value_date": datetime.now().strftime("%Y-%m-%d") if current_value else None,
        # v2.8.0: ISO-4217 currency of the price; missing -> base currency
        "currency": _clean_currency(parsed.get("market_value_currency"), base_currency) if current_value else None,
        "label_image_url": label_url,
    }


_WHISKY_RESULT_FIELDS = (
    "name", "distillery", "bottler", "brand", "expression",
    "country", "region", "whisky_type",
    "age", "vintage", "bottling_year",
    "cask_type", "finish", "batch", "edition", "cask_number", "bottle_number",
)
_WHISKY_RESULT_FLOAT_FIELDS = ("abv",)
_WHISKY_RESULT_INT_FIELDS = ("volume_ml",)
_WHISKY_RESULT_BOOL_FIELDS = ("limited_edition", "peated")


def _parse_ai_whisky_response(raw: str, source: str, finish: str = "") -> tuple[dict | None, str | None]:
    """Parses the whisky AI's JSON answer.

    Every field stays None when the AI answered null or omitted the field —
    a value is never invented to make it look "nice" (null instead of
    hallucination). Gaps are shown by the card's validation screen, not by
    this parser.

    Returns: (result | None, error code | None).
    """
    if not raw:
        _LOGGER.warning("WhiskyDB — leere Antwort (%s, finish_reason=%s)", source, finish or "?")
        return None, ERR_TRUNCATED if finish == "length" else ERR_PARSE_ERROR

    txt = re.sub(r"^```(?:json)?\s*", "", raw.strip())
    txt = re.sub(r"\s*```$", "", txt)

    try:
        parsed = json.loads(txt)
    except json.JSONDecodeError:
        parsed = _json_salvage(txt)
        if not parsed:
            _LOGGER.warning(
                "WhiskyDB — JSON unlesbar (%s, finish_reason=%s, %d Zeichen): %.200s",
                source, finish or "?", len(txt), txt,
            )
            return None, ERR_TRUNCATED if finish == "length" else ERR_PARSE_ERROR

    if isinstance(parsed, list):
        parsed = parsed[0] if parsed else {}
    if not isinstance(parsed, dict):
        return None, ERR_PARSE_ERROR

    result: dict = {}
    for f in _WHISKY_RESULT_FIELDS:
        result[f] = _clean_str_or_none(parsed.get(f))
    for f in _WHISKY_RESULT_FLOAT_FIELDS:
        result[f] = _safe_float_or_none(parsed.get(f))
    for f in _WHISKY_RESULT_INT_FIELDS:
        v = _safe_float_or_none(parsed.get(f))
        result[f] = int(v) if v is not None else None
    for f in _WHISKY_RESULT_BOOL_FIELDS:
        result[f] = _safe_bool_or_none(parsed.get(f))

    if result.get("whisky_type") and result["whisky_type"] not in WHISKY_TYPE_VALUES:
        # Lenient normalization (case, whitespace)
        match = next((v for v in WHISKY_TYPE_VALUES
                      if v.lower() == result["whisky_type"].strip().lower()), None)
        result["whisky_type"] = match  # None if no match: "Other" is not forced

    # v2.7.0/2.7.1 research fields: mapped onto the record's value/label fields.
    result.update(_map_research_fields(parsed))

    score = _safe_float_or_none(parsed.get("confidence_score"))
    result["confidence_score"] = max(0.0, min(1.0, score)) if score is not None else None

    field_conf = parsed.get("field_confidence")
    result["field_confidence"] = (
        {k: max(0.0, min(1.0, v)) for k, v in field_conf.items() if isinstance(v, (int, float))}
        if isinstance(field_conf, dict) else {}
    )

    if not result.get("name") and not any(
        result.get(f) for f in _WHISKY_RESULT_FIELDS if f != "name"
    ):
        # Nothing usable: image not recognized as a whisky, or empty
        return None, None

    return result, None


async def _ai_analyze_whisky_photo(
    hass: HomeAssistant, image_b64: str, mime_type: str, api_key: str, api_base: str,
    language: str = "de", web_search: bool = False, base_currency: str = DEFAULT_BASE_CURRENCY,
    agent_id: str = "",
) -> tuple[dict | None, str | None]:
    """Analyses a whisky label photo using a vision-capable model.

    v2.6.1: image_url format is tried per model in two variants — first the
    nested object (OpenAI/Ollama standard), on HTTP 400 once the plain string
    variant that Mistral expects — then the next model (see _ai_call).
    v2.7.1: no tools on chat/completions; with web_search=True the market
    value + label research runs afterwards as stage 2 via the Agents API
    (see _ai_agents_research)."""
    data_url = f"data:{mime_type};base64,{image_b64}"
    msg_nested = [
        {"role": "system", "content": _ai_system_for(language)},
        {"role": "user", "content": [
            {"type": "text", "text": "Identifiziere diesen Whisky anhand dieses Fotos."},
            {"type": "image_url", "image_url": {"url": data_url}},
        ]},
    ]
    msg_string = [
        {"role": "system", "content": _ai_system_for(language)},
        {"role": "user", "content": [
            {"type": "text", "text": "Identifiziere diesen Whisky anhand dieses Fotos."},
            {"type": "image_url", "image_url": data_url},
        ]},
    ]
    # v2.7.1: no tools on chat/completions (web_search unsupported there → 400);
    # image variants only (v2.6.1 behavior). Web research is stage 2 below.
    attempts = [(msg_nested, True, None), (msg_string, True, None)]
    data, last_code = None, ERR_UNAVAILABLE
    for attempt in range(2):
        data, last_code = await _ai_call(
            hass, api_key, api_base, _vision_models(), msg_nested, 45, "WhiskyDB Foto",
            attempts=attempts,
        )
        if data is not None or last_code not in (ERR_UNAVAILABLE, ERR_TIMEOUT):
            break
        if attempt == 0:
            await asyncio.sleep(3.0)

    if data is None:
        _LOGGER.warning("WhiskyDB photo: no model succeeded (%s)", last_code)
        return None, last_code or ERR_UNAVAILABLE

    raw, finish = _ai_text(data)
    try:
        result, err = _parse_ai_whisky_response(raw, "photo", finish)
    except Exception as exc:
        _LOGGER.warning("WhiskyDB Foto: Lesefehler (%s)", exc)
        return None, ERR_TRUNCATED if finish == "length" else ERR_PARSE_ERROR
    # v2.7.1 stage 2: web research (market value + label) via Agents API,
    # query built from the recognised profile; fields stay null on failure
    if result is not None and web_search:
        meta_parts = [result.get("name"), result.get("distillery"), result.get("expression")]
        query = " ".join(str(p) for p in meta_parts if p)
        if query:
            research = await _ai_agents_research(hass, api_key, api_base, query, language, base_currency, agent_id)
            if research:
                result.update(research)
    _LOGGER.info("WhiskyDB photo: %s", "result found" if result else "nothing usable")
    return result, err


async def _ai_search_whisky_text(
    hass: HomeAssistant, query: str, api_key: str, api_base: str,
    language: str = "de", web_search: bool = False, base_currency: str = DEFAULT_BASE_CURRENCY,
    agent_id: str = "",
) -> tuple[dict | None, str | None]:
    """AI search by name (without an API key this function is never
    called, see the WebSocket handler). v2.7.1: plain chat/completions call
    without tools; with web_search=True the market value + label research
    runs afterwards as stage 2 via the Agents API (see _ai_agents_research)."""
    messages = [
        {"role": "system", "content": _ai_system_for(language)},
        {"role": "user", "content": f'Identifiziere diesen Whisky: "{query}"'},
    ]
    # v2.7.1: NO tools on /v1/chat/completions — the web_search tool is not
    # supported there (HTTP 400 invalid_tools). Web research is stage 2 via
    # the Agents/Conversations API (see _ai_agents_research below).
    data, code = await _ai_call(
        hass, api_key, api_base, _text_models(), messages, 30,
        f"WhiskyDB Text '{query}'", temperature=0.2,
    )
    if data is None:
        return None, code or ERR_UNAVAILABLE
    raw, finish = _ai_text(data)
    try:
        result, err = _parse_ai_whisky_response(raw, f"text:'{query}'", finish)
    except Exception as exc:
        _LOGGER.warning("WhiskyDB text error for '%s': %s", query, exc)
        return None, ERR_UNAVAILABLE
    # v2.7.1 stage 2: web research (market value + label) via Agents API —
    # merged into the result; fields stay null when it fails (no hallucination)
    if result is not None and web_search:
        research = await _ai_agents_research(hass, api_key, api_base, query, language, base_currency, agent_id)
        if research:
            result.update(research)
    return result, err


# ── v2.7.1: stage-2 web research via the Mistral Agents/Conversations API ───
# The web_search tool is NOT supported on /v1/chat/completions (HTTP 400
# invalid_tools) — only via the Agents/Conversations API (api.mistral.ai).
# One agent is created once and cached; each research action is exactly ONE
# stateless conversation (store:false) → exactly ONE billed web search, no
# model-fallback repeats (Mistral bills web searches separately, currently
# about $30 per 1,000 searches).
_AI_AGENT_INSTRUCTIONS = """\
Du bist ein Recherche-Assistent für eine Whisky-Sammlung. Du hast das \
Websuche-Tool. Antworte AUSSCHLIESSLICH mit einem gültigen JSON-Objekt {} \
(ohne Markdown, ohne Backticks) mit genau diesen Feldern:
  market_value, market_value_currency, market_value_source, market_value_source_url, label_image_url

ABSOLUTE REGEL — NIE ETWAS ERFINDEN:
- market_value: üblicher AKTUELLER Fachhandelspreis (Zahl) in DER WÄHRUNG \
  DES SHOPS/LANDES, NUR aus verifizierbaren Websuche-Treffern echter, \
  renommierter Shops (Anker: '" + _ANCHOR_SHOPS + "'; sonstiger \
  Fachhandel). KEINE Promo-, Aktions-, Auktions- oder Portale-Schnäppchenpreise, \
  KEINE Foren- oder Archivpreise. Ohne verifizierbaren Fund: null. NIEMALS aus \
  dem Modellgedächtnis raten.
- market_value_currency: ISO-4217-Code der Preiswährung (z. B. "SEK", "EUR", \
  "GBP") — Pflicht wenn market_value gesetzt, sonst null. Fehlt er, wird die \
  Basiswährung der Sammlung angenommen.
- market_value_source: Shop-Name des Preis-Funds; market_value_source_url: \
  URL der Shop-Seite (Pflicht wenn market_value gesetzt, sonst null)
- label_image_url: echte, öffentliche PRODUKTFOTO-URL dieser exakten Flasche \
  (identisches Etikett wie das Original, kein KI-generiertes Bild), aus \
  verifizierbaren Websuche-Treffern; null ohne verifizierbaren Fund.
"""


def _parse_ai_research_response(raw: str, base_currency: str = DEFAULT_BASE_CURRENCY) -> dict | None:
    """Parses the stage-2 research answer (strict JSON with market_value /
    market_value_source / market_value_source_url / label_image_url) and maps
    it onto the record fields. Returns None when nothing usable — fields then
    stay null (anti-hallucination)."""
    if not raw:
        return None
    txt = re.sub(r"^```(?:json)?\s*", "", raw.strip())
    txt = re.sub(r"\s*```$", "", txt)
    try:
        parsed = json.loads(txt)
    except json.JSONDecodeError:
        parsed = _json_salvage(txt)
    if isinstance(parsed, list):
        parsed = parsed[0] if parsed else {}
    if not isinstance(parsed, dict):
        return None
    mapped = _map_research_fields(parsed, base_currency)
    if not any(mapped.get(k) for k in ("current_value", "label_image_url")):
        return None
    return mapped


async def _ai_agents_research(
    hass: HomeAssistant, api_key: str, api_base: str, query: str, language: str = "de",
    base_currency: str = DEFAULT_BASE_CURRENCY, agent_id: str = "",
) -> dict | None:
    """v2.8.1 stage 2: ONE web-search call via the Conversations API —
    POST /v1/conversations with inline tools (store:false, NO agent creation).
    If a managed agent_id is configured (option), POST /v1/agents/completions
    is used instead (tier without agent/conversation creation rights).
    Mistral endpoint only. Returns mapped research fields or None on ANY
    failure (400/403/404 incl. tier restrictions, network, parse) — the card
    stays usable and the fields simply stay null (no hallucination)."""
    base = _base_url(api_base)
    if not _web_search_supported(base) or not api_key or not query.strip():
        return None
    session = async_get_clientsession(hass)
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}

    lang_name = _AI_LANGUAGE_NAMES.get((language or "de").split("-")[0].lower(), "Deutsch")
    market_hint = _lang_market_hint(language)
    user_msg = (
        f'Recherchiere per Websuche für diesen Whisky: "{query}". '
        f'Bevorzugter Markt (aus der Anfragesprache): {market_hint}. '
        f'Preis in der Währung des Shops/Landes angeben und den ISO-4217-Code als '
        f'market_value_currency mitliefern; Quelle (Shop-Name + Domain) ist Pflicht, '
        f'sonst null. Antworte AUSSCHLIESSLICH auf {lang_name} mit dem JSON-Objekt '
        "(market_value, market_value_currency, market_value_source, market_value_source_url, label_image_url)."
    )
    # v2.8.3: the Conversations request schema only allows "user"/"assistant"
    # roles inside inputs — a "system" entry is rejected with HTTP 422
    # (literal_error). The system text is therefore embedded as a prefix of
    # the first user message (schema-stable).
    inputs = [
        {"role": "user", "content": _AI_AGENT_INSTRUCTIONS + "\n\n" + user_msg},
    ]
    agent_id = (agent_id or "").strip()
    if agent_id:
        # managed agent (created manually in the Mistral console, web_search
        # tool attached there) — no agent creation needed
        url = f"{base}/agents/completions"
        # v2.8.4: sampler params live in completion_args (top-level temperature
        # is extra_forbidden in the request schema -> HTTP 422)
        body = {"agent_id": agent_id, "store": False, "inputs": inputs,
                "completion_args": {"temperature": 0.1}}
    else:
        # v2.8.1: stateless conversation with INLINE tools = exactly ONE billed
        # web search; no POST /v1/agents (agent create) anymore.
        # v2.8.4: only schema-conform top-level fields; temperature in
        # completion_args (top-level temperature -> HTTP 422 extra_forbidden).
        url = f"{base}/conversations"
        body = {"model": "mistral-small-latest", "store": False, "inputs": inputs,
                "tools": [{"type": "web_search"}],
                "completion_args": {"temperature": 0.1}}
    try:
        async with session.post(url, json=body, headers=headers, timeout=45) as resp:
            if resp.status != 200:
                snippet = (await resp.text())[:300]
                ep = url.rsplit("/", 1)[-1]
                if resp.status in (400, 403):
                    _LOGGER.warning(
                        "WhiskyDB research: %s HTTP %s — body: %.300s | Hinweis: Tier erlaubt "
                        "keine Conversations-/Agent-Nutzung? agent_id-Option setzen (Managed "
                        "Agent mit web_search in der Mistral-Konsole anlegen) oder API-Key/"
                        "Tier prüfen. Felder bleiben null (keine Halluzination).", ep, resp.status, snippet)
                else:
                    _LOGGER.warning("WhiskyDB research: %s HTTP %s — body: %.300s "
                                    "(fields stay null, no hallucination)", ep, resp.status, snippet)
                return None
            data = await resp.json(content_type=None)
    except Exception as exc:
        _LOGGER.warning("WhiskyDB research: request to %s failed (%s)", url, exc)
        return None

    # 3) extract the assistant text from outputs and parse strict JSON
    text = ""
    for out in data.get("outputs") or []:
        if isinstance(out, dict) and out.get("type") == "message.output":
            content = out.get("content")
            if isinstance(content, str):
                text = content
            elif isinstance(content, list):
                text = "".join(p.get("text", "") for p in content if isinstance(p, dict) and p.get("type") == "text")
            if text:
                break
    result = _parse_ai_research_response(text, base_currency)
    if result:
        _LOGGER.info("WhiskyDB research: value=%s source=%s label=%s",
                     result.get("current_value"), result.get("current_value_source"),
                     "yes" if result.get("label_image_url") else "no")
    return result


# ── Lovelace card: self-served (taken verbatim from the Millésime fork) ─────

_CARD_URL_PATH = "/whiskydb/whisky-card.js"


async def _async_register_card(hass: HomeAssistant) -> None:
    """Serves whisky-card.js from the integration and adds it to the Lovelace resources."""
    card_path = os.path.join(os.path.dirname(__file__), "whisky-card.js")
    if not os.path.exists(card_path):
        _LOGGER.error("WhiskyDB: whisky-card.js NICHT GEFUNDEN (%s)", card_path)
        return

    url = f"{_CARD_URL_PATH}?v={VERSION}"

    served = hass.data[DOMAIN].get("_card_http_done")
    if not served:
        ok = False
        try:
            from homeassistant.components.http import HomeAssistantView
            from aiohttp import web

            class _WhiskyCardView(HomeAssistantView):
                url = _CARD_URL_PATH
                name = "whiskydb:card"
                requires_auth = False

                async def get(self, request):
                    return web.FileResponse(card_path)

            hass.http.register_view(_WhiskyCardView())
            ok = True
            _LOGGER.warning("WhiskyDB: card served via HTTP view: %s", _CARD_URL_PATH)
        except Exception as exc:
            _LOGGER.warning("WhiskyDB: HTTP view failed (%s), trying static path", exc)
            try:
                from homeassistant.components.http import StaticPathConfig
                await hass.http.async_register_static_paths(
                    [StaticPathConfig(_CARD_URL_PATH, card_path, False)]
                )
                ok = True
                _LOGGER.warning("WhiskyDB: card served via static path")
            except Exception as exc2:
                _LOGGER.error("WhiskyDB: card cannot be served (%s)", exc2)

        if ok:
            hass.data[DOMAIN]["_card_http_done"] = True

    try:
        lovelace = hass.data.get("lovelace")
        resources = getattr(lovelace, "resources", None) if lovelace else None

        if resources is None:
            from homeassistant.components.frontend import add_extra_js_url
            add_extra_js_url(hass, url)
            _LOGGER.warning("WhiskyDB: Karte injiziert (Lovelace YAML-Modus) → %s", url)
            return

        if not resources.loaded:
            await resources.async_load()

        existing = [r for r in resources.async_items() if _CARD_URL_PATH in (r.get("url") or "")]
        if existing:
            for r in existing:
                if r.get("url") != url:
                    await resources.async_update_item(r["id"], {"res_type": "module", "url": url})
                    _LOGGER.warning("WhiskyDB: resource updated → %s", url)
        else:
            await resources.async_create_item({"res_type": "module", "url": url})
            _LOGGER.warning("WhiskyDB: resource created → %s", url)
    except Exception as exc:
        _LOGGER.error("WhiskyDB: could not register Lovelace resource (%s) — add %s manually",
                      exc, url)


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up WhiskyDB."""
    hass.data.setdefault(DOMAIN, {})
    data = await hass.async_add_executor_job(_load, hass)

    ai_key = (
        entry.options.get("ai_api_key")
        or entry.data.get("ai_api_key")
        or ""
    ).strip()
    ai_base = (
        entry.options.get("ai_base_url")
        or entry.data.get("ai_base_url")
        or AI_BASE_URL_DEFAULT
    ).strip().rstrip("/")

    ai_base = ai_base or AI_BASE_URL_DEFAULT
    ai_web = entry.options.get(
        "ai_web_search", entry.data.get("ai_web_search", _web_search_default(ai_base))
    )
    base_currency, fx_rates = _entry_currency_cfg(entry)
    hass.data[DOMAIN][entry.entry_id] = {
        "data":           data,
        "ai_key":         ai_key,
        "ai_base_url":    ai_base,
        "ai_web_search":  bool(ai_web),
        "base_currency":  base_currency,
        "fx_rates":       fx_rates,
        "agent_id":       str(entry.options.get("agent_id") or entry.data.get("agent_id") or "").strip(),
    }

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))

    # Discover available AI models in the background (stable fallbacks
    # until discovery completes) — see _discover_ai_models.
    if ai_key:
        hass.async_create_task(_discover_ai_models(hass, ai_key, ai_base))

    await _async_register_card(hass)

    # ── WebSocket: photo / text recognition ───────────────────────────────────

    @websocket_api.websocket_command({
        vol.Required("type"):      "whiskydb/analyze_photo",
        vol.Required("image_b64"): str,
        vol.Required("mime_type"): str,
        vol.Optional("language", default="de"): str,
    })
    @websocket_api.async_response
    async def ws_analyze_photo(hass: HomeAssistant, connection, msg: dict) -> None:
        # v2.8.2 (S2): KI commands are admin-only and rate-limited (paid API calls)
        if not _ws_user_is_admin(connection):
            connection.send_result(msg["id"], {"result": None, "error": "admin_required"})
            return
        if not _rate_allow("photo"):
            connection.send_result(msg["id"], {"result": None, "error": "rate_limited"})
            return
        # v2.8.2 (S3): input limits for the image payload
        if len(str(msg.get("image_b64") or "")) > _MAX_IMAGE_B64:
            connection.send_result(msg["id"], {"result": None, "error": "image_too_large"})
            return
        if str(msg.get("mime_type") or "").lower() not in _ALLOWED_MIME:
            connection.send_result(msg["id"], {"result": None, "error": "unsupported_mime"})
            return
        gkey = hass.data[DOMAIN][entry.entry_id]["ai_key"]
        gbase = hass.data[DOMAIN][entry.entry_id]["ai_base_url"]
        gweb = hass.data[DOMAIN][entry.entry_id].get("ai_web_search", False)
        if not gkey:
            connection.send_result(msg["id"], {"result": None, "error": ERR_NO_KEY})
            return
        result, err = await _ai_analyze_whisky_photo(hass, msg["image_b64"], msg["mime_type"], gkey, gbase, msg.get("language", "de"), web_search=gweb, agent_id=hass.data[DOMAIN][entry.entry_id].get("agent_id", ""))
        connection.send_result(msg["id"], {"result": result, "error": err})

    websocket_api.async_register_command(hass, ws_analyze_photo)

    @websocket_api.websocket_command({
        vol.Required("type"):  "whiskydb/search_whisky",
        vol.Required("query"): str,
        vol.Optional("language", default="de"): str,
    })
    @websocket_api.async_response
    async def ws_search_whisky(hass: HomeAssistant, connection, msg: dict) -> None:
        # v2.8.2 (S2): admin-only + rate-limited
        if not _ws_user_is_admin(connection):
            connection.send_result(msg["id"], {"result": None, "error": "admin_required"})
            return
        if not _rate_allow("research"):
            connection.send_result(msg["id"], {"result": None, "error": "rate_limited"})
            return
        gkey = hass.data[DOMAIN][entry.entry_id]["ai_key"]
        gbase = hass.data[DOMAIN][entry.entry_id]["ai_base_url"]
        gweb = hass.data[DOMAIN][entry.entry_id].get("ai_web_search", False)
        query = (msg.get("query") or "").strip()
        if not gkey:
            connection.send_result(msg["id"], {"result": None, "error": ERR_NO_KEY})
            return
        if len(query) < 3:
            connection.send_result(msg["id"], {"result": None, "error": None})
            return
        gcur = hass.data[DOMAIN][entry.entry_id].get("base_currency", DEFAULT_BASE_CURRENCY)
        result, err = await _ai_search_whisky_text(hass, query, gkey, gbase, msg.get("language", "de"), web_search=gweb, base_currency=gcur, agent_id=hass.data[DOMAIN][entry.entry_id].get("agent_id", ""))
        connection.send_result(msg["id"], {"result": result, "error": err})

    websocket_api.async_register_command(hass, ws_search_whisky)

    # ── WebSocket: research_whisky (v2.7.0 — market value + label for one record)
    # Text research for an existing record (by name + distillery + expression);
    # with the web-search option enabled this also returns current_value /
    # current_value_source / current_value_date / label_image_url. The card
    # fills ONLY empty fields from the result — never the purchase price.

    @websocket_api.websocket_command({
        vol.Required("type"):      "whiskydb/research_whisky",
        vol.Required("whisky_id"): str,
        vol.Optional("language", default="de"): str,
    })
    @websocket_api.async_response
    async def ws_research_whisky(hass: HomeAssistant, connection, msg: dict) -> None:
        # v2.8.2 (S2): admin-only + rate-limited
        if not _ws_user_is_admin(connection):
            connection.send_result(msg["id"], {"result": None, "error": "admin_required"})
            return
        if not _rate_allow("research"):
            connection.send_result(msg["id"], {"result": None, "error": "rate_limited"})
            return
        gkey = hass.data[DOMAIN][entry.entry_id]["ai_key"]
        gbase = hass.data[DOMAIN][entry.entry_id]["ai_base_url"]
        gweb = hass.data[DOMAIN][entry.entry_id].get("ai_web_search", False)
        gcur = hass.data[DOMAIN][entry.entry_id].get("base_currency", DEFAULT_BASE_CURRENCY)
        if not gkey:
            connection.send_result(msg["id"], {"result": None, "error": ERR_NO_KEY})
            return
        d = await hass.async_add_executor_job(_load, hass)
        w = next((x for x in d.get("whiskies", []) if x.get("id") == msg["whisky_id"]), None)
        if not w:
            connection.send_result(msg["id"], {"result": None, "error": "not_found"})
            return
        meta = w.get("whisky_meta") or {}
        query = " ".join(str(p) for p in [w.get("name"), meta.get("distillery"), meta.get("expression")] if p)
        result, err = await _ai_search_whisky_text(hass, query, gkey, gbase, msg.get("language", "de"), web_search=gweb, base_currency=gcur, agent_id=hass.data[DOMAIN][entry.entry_id].get("agent_id", ""))
        connection.send_result(msg["id"], {"result": result, "error": err})

    websocket_api.async_register_command(hass, ws_research_whisky)

    # ── WebSocket: get_data (full load for the card) ───────────────────────────

    @websocket_api.websocket_command({vol.Required("type"): "whiskydb/get_data"})
    @websocket_api.async_response
    async def ws_get_data(hass: HomeAssistant, connection, msg: dict) -> None:
        result = await hass.async_add_executor_job(_load, hass)
        # v2.8.0: locale context for the card (Intl formatting, currency conversion)
        rt = hass.data[DOMAIN][entry.entry_id]
        result["base_currency"] = rt.get("base_currency", DEFAULT_BASE_CURRENCY)
        result["fx_rates"] = rt.get("fx_rates", dict(DEFAULT_FX_RATES))
        connection.send_result(msg["id"], result)

    websocket_api.async_register_command(hass, ws_get_data)

    # ── WebSocket: subscribe_updates (live refresh for ALL users) ──────────────
    # HA's websocket API only allows admins to subscribe_events() on custom
    # events, so non-admin users (e.g. a second household account) received
    # "Unauthorized" errors and no auto-refresh. The card subscribes through
    # this command instead: no admin required, one message per data mutation.

    @websocket_api.websocket_command({vol.Required("type"): "whiskydb/subscribe_updates"})
    @websocket_api.async_response
    async def ws_subscribe_updates(hass: HomeAssistant, connection, msg: dict) -> None:
        def _forward(event) -> None:
            connection.send_message(websocket_api.event_message(msg["id"], {}))

        connection.subscriptions[msg["id"]] = hass.bus.async_listen(f"{DOMAIN}_updated", _forward)
        connection.send_result(msg["id"])

    websocket_api.async_register_command(hass, ws_subscribe_updates)

    # ── Services ──────────────────────────────────────────────────────────────

    def _get() -> dict:
        return hass.data[DOMAIN][entry.entry_id]["data"]

    async def _persist(d: dict) -> None:
        hass.data[DOMAIN][entry.entry_id]["data"] = d
        await hass.async_add_executor_job(_save, hass, d)
        hass.bus.async_fire(f"{DOMAIN}_updated", {})

    def _call_rack_id(call: ServiceCall, default: str = "") -> str:
        v = call.data.get("rack_id")
        return default if v is None else v

    def _find_whisky(d: dict, whisky_id: str) -> dict | None:
        return next((w for w in d.get("whiskies", []) if w["id"] == whisky_id), None)

    # ── Racks ──────────────────────────────────────────────────────────────────

    async def svc_add_rack(call: ServiceCall) -> None:
        d = _get()
        cellar = _cellar(d, call.data.get("cellar_id"))
        cols = int(call.data.get("columns", 6))
        shelves = int(call.data.get("shelves", 3))
        levels = max(1, min(4, int(call.data.get("levels", 1))))
        rack = {
            "id":      _uid(),
            "name":    call.data.get("name", f"Rack {len(cellar['racks']) + 1}"),
            "columns": cols, "shelves": shelves, "levels": levels,
            "slots":   cols * shelves * levels,
        }
        cellar["racks"].append(rack)
        await _persist(d)

    async def svc_update_rack(call: ServiceCall) -> None:
        d = _get()
        rid = _call_rack_id(call)
        for r in _all_racks(d):
            if r["id"] == rid:
                for k in ("name", "columns", "shelves"):
                    if k in call.data:
                        r[k] = call.data[k]
                if "levels" in call.data:
                    r["levels"] = max(1, min(4, int(call.data["levels"])))
                r["slots"] = _rack_capacity(r)
                break
        else:
            raise HomeAssistantError(f"Rack not found: {rid}")
        await _persist(d)

    async def svc_remove_rack(call: ServiceCall) -> None:
        d = _get()
        rid = _call_rack_id(call)
        for c in _cellars(d):
            c["racks"] = [r for r in c["racks"] if r["id"] != rid]
        for w in d["whiskies"]:
            w["slots"] = [s for s in w["slots"] if s["rack_id"] != rid]
        # A record without a slot is NOT deleted automatically (unlike the
        # wine fork): a "finished" bottle can legitimately have no relevant
        # occupied slot while remaining a valid tasting history. Only
        # remove_whisky deletes a record.
        await _persist(d)

    # ── Collections ────────────────────────────────────────────────────────────

    async def svc_add_cellar(call: ServiceCall) -> None:
        d = _get()
        cs = _cellars(d)
        cs.append({"id": _uid(), "name": call.data.get("name", f"Collection {len(cs) + 1}"), "racks": []})
        await _persist(d)

    async def svc_rename_cellar(call: ServiceCall) -> None:
        d = _get()
        cellar = _cellar(d, call.data.get("cellar_id"))
        cellar["name"] = call.data.get("name", "Collection")
        await _persist(d)

    async def svc_remove_cellar(call: ServiceCall) -> None:
        d = _get()
        cid = call.data.get("cellar_id")
        cs = _cellars(d)
        target = next((c for c in cs if c.get("id") == cid), None)
        if not target:
            raise HomeAssistantError(f"Collection not found: {cid}")
        if len(cs) <= 1:
            raise HomeAssistantError("The last collection cannot be deleted.")
        if target.get("racks"):
            raise HomeAssistantError(
                "This collection still contains racks — move or remove them first."
            )
        d["cellars"] = [c for c in cs if c.get("id") != cid]
        await _persist(d)

    # ── Whisky records ─────────────────────────────────────────────────────────

    async def svc_add_whisky(call: ServiceCall) -> None:
        """Creates a new whisky record.

        Two placement modes, not combinable in one call:
        - rack_id given: ONE bottle placed at a precise slot.
        - rack_id absent: `quantity` bottles WITHOUT an assigned slot
          (rack_id=""), all with status `initial_status` — this is the
          path taken by the card's v1 form (commit 6), which does
          not offer a rack selector yet.
        """
        d = _get()
        name = str(call.data.get("name", "")).strip()
        if not name:
            raise HomeAssistantError("The whisky name is required.")
        initial_status = call.data.get("initial_status", "sealed")
        if initial_status not in BOTTLE_STATUS_VALUES:
            initial_status = "sealed"
        rack_id = call.data.get("rack_id")
        if rack_id:
            slot = int(call.data.get("slot", 0))
            if _slot_taken(d, rack_id, slot):
                raise HomeAssistantError(f"Slot No. {slot + 1} in this rack is already occupied.")
            slots = [_mk_slot(rack_id, slot, call.data.get("slot_comment"), bottle_status=initial_status)]
        else:
            qty = max(1, int(call.data.get("quantity", 1)))
            slots = [_mk_slot("", 0, bottle_status=initial_status) for _ in range(qty)]
        meta = {k: call.data[k] for k in META_FIELDS if k in call.data}
        common = {k: call.data[k] for k in COMMON_FIELDS if k in call.data}
        record = _new_whisky_record(name, whisky_meta=meta, slots=slots, **common)
        _validate_value_fields(record)
        _validate_record_urls(record)  # v2.8.2 (S4)
        d["whiskies"].append(record)
        await _persist(d)
        hass.bus.async_fire(f"{DOMAIN}_bottle_added", {"whisky_id": record["id"], "name": name})

    async def svc_update_whisky(call: ServiceCall) -> None:
        """Updates a whisky record's metadata (common fields + whisky_meta)."""
        d = _get()
        whisky_id = call.data["whisky_id"]
        w = _find_whisky(d, whisky_id)
        if not w:
            raise HomeAssistantError(f"Whisky not found: {whisky_id}")
        if "name" in call.data:
            w["name"] = str(call.data["name"]).strip() or w["name"]
        for k in COMMON_FIELDS:
            if k in call.data:
                w[k] = call.data[k]
        for k in META_FIELDS:
            if k in call.data:
                w["whisky_meta"][k] = call.data[k]
        _validate_value_fields(w)
        _validate_record_urls(w)  # v2.8.2 (S4): only https:// URLs are stored
        await _persist(d)

    async def svc_remove_whisky(call: ServiceCall) -> None:
        """Deletes a whisky record and all of its slots."""
        d = _get()
        d["whiskies"] = [w for w in d["whiskies"] if w["id"] != call.data["whisky_id"]]
        await _persist(d)

    # ── Slots (physical bottles) ──────────────────────────────────────────────

    async def svc_add_slot(call: ServiceCall) -> None:
        """Adds a physical bottle to an existing whisky record."""
        d = _get()
        whisky_id = call.data["whisky_id"]
        rack_id = _call_rack_id(call)
        slot = int(call.data.get("slot", 0))
        if _slot_taken(d, rack_id, slot):
            raise HomeAssistantError(f"Slot No. {slot + 1} in this rack is already occupied.")
        w = _find_whisky(d, whisky_id)
        if not w:
            raise HomeAssistantError(f"Whisky not found: {whisky_id}")
        w["slots"].append(_mk_slot(rack_id, slot, call.data.get("comment"), call.data.get("size")))
        await _persist(d)

    async def svc_update_slot(call: ServiceCall) -> None:
        """Changes a bottle's format or comment without moving it."""
        d = _get()
        w = _find_whisky(d, call.data["whisky_id"])
        if not w:
            raise HomeAssistantError(f"Whisky not found: {call.data['whisky_id']}")
        slot_idx = int(call.data.get("slot_idx", 0))
        if slot_idx >= len(w["slots"]):
            raise HomeAssistantError(f"Invalid slot index {slot_idx} for this whisky.")
        s = w["slots"][slot_idx]
        for k in ("size", "comment"):
            if k in call.data:
                v = str(call.data[k]).strip()
                if v:
                    s[k] = v
                else:
                    s.pop(k, None)
        await _persist(d)

    async def svc_move_slot(call: ServiceCall) -> None:
        """Moves a bottle to another rack/slot."""
        d = _get()
        whisky_id = call.data["whisky_id"]
        slot_idx = int(call.data.get("slot_idx", 0))
        new_rack = _call_rack_id(call)
        new_slot = int(call.data.get("slot", 0))
        if _slot_taken(d, new_rack, new_slot, exclude_whisky_id=whisky_id, exclude_slot_idx=slot_idx):
            raise HomeAssistantError(f"Slot No. {new_slot + 1} in this rack is already occupied.")
        w = _find_whisky(d, whisky_id)
        if not w:
            raise HomeAssistantError(f"Whisky not found: {whisky_id}")
        if slot_idx >= len(w["slots"]):
            raise HomeAssistantError(f"Invalid slot index {slot_idx} for this whisky.")
        w["slots"][slot_idx] = {**w["slots"][slot_idx], "rack_id": new_rack, "slot": new_slot}
        await _persist(d)

    async def svc_remove_slot(call: ServiceCall) -> None:
        """Removes ONE bottle. Deletes the record if this was its last slot."""
        d = _get()
        w = _find_whisky(d, call.data["whisky_id"])
        if not w:
            raise HomeAssistantError(f"Whisky not found: {call.data['whisky_id']}")
        slot_idx = int(call.data.get("slot_idx", 0))
        if slot_idx >= len(w["slots"]):
            raise HomeAssistantError(f"Invalid slot index {slot_idx} for this whisky.")
        if len(w["slots"]) <= 1:
            d["whiskies"].remove(w)
        else:
            w["slots"].pop(slot_idx)
        await _persist(d)

    # ── Bottle lifecycle: sealed → opened → finished ───────────────────────────

    async def svc_open_bottle(call: ServiceCall) -> None:
        """Marks a bottle as opened (sealed → opened)."""
        d = _get()
        w = _find_whisky(d, call.data["whisky_id"])
        if not w:
            raise HomeAssistantError(f"Whisky not found: {call.data['whisky_id']}")
        slot_idx = int(call.data.get("slot_idx", 0))
        if slot_idx >= len(w["slots"]):
            raise HomeAssistantError(f"Invalid slot index {slot_idx} for this whisky.")
        s = w["slots"][slot_idx]
        if s.get("bottle_status", "sealed") != "sealed":
            raise HomeAssistantError("This bottle is no longer sealed.")
        s["bottle_status"] = "opened"
        s["opened_date"] = call.data.get("opened_date") or datetime.now().strftime("%Y-%m-%d")
        s["remaining_percent"] = 100
        await _persist(d)
        hass.bus.async_fire(f"{DOMAIN}_bottle_opened", {
            "whisky_id": w["id"], "slot_idx": slot_idx, "name": w.get("name", ""),
        })

    async def svc_finish_bottle(call: ServiceCall) -> None:
        """Marks a bottle as finished (opened → finished).

        Unlike Millésime (drink_bottle), the slot is NOT deleted:
        "finished" is a proper record state (see bottle_status), not a
        deletion — the bottle's history stays viewable. Optional
        note/comment archived on the slot.
        """
        d = _get()
        w = _find_whisky(d, call.data["whisky_id"])
        if not w:
            raise HomeAssistantError(f"Whisky not found: {call.data['whisky_id']}")
        slot_idx = int(call.data.get("slot_idx", 0))
        if slot_idx >= len(w["slots"]):
            raise HomeAssistantError(f"Invalid slot index {slot_idx} for this whisky.")
        s = w["slots"][slot_idx]
        s["bottle_status"] = "finished"
        s["remaining_percent"] = 0
        s["finished_date"] = call.data.get("finished_date") or datetime.now().strftime("%Y-%m-%d")
        rating = call.data.get("rating")
        if rating is not None:
            try:
                w["rating"] = round(float(str(rating).replace(",", ".")), 1)
            except (TypeError, ValueError):
                pass
        comment = call.data.get("comment")
        if comment:
            s["comment"] = str(comment)
        await _persist(d)
        hass.bus.async_fire(f"{DOMAIN}_bottle_finished", {
            "whisky_id": w["id"], "slot_idx": slot_idx, "name": w.get("name", ""),
        })

    async def svc_update_remaining(call: ServiceCall) -> None:
        """Updates the remaining level (%) of an OPENED bottle.

        Allows manual tracking (weighing, visual estimate) between opening
        (100%, set by open_bottle) and finishing (0%, set by finish_bottle).
        Fires whiskydb_bottle_low ONLY when the low threshold is crossed
        (falling edge: the PREVIOUS value was above the threshold, the NEW
        one is at or below) — not on every call, so it stays directly
        usable in an automation without repeated triggering on every
        update.
        """
        d = _get()
        w = _find_whisky(d, call.data["whisky_id"])
        if not w:
            raise HomeAssistantError(f"Whisky not found: {call.data['whisky_id']}")
        slot_idx = int(call.data.get("slot_idx", 0))
        if slot_idx >= len(w["slots"]):
            raise HomeAssistantError(f"Invalid slot index {slot_idx} for this whisky.")
        s = w["slots"][slot_idx]
        if s.get("bottle_status", "sealed") != "opened":
            raise HomeAssistantError("Only an opened bottle has a fill level to track.")
        try:
            raw_pct = float(str(call.data["remaining_percent"]).replace(",", "."))
        except (KeyError, TypeError, ValueError):
            raise HomeAssistantError("remaining_percent must be a number between 0 and 100.")
        pct = max(0, min(100, round(raw_pct)))
        threshold = max(0, min(100, int(call.data.get("low_threshold", 20))))
        previous = s.get("remaining_percent")
        s["remaining_percent"] = pct
        await _persist(d)
        crossed_down = (previous is None or previous > threshold) and pct <= threshold
        if crossed_down:
            hass.bus.async_fire(f"{DOMAIN}_bottle_low", {
                "whisky_id": w["id"], "slot_idx": slot_idx, "name": w.get("name", ""),
                "remaining_percent": pct, "threshold": threshold,
            })

    def _tasting_entry_from_call(call: ServiceCall, entry_id: str) -> dict:
        """Builds a tasting_log entry from a service call. All fields except the
        name are optional; unknown keys are ignored. Sub-scores are normalised
        to 0-5 / 0.25 steps and the weighted total is derived (score_total /
        score_exact) — see _apply_tasting_scores."""
        name = str(call.data.get("name", "") or "").strip()
        source = str(call.data.get("source", "") or "").strip()
        if source and source not in TASTING_SOURCES:
            raise HomeAssistantError(
                f"Invalid source '{source}' — must be one of: {', '.join(TASTING_SOURCES)}")
        if "wishlist" in call.data:
            _validate_wishlist(call.data["wishlist"])
        entry = {"id": entry_id, "name": name}
        for k in TASTING_TEXT_FIELDS:
            if k == "name":
                continue
            if k in call.data:
                entry[k] = str(call.data[k] or "").strip()
        for k in TASTING_NUM_FIELDS:
            if k not in call.data:
                continue
            raw = call.data[k]
            if k == "rating":
                # Legacy 0-5 rating: kept for backward compatibility, never refilled
                # by the card UI (which uses the sub-scores instead).
                try:
                    entry[k] = round(float(str(raw).replace(",", ".")), 1)
                except (TypeError, ValueError):
                    entry[k] = 0
            elif k in SCORE_FIELDS:
                v = _score_value(raw)
                if v is not None:
                    entry[k] = v
            elif k == "opened_minutes":
                try:
                    entry[k] = max(0, int(float(str(raw).replace(",", "."))))
                except (TypeError, ValueError):
                    pass
            else:
                try:
                    entry[k] = round(float(str(raw).replace(",", ".")), 2)
                except (TypeError, ValueError):
                    pass
        for k in TASTING_BOOL_FIELDS:
            if k in call.data:
                entry[k] = bool(call.data[k])
        entry.setdefault("tasted_date", datetime.now().strftime("%Y-%m-%d"))
        _apply_tasting_scores(entry)
        return entry

    async def svc_add_tasting(call: ServiceCall) -> None:
        """Adds a tasting entry to the diary (tasting_log).

        A tasting is an event, not a possession: it can be linked to a
        collection whisky (linked_whisky_id) or stand free (sample, bar,
        friend's bottle — source field). It never touches whiskies[] and has
        NO impact on the collection sensors (sensor.whiskydb_total,
        whiskydb_collection_value, etc.).
        """
        d = _get()
        if not str(call.data.get("name", "") or "").strip():
            raise HomeAssistantError("The whisky name is required.")
        entry = _tasting_entry_from_call(call, _uid())
        log = d.setdefault("tasting_log", [])
        log.append(entry)
        # Keep the last 1000 tastings (same limit as Millésime).
        d["tasting_log"] = log[-1000:]
        await _persist(d)
        hass.bus.async_fire(f"{DOMAIN}_tasting_added", {"tasting_id": entry["id"], "name": entry["name"]})

    async def svc_update_tasting(call: ServiceCall) -> None:
        """Updates fields of an existing tasting_log entry (new in v2.3.0).

        Only keys present in call.data are touched — an absent key never
        clears a stored value. Sub-scores are re-normalised and the weighted
        total (score_total / score_exact) recomputed. Fires
        whiskydb_tasting_updated. Used by the card for editing and for the
        blind-tasting reveal (notes_revealed).
        """
        d = _get()
        tid = call.data["tasting_id"]
        entry = next((t for t in d.get("tasting_log", []) if t.get("id") == tid), None)
        if entry is None:
            raise HomeAssistantError(f"Unknown tasting_id: {tid}")
        source = str(call.data.get("source", "") or "").strip()
        if "source" in call.data and source and source not in TASTING_SOURCES:
            raise HomeAssistantError(
                f"Invalid source '{source}' — must be one of: {', '.join(TASTING_SOURCES)}")
        if "wishlist" in call.data:
            _validate_wishlist(call.data["wishlist"])
        for k in TASTING_TEXT_FIELDS:
            if k in call.data:
                entry[k] = str(call.data[k] or "").strip()
        for k in TASTING_NUM_FIELDS:
            if k not in call.data:
                continue
            raw = call.data[k]
            if raw is None:
                entry.pop(k, None)  # explicit clear
                continue
            if k == "rating":
                try:
                    entry[k] = round(float(str(raw).replace(",", ".")), 1)
                except (TypeError, ValueError):
                    entry[k] = 0
            elif k in SCORE_FIELDS:
                v = _score_value(raw)
                if v is not None:
                    entry[k] = v
                else:
                    entry.pop(k, None)
            elif k == "opened_minutes":
                try:
                    entry[k] = max(0, int(float(str(raw).replace(",", "."))))
                except (TypeError, ValueError):
                    pass
            else:
                try:
                    entry[k] = round(float(str(raw).replace(",", ".")), 2)
                except (TypeError, ValueError):
                    pass
        for k in TASTING_BOOL_FIELDS:
            if k in call.data:
                entry[k] = bool(call.data[k])
        _apply_tasting_scores(entry)
        await _persist(d)
        hass.bus.async_fire(f"{DOMAIN}_tasting_updated", {"tasting_id": tid, "name": entry.get("name", "")})

    async def svc_remove_tasting(call: ServiceCall) -> None:
        """Deletes an entry from the tasting diary (whisky tasted outside the collection)."""
        d = _get()
        tid = call.data["tasting_id"]
        d["tasting_log"] = [t for t in d.get("tasting_log", []) if t.get("id") != tid]
        await _persist(d)

    hass.services.async_register(DOMAIN, "add_rack",       svc_add_rack)
    hass.services.async_register(DOMAIN, "update_rack",    svc_update_rack)
    hass.services.async_register(DOMAIN, "remove_rack",    svc_remove_rack)
    hass.services.async_register(DOMAIN, "add_cellar",     svc_add_cellar)
    hass.services.async_register(DOMAIN, "rename_cellar",  svc_rename_cellar)
    hass.services.async_register(DOMAIN, "remove_cellar",  svc_remove_cellar)
    hass.services.async_register(DOMAIN, "add_whisky",     svc_add_whisky)
    hass.services.async_register(DOMAIN, "update_whisky",  svc_update_whisky)
    hass.services.async_register(DOMAIN, "remove_whisky",  svc_remove_whisky)
    hass.services.async_register(DOMAIN, "add_slot",       svc_add_slot)
    hass.services.async_register(DOMAIN, "update_slot",    svc_update_slot)
    hass.services.async_register(DOMAIN, "move_slot",      svc_move_slot)
    hass.services.async_register(DOMAIN, "remove_slot",    svc_remove_slot)
    hass.services.async_register(DOMAIN, "open_bottle",    svc_open_bottle)
    hass.services.async_register(DOMAIN, "finish_bottle",  svc_finish_bottle)
    hass.services.async_register(DOMAIN, "update_remaining", svc_update_remaining)
    hass.services.async_register(DOMAIN, "add_tasting",    svc_add_tasting)
    hass.services.async_register(DOMAIN, "update_tasting", svc_update_tasting)
    hass.services.async_register(DOMAIN, "remove_tasting", svc_remove_tasting)

    async def svc_research_missing(call: ServiceCall) -> None:
        # v2.8.2 (S2): admin-only (triggers paid research calls) + rate-limited
        ctx_user = call.context.user if call.context else None
        if not (ctx_user and getattr(ctx_user, "is_admin", False)):
            raise HomeAssistantError("research_missing is admin-only.")
        if not _rate_allow("research", limit=10, window=600.0):
            raise HomeAssistantError("Too many research calls — please wait and try again.")
        """v2.7.0 batch research (Phase 2, started manually): for every whisky
        record missing a market-value source or a label image, run a text
        research (with web search when enabled) and fill ONLY empty fields.

        Never touches `price`; never overwrites maintained market values
        (current_value_source set) or discarded labels (label_image_discarded
        = true). Serial with a 1 s delay between calls (rate limit). Fires
        whiskydb_research_done with {done, skipped, failed}."""
        gkey = hass.data[DOMAIN][entry.entry_id]["ai_key"]
        gbase = hass.data[DOMAIN][entry.entry_id]["ai_base_url"]
        gweb = hass.data[DOMAIN][entry.entry_id].get("ai_web_search", False)
        gcur = hass.data[DOMAIN][entry.entry_id].get("base_currency", DEFAULT_BASE_CURRENCY)
        if not gkey:
            raise HomeAssistantError("No AI API key configured.")
        d = _get()
        done, skipped, failed = [], [], []
        for w in d.get("whiskies", []):
            meta = w.get("whisky_meta") or {}
            need_value = not str(w.get("current_value_source") or "").strip()
            need_label = (not str(w.get("label_image_url") or "").strip()
                          and not w.get("label_image_discarded", False))
            if not (need_value or need_label):
                skipped.append(w.get("name"))
                continue
            query = " ".join(str(p) for p in [w.get("name"), meta.get("distillery"), meta.get("expression")] if p)
            result, err = await _ai_search_whisky_text(hass, query, gkey, gbase, "de", web_search=gweb, base_currency=gcur, agent_id=hass.data[DOMAIN][entry.entry_id].get("agent_id", ""))
            if not result:
                failed.append({"name": w.get("name"), "error": err})
            else:
                changed = False
                if need_value and result.get("current_value") and result.get("current_value_source"):
                    w["current_value"] = result["current_value"]
                    w["current_value_source"] = result["current_value_source"]
                    w["current_value_date"] = result.get("current_value_date") or datetime.now().strftime("%Y-%m-%d")
                    # v2.8.0: currency of the researched price (ISO-4217, default base)
                    w["currency"] = _clean_currency(result.get("currency"), gcur)
                    changed = True
                if need_label and result.get("label_image_url") and _HTTPS_URL_RE.match(str(result["label_image_url"])):
                    # v2.8.2 (S4): only https:// label URLs are stored
                    w["label_image_url"] = result["label_image_url"]
                    changed = True
                (done if changed else skipped).append(w.get("name"))
            await asyncio.sleep(2.0)  # v2.7.1: cost/rate protection (web searches billed separately, ~$30/1000)
        await _persist(d)
        hass.bus.async_fire(f"{DOMAIN}_research_done",
                            {"done": done, "skipped": skipped, "failed": failed})
        _LOGGER.info("WhiskyDB research_missing: %d done, %d skipped, %d failed",
                     len(done), len(skipped), len(failed))

    hass.services.async_register(DOMAIN, "research_missing", svc_research_missing)

    _LOGGER.info("WhiskyDB v%s started (%d entries)", VERSION, len(data.get("whiskies", [])))
    return True


async def _async_options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    new_key = (entry.options.get("ai_api_key") or "").strip()
    new_base = ((entry.options.get("ai_base_url") or "").strip() or AI_BASE_URL_DEFAULT).rstrip("/")
    hass.data[DOMAIN][entry.entry_id]["ai_key"] = new_key
    hass.data[DOMAIN][entry.entry_id]["ai_base_url"] = new_base
    if "ai_web_search" in entry.options:
        hass.data[DOMAIN][entry.entry_id]["ai_web_search"] = bool(entry.options["ai_web_search"])
    else:
        hass.data[DOMAIN][entry.entry_id]["ai_web_search"] = _web_search_default(new_base)
    base_currency, fx_rates = _entry_currency_cfg(entry)
    hass.data[DOMAIN][entry.entry_id]["base_currency"] = base_currency
    hass.data[DOMAIN][entry.entry_id]["fx_rates"] = fx_rates
    hass.data[DOMAIN][entry.entry_id]["agent_id"] = str(
        entry.options.get("agent_id", entry.data.get("agent_id", "")) or "").strip()
    # Key or endpoint changed → re-discover available models
    _AI_MODELS["text"] = _AI_MODELS["vision"] = None
    _AI_MODELS["discovered"] = False
    if new_key:
        hass.async_create_task(_discover_ai_models(hass, new_key, new_base))
    _LOGGER.info("WhiskyDB — KI-Einstellungen aktualisiert, Modelle werden neu entdeckt")


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if ok:
        hass.data[DOMAIN].pop(entry.entry_id)
    return ok
