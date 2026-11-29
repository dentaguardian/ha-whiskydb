# WhiskyDB — Your whisky collection in Home Assistant 🥃

**WhiskyDB** is a multilingual Home Assistant integration with its own Lovelace
card for managing your whisky collection: collections and racks, bottles with a
status (sealed / opened / finished), fill-level tracking, a tasting journal,
statistics sensors — and optional AI support for label recognition and whisky
search via any OpenAI-compatible endpoint (default: **Mistral**; alternatives:
Ollama, LM Studio, OpenRouter …).

International fork of [ha-whisky](https://github.com/silventjeremie-lgtm/ha-whisky)
(Jérémie Silvent), which itself derives from
[Millésime](https://github.com/Redsklns/millesime) (Redsklns).
See [LICENSE](LICENSE) — all original authors remain credited.

## What makes WhiskyDB different from the original?

| | ha-whisky (original) | WhiskyDB (this fork) |
|---|---|---|
| UI (integration + card) | French | **12 languages** — follows the Home Assistant language automatically |
| AI backend | Google Gemini (Gemini key only) | **OpenAI-compatible** — default Mistral, configurable endpoint (Ollama, LM Studio, OpenRouter …) |
| Domain / entities | `whisky` | `whiskydb` (`sensor.whiskydb_total`, …) |
| Data file | `whisky_data.json` | `whiskydb_data.json` |
| Services | 18 (French descriptions) | the same 18, translated (English source + 11 translations) |
| Sensor names | "Whisky Ouvertes" etc. | "WhiskyDB Opened" etc. |

## Features

- 📦 **Collections & racks** – multiple cabinets, racks with columns/shelves/levels, visual placement in the card
- 🍾 **Bottle management** – multiple bottles per whisky record, status sealed/opened/finished, opening dates, fill level in %
- 🥂 **Tasting journal** – whiskies you merely tasted, without owning a bottle (bar, friends, tastings)
- 🤖 **AI support** (optional) – upload a label photo → the data sheet is filled in automatically; free-text search ("Islay, peated, around €60")
- 📊 **7 sensors** – `whiskydb_total`, `_opened`, `_sealed`, `_finished`, `_distilleries`, `_collection_value`, `_average_age`, including breakdown attributes (country, region, distillery, type, peat)
- ⚡ **Events for automations** – `whiskydb_bottle_opened`, `whiskydb_bottle_finished`, `whiskydb_bottle_low` (fill level below threshold), `whiskydb_tasting_added`, `whiskydb_updated`
- 🃏 **Lovelace card** – registered automatically as a resource by the integration (`/whiskydb/whisky-card.js`)

## Installation

### Option A — Manual (recommended if HACS gives you trouble)

1. Download the repository as a ZIP (green **Code** button → **Download ZIP**) and extract it.
2. Copy the folder `custom_components/whiskydb/` via Samba (e.g. `\\homeassistant.local\config\`) or SFTP to `/config/custom_components/whiskydb/`.
3. Restart Home Assistant (Settings → System → Restart).
4. Settings → Devices & Services → **Add Integration** → search for "WhiskyDB" and set it up.

### Option B — HACS (custom repository)

1. HACS → three dots at the top right → **Custom repositories**.
2. Add `dentaguardian/ha-whiskydb` with type **Integration**.
3. Install WhiskyDB in HACS, restart Home Assistant, then add the integration as above.

> **Note:** If the HACS download fails with an `aiohttp` error (GitHub headers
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

**AI answer language:** label recognition and AI search respond automatically
in the language set in Home Assistant under *Settings → General → Language*.

## Languages

WhiskyDB speaks 12 languages — the config dialog, the sensor names, all 18
services and (since v2.1.1) the complete Lovelace card follow your Home
Assistant language automatically:

| Language | File | Language | File |
|---|---|---|---|
| German | `de.json` | Chinese (Traditional) | `zh-Hant.json` |
| English | `en.json` | Japanese | `ja.json` |
| French | `fr.json` | Korean | `ko.json` |
| Spanish | `es.json` | Polish | `pl.json` |
| Italian | `it.json` | Dutch | `nl.json` |
| Chinese (Simplified) | `zh-Hans.json` | Portuguese (Brazil) | `pt-BR.json` |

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
language: auto   # default: follows the HA language — or set directly: de, en, fr, es,
                 # it, nl, pl, pt-BR, ja, ko, zh-Hans, zh-Hant
```

The card follows the Home Assistant language by default (`auto`); unknown
languages fall back to English, missing texts fall back to English or German.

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

## Attribution

- Based on **ha-whisky** by Jérémie Silvent (MIT)
- ha-whisky is based on **Millésime** by Redsklns (MIT)
- This edition: dentaguardian — MIT, see [LICENSE](LICENSE)

## License

MIT — see [LICENSE](LICENSE).
