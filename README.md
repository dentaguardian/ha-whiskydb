# WhiskyDB: Track your whisky collection in Home Assistant 🥃

WhiskyDB is a multilingual Home Assistant integration with its own Lovelace
card for managing a whisky collection: cabinets, racks and slots, bottles
with status (sealed, opened, finished), fill-level tracking, a tasting
journal, statistics sensors, market value tracking in your local currency
sourced from renowned national and international whisky shops, and optional
AI support: photograph a label and the bottle identifies itself, research
current retail prices and label images via web search (default endpoint:
Mistral, works with any OpenAI-compatible API such as Ollama, LM Studio or
OpenRouter).

Looking for a whisky inventory tracker, a whisky database or a whisky
collection dashboard that runs locally in Home Assistant? You found it.

## Highlights
- 28 languages, follows your Home Assistant language automatically
- Custom Lovelace card with visual rack placement and label images
- AI label recognition (photo to full bottle profile) and market research
  with mandatory source citation, no hallucinated prices
- Market values in your national currency from renowned local shops
  (Systembolaget, Vinmonopolet, Alko, The Whisky Exchange, La Maison du
  Whisky and many more)
- Value sensors: collection value, average value per bottle, per distillery
- Runs fully local: your cellar data stays on your Home Assistant instance
- Install via the built-in Home Assistant Marketplace (HACS successor)

International fork of [ha-whisky](https://github.com/silventjeremie-lgtm/ha-whisky)
(Jérémie Silvent), which itself derives from
[Millésime](https://github.com/Redsklns/millesime) (Redsklns).
See [LICENSE](LICENSE) — all original authors remain credited.

## What makes WhiskyDB different from the original?

| | ha-whisky (original) | WhiskyDB (this fork) |
|---|---|---|
| UI (integration + card) | French | **28 languages** — follows the Home Assistant language automatically |
| AI backend | Google Gemini (Gemini key only) | **OpenAI-compatible** — default Mistral, configurable endpoint (Ollama, LM Studio, OpenRouter …) |
| Domain / entities | `whisky` | `whiskydb` (`sensor.whiskydb_total`, …) |
| Data file | `whisky_data.json` | `whiskydb_data.json` |
| Services | 18 (French descriptions) | the same 18, translated (English source + 27 translations) |
| Sensor names | "Whisky Ouvertes" etc. | "WhiskyDB Opened" etc. |

## Features

- 📦 **Collections & racks** – multiple cabinets, racks with columns/shelves/levels, visual placement in the card
- 🍾 **Bottle management** – multiple bottles per whisky record, status sealed/opened/finished, opening dates, fill level in %
- 🥂 **Tasting journal** – whiskies you merely tasted, without owning a bottle (bar, friends, tastings)
- 🤖 **AI support** (optional) – upload a label photo → the data sheet is filled in automatically; free-text search ("Islay, peated, around €60")
- 📊 **8 sensors** – `whiskydb_total`, `_opened`, `_sealed`, `_finished`, `_distilleries`, `_collection_value`, `_purchase_value`, `_average_age`, including breakdown attributes (country, region, distillery, type, peat)
- ⚡ **Events for automations** – `whiskydb_bottle_opened`, `whiskydb_bottle_finished`, `whiskydb_bottle_low` (fill level below threshold), `whiskydb_tasting_added`, `whiskydb_updated`
- 🃏 **Lovelace card** – registered automatically as a resource by the integration (`/whiskydb/whisky-card.js`)

## Installation

### Option A — Manual (recommended if HACS gives you trouble)

1. Download the repository as a ZIP (green **Code** button → **Download ZIP**) and extract it.
2. Copy the folder `custom_components/whiskydb/` via Samba (e.g. `\\homeassistant.local\config\`) or SFTP to `/config/custom_components/whiskydb/`.
3. Restart Home Assistant (Settings → System → Restart).
4. Settings → Devices & Services → **Add Integration** → search for "WhiskyDB" and set it up.

### Option B — Home Assistant Marketplace (HA 2026.11 and newer)

Since HA 2026.11, HACS is integrated into Home Assistant as the **Marketplace**
(the classic HACS integration is blocked there):

1. **Settings → Marketplace** → three dots (⋮) at the top right → **Custom repositories**.
2. Add the URL `https://github.com/dentaguardian/ha-whiskydb`, category **Integration** → **Add**.
3. Install **WhiskyDB** in the Marketplace, restart Home Assistant
   (Settings → System → Restart), then add the integration as in option A.

On HA versions **before 2026.11** use the classic HACS instead:
HACS → ⋮ top right → **Custom repositories** → `dentaguardian/ha-whiskydb`,
type **Integration** → install → restart → add the integration as in option A.

> **Note:** If the download fails with an `aiohttp` error (GitHub headers
> too large during download), fall back to option A — it always works.

### Replacing an old ha-whisky installation

1. Back up your old data: rename/copy `/config/whisky_data.json` to `/config/whiskydb_data.json` (optional, if you already have entries).
2. Remove the old integration: Settings → Integrations → remove **Whisky**, then delete the folder `/config/custom_components/whisky/`.
3. Install WhiskyDB as above, restart, add the card to your dashboard.

## Configuration

During setup you choose the collection name and, optionally:

- **API key** – e.g. for free on [console.mistral.ai](https://console.mistral.ai/)
  (section *API Keys*). Without a key, manual management works completely —
  only label recognition and AI search are unavailable.
- **AI endpoint** – default `https://api.mistral.ai/v1`. Alternatives, e.g.:
  - Ollama: `http://localhost:11434/v1`
  - LM Studio: `http://localhost:1234/v1`
  - OpenRouter: `https://openrouter.ai/api/v1`

Both can be changed at any time later via *Configure* in the integration settings.

The options also include (v2.8.0):

- **Base currency** (ISO-4217, default `EUR`) – home currency of the collection.
  The `sensor.whiskydb_collection_value` (sealed bottles only, since v2.9.0) and
  `sensor.whiskydb_purchase_value` states and their attributes
  (`base_currency`, `by_currency` / `by_status`, `stock`, `price_coverage`)
  are given in this currency.
- **Exchange rates** – editable table `currency → factor to the base currency`,
  prefilled with reference rates for SEK, NOK, DKK, TRY, CZK, ILS, THB, IDR,
  VND, INR, HUF, PLN, GBP (as of 2026-11). No live FX fetch — update the rates
  manually when needed. AI price research prefers renowned national shops of
  your HA language (e.g. Systembolaget for `sv`, Vinmonopolet for `nb`, Alko
  for `fi`) and reports the price in the shop's currency together with its
  ISO-4217 code; the card shows the bottle's currency plus the converted value
  in the base currency.
- **Managed agent ID** (v2.8.1, optional) – only needed when your Mistral tier
  rejects the research endpoint with HTTP 403 ("Creating agents is not
  available…"): in the Mistral console (console.mistral.ai) open **Agent
  Studio**, create an agent with the **web_search** tool, and paste its
  `agent_id` here. Empty = standard path (stateless conversation with inline
  web_search tool).

**AI answer language:** label recognition and AI search respond automatically
in the language set in Home Assistant under *Settings → General → Language*.

## Languages

WhiskyDB speaks 28 languages — the config dialog, the sensor names, all 18
services and the complete Lovelace card follow your Home Assistant language
automatically:

| Language | File | Language | File |
|---|---|---|---|
| German | `de.json` | Greek | `el.json` |
| English | `en.json` | Hungarian | `hu.json` |
| French | `fr.json` | Indonesian | `id.json` |
| Spanish | `es.json` | Vietnamese | `vi.json` |
| Italian | `it.json` | Thai | `th.json` |
| Japanese | `ja.json` | Hindi | `hi.json` |
| Korean | `ko.json` | Swedish | `sv.json` |
| Chinese (Simplified) | `zh-Hans.json` | Danish | `da.json` |
| Chinese (Traditional) | `zh-Hant.json` | Norwegian Bokmål | `nb.json` |
| Portuguese (Brazil) | `pt-BR.json` | Norwegian Nynorsk | `nn.json` |
| Polish | `pl.json` | Finnish | `fi.json` |
| Dutch | `nl.json` | Turkish | `tr.json` |
| Catalan | `ca.json` | Czech | `cs.json` |
| Russian | `ru.json` | Ukrainian | `uk.json` |

A language missing? The files live under `custom_components/whiskydb/translations/` —
copy one, translate it and contribute a PR. 🙌

## Lovelace card

The card is registered automatically as a resource — in your dashboard:

```yaml
type: custom:whisky-card
```

Or in the UI editor: Add card → **Custom: Whisky Card**.

**Change the card language** (optional):

```yaml
type: custom:whisky-card
language: auto   # default: follows the HA language — or set directly, e.g. de, en, sv,
                  # tr, hi, zh-Hant … (28 languages, see above)
```

The card follows the Home Assistant language by default (`auto`); unknown
languages fall back to English, missing texts fall back to English or German.

<details>
<summary><b>Troubleshooting: the card is not displayed</b></summary>

The automatically generated default **Overview** dashboard (without *Take control*)
does **not** load custom cards — that is the most common case for first-time users.

1. Recommended: **Settings → Dashboards → Add dashboard** (name e.g. "Whisky",
   type Standard/Sections) → show in the sidebar → add a card:
   **Custom: Whisky Card**, or in YAML: `type: custom:whisky-card`.
2. Alternative: take over the Overview via *Edit dashboard* → *Take control*,
   then add the card there.
3. Afterwards do a hard refresh (Ctrl+F5); in the companion app: close and
   reopen it.
4. Log check: `WhiskyDB: resource updated → /whiskydb/whisky-card.js?v=2.8.0` —
   the version parameter is the cache buster.
5. YAML-mode dashboards do not load storage-mode resources automatically:
   register the resource manually or switch the dashboard to storage mode.

</details>

## Services

18 services under `whiskydb.*` — e.g.:

```yaml
service: whiskydb.open_bottle
data:
  whisky_id: "wx-0001"
  slot_idx: 0
```

Overview of all services: `whiskydb.add_rack`, `whiskydb.add_whisky`,
`whiskydb.open_bottle`, `whiskydb.finish_bottle`, `whiskydb.update_remaining`,
`whiskydb.add_tasting` and more (see `services.yaml` or Developer Tools →
Actions in Home Assistant).

### AI functions — WebSocket commands (not services)

The three AI functions are **WebSocket commands**, not HA services — calling them
as an action (`whiskydb.search_whisky`) fails with "Action not found" and they
cannot be used directly in automations:

| WS command | Payload |
|---|---|
| `whiskydb/search_whisky` | `{ "query": "Lagavulin 16 Jahre" }` |
| `whiskydb/research_whisky` | `{ "whisky_id": "wx-0001", "language": "de" }` |
| `whiskydb/analyze_photo` | `{ "image_b64": "…", "mime_type": "image/jpeg", "language": "de" }` |

Call them via *Developer Tools → WebSocket* (or a `websocket_api` client), e.g.:

```json
{ "id": 42, "type": "whiskydb/search_whisky", "query": "Lagavulin 16 Jahre" }
```

Example response:

```json
{
  "id": 42,
  "type": "result",
  "success": true,
  "result": {
    "result": {
      "name": "Lagavulin 16 Years Old", "distillery": "Lagavulin",
      "current_value": 89.90, "current_value_source": "whisky.de",
      "current_value_date": "2026-11-28", "currency": "EUR",
      "label_image_url": "https://…/lagavulin-16.jpg", "…": "…"
    },
    "error": null
  }
}
```

`error` is `null` on success; on failure the fields stay `null` (never guessed).

## What changed in v2.9.0 — purchase value & whisky-journey statistics (card 1.9.4)

Requested by Dean (18.12.2026).

- **New sensor `sensor.whiskydb_purchase_value`** – total purchase value of
  ALL bottles (`price` × slot count, every status), converted to the base
  currency exactly like `collection_value` (reference-rate table, missing rate
  → raw value). Attributes: `by_status` (`sealed` / `opened` / `finished`),
  `stock` (sealed + opened), `price_coverage` (`with_price` / `total` — slots
  of records that have a purchase price / all slots) and `base_currency`.
  On Dean's collection (stand 18.12.: 70 slots, 61 with price): state ≈
  **2.721,83 EUR**, `by_status` ≈ stock 1.659,65 / finished 1.062,18,
  `price_coverage` 61 / 70. Pure read of stored prices — no new websocket
  command, no migration, the DB fingerprint is untouched.
- **⚠️ Breaking: `sensor.whiskydb_collection_value` now counts SEALED bottles
  only** (market value is only tracked for sealed bottles; before v2.9.0 the
  opened bottles were included). The `current_value`-or-`price` fallback per
  record is unchanged, `by_currency` follows the same sealed-only rule, and
  `average_price` is now the value per SEALED bottle (`value / sealed slots`).
  On Dean's collection the state drops from 2.093,31 to ≈ **1.638,78 EUR**
  (the 7 opened bottles fall out: 392,58 EUR market value + 61,95 EUR
  price-fallback of the Whistler). `whiskydb_total` / `_opened` / `_sealed` /
  `_finished` / `_distilleries` / `_average_age` are unchanged. Automations
  that used `collection_value` as "value of the remaining stock" should switch
  to the new `whiskydb_purchase_value` (all bottles) or read the opened share
  separately.
- **Card 1.9.4**: the statistics modal gets a new **Kaufwert** block —
  Voll / Angebrochen / Leer / Bestand / Gesamt, plus a coverage hint
  ("x / y mit Kaufpreis"), computed client-side from `get_data` with the same
  definitions as the new sensor (FX conversion included); all values escaped.
  New i18n keys in all 27 card language dicts; integration i18n
  (`strings.json` + all 28 `translations/*.json`) carries the new sensor and
  the adjusted collection-value description.
- manifest 2.9.0, card 1.9.4 (cache buster `?v=2.9.0`)

## What changed in v2.8.6 — swipe direction fix + modal button styles (card 1.9.3)

- **Swipe-to-dismiss is now horizontal-left** (was vertical-up): the modal box
  follows the finger on `translate3d(-dx, 0, 0)` only for leftward,
  horizontally-dominant drags (|dx| > |dy|, > 10 px intent threshold) and
  dismisses past ~100 px or a fast flick (>= 40 px at > 0.4 px/ms), sliding out
  to the left (`translate3d(-120%, 0, 0)`), otherwise snapping back. Vertical
  gestures are ignored completely, so native scrolling inside modals keeps
  working. X button, ESC, backdrop click and the dirty-confirm funnel are
  unchanged.
- **Modal buttons now match the card design**: the overlay lives on `<body>`
  outside the card, so the card CSS never reached it — `MODAL_CSS` now carries
  scoped `.wc-modal-box .wc-btn` / `.wc-btn-primary` / `.wc-btn-danger` base
  styles (radius 10px, `font: inherit`, amber hover/focus-visible accent
  #d97706/#b45309, red-tinted danger button with #b3261e border + pale
  background). The X button got a 36px hit area (top/right 12px) and a subtler
  resting look. In-card rules like `.wc-slot-actions .wc-btn` still win by
  source order.
- Found during Dean's real-device test — thank you!
- manifest 2.8.6, card 1.9.3 (cache buster `?v=2.8.6`)

## What changed in v2.8.5 — modal close overhaul + responsive fixes (card 1.9.2)

- **Every popup can now be closed easily**: generic ✕ button top-right in the
  modal header (one implementation in `_openModal`, all modals get it), ESC key,
  swipe-up-to-dismiss (box follows the finger, dismisses past ~100 px or a fast
  flick, snaps back below the threshold), and the existing backdrop click.
  All listeners are removed in `_closeModal` (no leaks); focus returns to the card.
- **Dirty-confirm for forms**: whisky/tasting add-edit forms with unsaved changes
  (change/input tracked) show "Discard changes?" with **Discard** / **Cancel**
  instead of closing silently; read-only views (whisky/tasting detail, statistics)
  close immediately. New i18n keys in all 27 card languages.
- **Responsive fixes for narrow screens** (notes & media in the detail view, found
  on iPhone): detail image now hugs its content (`max-width: min(100%, 280px)`,
  centered, no wide gray box), long text values wrap with `overflow-wrap: anywhere`
  + `white-space: pre-wrap` (max ~65ch line length), `hyphens: auto` follows the
  card language via the modal's `lang` attribute.
- Found during the first real-user test with Laura — thank you!
- manifest 2.8.5, card 1.9.2 (cache buster `?v=2.8.5`)

## What changed in v2.8.4

- **Stage-2 fix (HTTP 422 extra_forbidden on `temperature`)**: the Conversations
  request schema allows only `model`/`agent_id`, `inputs`, `tools`, `store` at
  top level — sampler parameters must go into `completion_args`. Both the
  `/v1/conversations` body and the `/v1/agents/completions` fallback now send
  `completion_args: {"temperature": 0.1}` instead of a top-level `temperature`.
  422 regression tests extended (no top-level temperature, completion_args present).
  manifest 2.8.4, card stays 1.9.1 (backend-only fix)

## What changed in v2.8.3

- **Stage-2 fix (HTTP 422 literal_error)**: the Conversations API request schema
  only allows `user`/`assistant` roles inside `inputs` — a separate `system`
  entry was rejected. The research system instructions are now embedded as a
  prefix of the first user message (schema-stable). 422 regression test added.
  manifest 2.8.3, card stays 1.9.1 (backend-only fix)

## What changed in v2.8.2 — Security hardening (audit findings S1–S7)

- **S1 (critical) — XSS in the card closed**: every interpolation into `innerHTML`
  is now escaped (`escapeHtml`); the recognition panel escapes KI-controlled
  `f.key`/`f.value` (text AND the `data-value` attribute with full `& < > " '`
  escaping) and looks up form fields via `dataset` instead of a CSS selector
  built from KI data; form inputs/textareas escape their `value`/`current`.
  Toasts use `textContent`, `alert`/`confirm` are text-only. Regression test:
  a payload bottle (`<img src=x onerror=…>`) renders without executing.
- **S2 (critical) — KI WebSocket commands are admin-only + rate-limited**:
  `analyze_photo`, `search_whisky`, `research_whisky` and the
  `research_missing` service now require an admin user and are limited to
  10 calls / 60 s per instance (token bucket), answered with clean error codes
  (`admin_required`, `rate_limited`) instead of exceptions. `get_data` /
  `subscribe_updates` stay open for all HA users — **note: the whole collection
  is visible to every Home Assistant user of the instance.**
- **S3 — input limits for `analyze_photo`**: max 8 MB base64 (~6 MB image),
  mime whitelist PNG/JPEG/WebP; violations answered with `image_too_large` /
  `unsupported_mime`.
- **S4 — URL schema validation**: `image_url`, `label_image_url`,
  `external_url`, `current_value_source_url`, `whiskybase_url` are only stored
  as `https://` (rejected with a validation error on write; legacy data is
  ignored on load, never crashes; the card additionally renders img/link
  targets only via `safeUrl()`). The backend NEVER fetches these URLs
  server-side (no SSRF window).
- **S5 — plausibility bound**: `current_value` above 1,000,000 is rejected
  (service) resp. set to null (AI research / card form).
- **S6/S7 — docs**: see the Security section below.
- manifest 2.8.2, card 1.9.1 (new cache buster `?v=2.8.2`)

## What changed in v2.8.1

- **Stage-2 research on the Conversations API** (fix for live log `agent create HTTP 403 … code 3000`): the `POST /v1/agents` agent creation is removed completely. The market-value/label research now calls `POST /v1/conversations` directly with inline `tools: [{"type": "web_search"}]`, `store: false` — still exactly ONE billed web search per research action. The chat-completions fallback without tools (fields null instead of hallucination) is unchanged as the last stage.
- **New option `agent_id` (optional)** for tiers that also block `/v1/conversations`: when set, `POST /v1/agents/completions` is used with that managed agent (no agent creation needed). How to get one: Mistral console (console.mistral.ai) → Agent Studio → create an agent with the `web_search` tool → copy its `agent_id` into the WhiskyDB options.
- **Sharper error logs**: HTTP 400/403 from the research endpoint now log a clear hint (tier allows no agent/conversation usage? → set the `agent_id` option or check API key/tier) plus the response body — never silently null.
- manifest 2.8.1, card stays 1.9.0 (no card change)

## What changed in v2.8.0

- **16 new languages → 28 total** (card + integration): sv, da, nb, nn, fi, tr, cs, ru, uk, hu, ca, el, id, vi, th, hi — incl. `"no" → "nb"` alias and language→market hints for the AI research
- **Local currency (v2.8.0)**: new options *base currency* (ISO-4217, default EUR) and editable *exchange-rate table* (reference rates as of 2026-11, no live FX). AI research prefers renowned national shops of your HA language (Systembolaget, Vinmonopolet, Alko, La Maison du Whisky, The Whisky Exchange …) and reports price + ISO-4217 currency; missing currency → base currency. `sensor.whiskydb_collection_value` sums in the base currency, new attributes `base_currency` and `by_currency`. The card shows the bottle's currency plus the converted base-currency value; purchase price untouched, maintained values never overwritten
- **Intl formatting (card 1.9.0)**: `fmtNum` / `fmtDate` / `fmtMoney` via `Intl` with the card language — German now shows `2.053,14 €` instead of `2053.14 €`; all `toFixed(2)` + hard `€` replaced; localized "x / 5" scores
- **Fixes**: EN "Analyzes the label with AI", EN "Alcohol by volume (ABV)", per-language "Ø" labels (en "Avg.", fr "moy.", …)
- **Docs**: install via the built-in **Marketplace** (HA ≥ 2026.11), troubleshooting box "card is not displayed", AI functions documented as WebSocket commands (not services)
- manifest 2.8.0, card 1.9.0

## What changed in v2.7.2

Hotfix for a **NameError in all text-based AI functions** (`whiskydb/search_whisky`, `whiskydb/research_whisky`, batch `whiskydb/research_missing`): the v2.7.1 refactor had removed the local `attempts` variable in `_ai_search_whisky_text` but still passed `attempts=attempts` to `_ai_call` → `NameError: name 'attempts' is not defined`. The argument is removed again; `_ai_call` then uses its default (both model attempts, with and without JSON mode) — exactly the pre-v2.7.0 behaviour. Photo analysis was not affected (its `attempts` is defined correctly). Also cleaned up the stale v2.7.0 docstrings that still described `tools` on chat/completions. Card stays 1.8.1 (no card change).

## What changed in v2.7.1

**Web-search research moved to the Mistral Agents API** — `web_search` is not supported on `/v1/chat/completions` (HTTP 400 "WebSearchTool connector is not supported"), so the market-value & label research is now a separate, text-based second stage over the Agents API (create agent once per API key, then a stateless `POST /v1/conversations` with `store: false`). Photo/text recognition (stage 1) stays on chat completions, untouched.

- Stage 2 runs only when the **AI web search** option is ON **and** the endpoint is `api.mistral.ai`; foreign endpoints behave as before (fields stay null). Exactly **one billed web search per research action** — no model-fallback repeats (Mistral bills web searches separately, currently **$30 per 1,000 searches**; the option description now says so). If the endpoint rejects agent/tool (400/403/404, e.g. free tier without web search), it logs the response body and continues cleanly without the tool — fields null, no hallucinated prices, no exception, card stays usable.
- The agent returns strict JSON (`market_value`, `market_value_source`, `market_value_source_url`, `label_image_url`); source citation stays mandatory, otherwise the value is null. Purchase price untouched, maintained values and discarded labels never refilled — all unchanged.
- Batch service `whiskydb/research_missing` stays serial, per bottle max. 1 search, inter-bottle pause raised from 1 s to **2 s** (cost/rate protection); completion event {done, skipped, failed} unchanged.
- Card 1.8.0 → **1.8.1**: the per-bottle research button now shows a "Research running…" loading state while the websocket command is in flight (12-language i18n).

## What changed in v2.7.0

**AI researches market value + label** — the purchase price (`price`) is NEVER touched by the AI, and already-maintained values are never auto-overwritten:

- New option **AI web search (market value & label)** (`ai_web_search`): default ON at the Mistral endpoint, OFF at foreign endpoints (Ollama/LM Studio have no web-search tool; Mistral bills web searches separately). If the endpoint rejects the `web_search` tool (HTTP 400), the request cleanly retries without it — prices then stay `null`, never guessed from model memory.
- The AI research target now also returns `market_value`, `market_value_source`, `market_value_source_url` and `label_image_url` (a real public product photo URL of the exact bottle — identical to the original label, no AI-generated art), mapped to `current_value` / `current_value_source` / `current_value_date` (today) / `label_image_url`. Only verifiable shop prices (whisky.de, whisky.com, whiskyfass.de, amazon.de, other retail) — no forum/archive/auction prices. Anti-hallucination unchanged: no verifiable find → null → gap in the validation screen. AI results still land in the form first; saving happens only on click.
- Card detail view per bottle: **🔍 Research market value & label** (new websocket command `whiskydb/research_whisky`) fills ONLY empty fields — never the purchase price, never maintained market values, never discarded labels. **🚫 Discard label** clears `label_image_url` and sets the new `label_image_discarded` flag (missing field = false, no migration) so future batch research does not refill it; only an explicit edit does.
- Phase 2: new service **`whiskydb/research_missing`** — batch over all records missing a market-value source or label image, serial with 1 s delay, fill-empty-only; fires `whiskydb_research_done` with {done, skipped, failed}. Started manually by the user.
- Card 1.7.0 → 1.8.0; 12-language i18n for all new strings and service/option fields.

## What changed in v2.6.1

Fix for the broken **photo analysis** (text search was unaffected):

- `pixtral-12b` is deprecated (02.11.2025) and retired (31.12.2025) at Mistral — removed from the vision model lists; the current multimodal models are `mistral-medium-latest` / `mistral-small-latest`.
- The image is now sent per model in two variants: first the nested `image_url` object (OpenAI/Ollama standard), and on HTTP 400 one retry with the plain-string variant that Mistral expects (`"image_url": "data:...;base64,..."`) — only then the next model. Foreign endpoints stay compatible.
- Error logging now includes the response body (first ~300 chars) on any non-200, so 400s are unambiguously explainable.

## What changed in v2.6.0

**Wishlist / repurchase decisions** on tastings — a verdict is its own categorical field, deliberately NOT part of the quality score:

- New optional tasting fields `wishlist` (`again` / `only_at_price` / `never`, validated) and `wishlist_price` (price limit, only relevant for `only_at_price`), accepted by `add_tasting` / `update_tasting` and editable in the tasting form; shown as a row in the tasting detail.
- **Effective recommendation per whisky**: among several tastings of the same whisky (linked or free, grouped by linked id or name+distillery), the temporally newest tasting WITH a verdict is the current recommendation; newer tastings without a verdict don't change it, older verdicts remain visible as history in the tasting detail.
- **Wishlist overview** at the top of the 🥂 Verkostungen tab: one row per whisky with name, distillery, effective verdict badge, price limit, decision date and a jump link to the tasting — grouped into "Zu kaufen" (not owned) and "Wieder kaufen" (owned). `never` stays in the tasting detail only (the overview is a shopping list, not a graveyard). Plus a verdict filter in the tab toolbar.
- 12-language i18n for all new strings and service fields. Card 1.6.0 → 1.7.0.

## What changed in v2.5.0

**Label images**: every whisky record can carry a label image via `label_image_url` (card form, `add_whisky`/`update_whisky` — field already existed). The detail view now shows it **large** (up to 320 px, `object-fit: contain` so the whole label is visible) with an "Etikett" caption; tiles prefer the label image too. Fallback chain is clean: `label_image_url` → `image_url` → styled placeholder ("Kein Bild hinterlegt"). No AI label generation in this release (nice-to-have, later).

## What changed in v2.4.0

**Value meta level** — purchase price and market value are now strictly separated and traceable:

- New fields `current_value_source` (e.g. `whisky.de`) and `current_value_date` (YYYY-MM-DD) on whisky records, editable via card form and `add_whisky`/`update_whisky`. Rule enforced by the backend: **`current_value` requires `current_value_date`**. Only regular retail prices count as market value (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL — no promo/portal low prices; noted in the form).
- **€/dram per bottle** (2.5 cl rule: price ÷ (volume_ml ÷ 25)) in the detail view, with transparent basis: purchase price when present, otherwise market value (e.g. a gifted bottle shows €/dram on market basis).
- **Statistics panel**: purchase value vs. market value of the remaining stock, plus the derived delta in € and % — computed only, never stored. The market sum only covers records that actually have a `current_value`, and the coverage is shown (`davon mit Marktwert: 14 / 40`).
- The existing `sensor.whiskydb_collection_value` and all services keep their behavior (no breaking change). The migration of researched market prices out of `price` into `current_value` is a separate, explicitly approved data step.

## What changed in v2.3.0

The tasting diary is now a **first-class, separate flow** — tastings are events, not possessions:

- New card tab **🥂 Verkostungen** shows only the tasting diary (`tasting_log`), newest first (optionally best first), with a source filter (own bottle / sample / bar / at friends' / festival / shop / other). The **🥂 Getrunkene** tab now shows only emptied possessions (finished bottles and samples of your own collection) — no more mixing, no double display.
- The **🥂 Verkostung** button is always visible in the card header (not buried in a tab), and the tasting form is its own dialog — clearly separated from adding a bottle to the collection.
- Tastings can be **linked to a collection whisky** (`linked_whisky_id`) or stand completely free, and now capture the full tasting context: occasion, company, glass, water added, how long the bottle had been open (`opened_minutes`), and structured own notes (nose / palate / finish).
- **New rating schema**: five sub-scores 0–5 in 0.25 steps (nose 20 %, taste 35 %, finish 25 %, complexity 12 %, presentation 8 %); the weighted total is stored as `score_total` (rounded to 0.25, ties up) and `score_exact`. Bottles aggregate the `score_total` of all their linked tastings (`Ø exact → rounded`, with count and per-dimension means in the detail view). The star display is replaced by a `X.XX / 5` badge; the legacy `rating` field is kept untouched for old data. Sorting: higher = better.
- **Blind tasting**: official/external notes (`official_notes`, `official_rating`) are hidden in the card until explicitly revealed per tasting (`notes_revealed`).
- New service **`whiskydb/update_tasting`** (edit tastings, set the reveal state); `whiskydb/add_tasting` accepts all new fields. All new fields are optional — existing data keeps working unchanged. Websocket commands stay admin-free.
- All new UI strings in all 12 languages; service descriptions in all 12 `translations/*.json`.

## What changed in v2.2.1

Live refresh of the Lovelace card now works for **every user, not just admins**:

- HA's websocket API allows only admins to subscribe to custom events, so
  non-admin users (e.g. a second household account) got `Unauthorized` errors
  and no auto-refresh of the card.
- The integration now provides a `whiskydb/subscribe_updates` websocket
  command (no admin required) and the card subscribes through it instead of
  listening to the `whiskydb_updated` event directly.
- After updating, reload the integration and do a hard refresh of the
  dashboard so the new card is served.

## What changed in v2.2.0

The repository was internationalized to English:

- `strings.json` and `services.yaml` now use **English as the source language**
  (German users still see German via `de.json` — the UI is unchanged).
- Integration log messages and error messages are now English.
- Sensor attributes were renamed to English: `nach_land` → `by_country`,
  `nach_region` → `by_region`, `nach_destillerie` → `by_distillery`,
  `nach_typ` → `by_type`, `torfigkeit` → `by_peat`,
  `durchschnittspreis` → `average_price`; units are now `bottles` / `years`.
  **Update any templates or automations that read these attributes.**
- New installations get English default names ("Collection", "Rack 1");
  existing data is untouched.

## Security

WhiskyDB treats AI answers and uploaded photos as **untrusted input**:

- **No eval/exec/pickle/subprocess, no `yaml.load`, no SQL** — storage is a
  plain JSON file (`whiskydb_data.json`); no `verify=False`, no insecure SSL.
- **XSS**: the Lovelace card escapes all dynamic values in HTML (`escapeHtml`),
  uses `textContent` for toasts; KI result fields are escaped in text and
  attribute contexts. The API key is never logged and lives only in the HA
  config entry (standard).
- **Prompt injection**: AI responses are parsed as strict JSON, validated
  (date format, ISO-4217, URL scheme, plausibility bounds), escaped in the UI
  and never executed server-side. Prices without a verifiable source stay
  `null` — never guessed.
- **Access**: KI WebSocket commands and `research_missing` are admin-only and
  rate-limited (paid API calls). `get_data` is readable by all HA users of the
  instance — the collection is visible to every account; restrict access
  accordingly. **The API key is stored in Home Assistant's config storage
  (`.storage`, unencrypted) — protect your backups.**
- **URLs**: only `https://` is stored/rendered for images and external links;
  the backend never fetches stored URLs server-side.

## Attribution

- Based on **ha-whisky** by Jérémie Silvent (MIT)
- ha-whisky is based on **Millésime** by Redsklns (MIT)
- This edition: dentaguardian — MIT, see [LICENSE](LICENSE)

## License

MIT — see [LICENSE](LICENSE).
