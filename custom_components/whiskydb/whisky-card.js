// WhiskyDB — Lovelace card
// Independent project derived from Millésime (github.com/Redsklns/ha-millesime,
// MIT license): same architectural style (vanilla Web Component, Shadow DOM,
// template-string rendering), whisky-only vocabulary. Multilingual UI (28
// languages); AI label recognition goes to any OpenAI-compatible endpoint
// (default: Mistral) instead of Gemini.
//
// The pure functions (DOM-free) are exported at the end of the file so they
// can be tested with Node (see tests/), without a browser or HA.

const DOMAIN = "whiskydb";
const VERSION = "1.9.4";

// ── i18n: multilingual UI (German source strings) ──
// Language dictionaries: German source string -> translation.
// Fallback chain in tr(): language -> English -> German (source).
const CARD_I18N = {
"en": {
  "Nur für Administratoren.": "Administrators only.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Too many requests — please wait a moment and try again.",
  "Bild zu groß (max. 8 MB).": "Image too large (max. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Unsupported image format (PNG, JPEG, WebP only).",
  "Änderungen verwerfen?": "Discard changes?",
  "Verwerfen": "Discard",  "% verbleibend": "% remaining",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Settings → Apps → Home Assistant → Permissions → Camera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>No usable fields.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API key invalid or rejected by the provider.",
  "Abbrechen": "Cancel",
  "Abfülljahr": "Bottling year",
  "Abgang": "Finish",
  "Aktualisieren": "Update",
  "Aktueller geschätzter Wert": "Current estimated value",
  "Alkoholgehalt (% vol)": "Alcohol by volume (ABV)",
  "Alle Arten": "All types",
  "Alle Status": "All statuses",
  "Alle Typen": "All types",
  "Alle Verdicts": "All verdicts",
  "Allgemeine Notizen": "General notes",
  "Als leer markieren": "Mark as empty",
  "Alter (Jahre)": "Age (years)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyzes the label with AI — check the results before saving.",
  "Anfangsstatus": "Initial status",
  "Anlass": "Occasion",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Response truncated — please try again with a sharper photo.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI response unreadable — please try again.",
  "Anzahl": "Quantity",
  "Art": "Type",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "No usable information was recognised on the photo — please fill in manually.",
  "Aufmachung": "Presentation",
  "Ausgewählte Felder übernehmen": "Apply selected fields",
  "Bar": "Bar",
  "Barcode": "Barcode",
  "Basis: Kaufpreis": "Basis: purchase price",
  "Basis: Marktwert": "Basis: market value",
  "Batch": "Batch",
  "Bei Freunden": "At friends'",
  "Bereits gepflegt — nichts zu ergänzen.": "Already maintained — nothing to add.",
  "Beste zuerst": "Best first",
  "Bewertung": "Rating",
  "Bewertung (/5)": "Rating (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Until then, the gallery route keeps working.",
  "Datum": "Date",
  "Datum unbekannt": "Date unknown",
  "Der Name des Whiskys ist erforderlich.": "The whisky name is required.",
  "Destillationsjahr": "Distillation year",
  "Destillerie": "Distillery",
  "Destillerien": "Distilleries",
  "Diese Verkostung löschen": "Delete this tasting",
  "Diese Verkostung löschen?": "Delete this tasting?",
  "Dieses Exemplar entfernen?": "Remove this bottle?",
  "Differenz (Markt − Kauf)": "Delta (market − purchase)",
  "Durchschnittsalter (Jahre)": "Average age (years)",
  "Edition": "Edition",
  "Eigene Flasche": "Own bottle",
  "Einträge": "Entries",
  "Einträge,": "entries,",
  "Einträgen angezeigt (": "entries shown (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Sub-scores (0–5, 0.25 steps)",
  "Enddatum unbekannt": "End date unknown",
  "Entfernen": "Remove",
  "Entscheidung vom": "Decision of",
  "Ergebnisse der Erkennung": "Recognition results",
  "Etikett": "Label",
  "Etikett verwerfen?": "Discard the label image?",
  "Etikettenfoto (URL)": "Label photo (URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "External ID",
  "Externer Link": "External link",
  "Fassnummer": "Cask number",
  "Fasstyp": "Cask type",
  "Fehler:": "Error:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "field(s) recognised and applied automatically — please review and save.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "field(s) applied — please review and save.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Fields are applied automatically to the form below (except those already filled in manually) — adjust the checkboxes, then click “Apply”. Nothing is saved until you submit the form.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (Cask Finish)",
  "Flasche": "Bottle",
  "Flaschen": "Bottles",
  "Flaschen)": "bottles)",
  "Flaschennummer": "Bottle number",
  "Foto (URL)": "Photo (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Photo from gallery: Direct camera access is only available over secure ",
  "Foto konnte nicht gelesen werden.": "Photo could not be read.",
  "Foto leer oder unlesbar.": "Photo empty or unreadable.",
  "Füllstand": "Fill level",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "For a whisky you only tasted (bar, at a friend's, tasting) — without adding it to your collection.",
  "Gaumen": "Palate",
  "Gesamtkonfidenz:": "Overall confidence:",
  "Gesamtzahl produzierter Flaschen": "Total bottles produced",
  "Geschmack": "Taste",
  "Gesellschaft": "Company",
  "Geöffnet": "Opened",
  "Glas": "Glass",
  "Hinzufügen": "Add",
  "Hoch": "High",
  "Ja": "Yes",
  "Jahre": "years",
  "KI-Dienst momentan nicht erreichbar.": "AI service currently unavailable.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Camera access denied — check the Home Assistant app permissions ",
  "Kaufdatum": "Purchase date",
  "Kaufort": "Purchase location",
  "Kaufpreis": "Purchase price",
  "Kaufwert (Bestand)": "Purchase value (stock)",
  "Kaufwert": "Purchase value",
  "Voll": "Full",
  "Angebrochen": "Opened",
  "Bestand": "Stock",
  "Gesamt": "Total",
  "mit Kaufpreis": "with purchase price",
  "Kein Bild hinterlegt": "No image stored",
  "Kein Exemplar.": "No bottle.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "No AI API key configured — set it in the integration settings or enter the data manually.",
  "Kein Modell mit diesem API-Key erreichbar.": "No model reachable with this API key.",
  "Keine Einträge entsprechen diesen Filtern.": "No entries match these filters.",
  "Keine Verknüpfung": "No link",
  "Kommentar": "Comment",
  "Komplexität": "Complexity",
  "Kühlfiltration": "Chill filtered",
  "Laden": "Shop",
  "Lagerort": "Storage location",
  "Land": "Country",
  "Leer": "Empty",
  "Leer seit": "Empty since",
  "Lieblinge": "Favourites",
  "Lieblingsflasche": "Favourite bottle",
  "Limitierte Edition": "Limited edition",
  "Marke": "Brand",
  "Marktwert (Bestand)": "Market value (stock)",
  "Marktwert (Fachhandelspreis)": "Market value (retail price)",
  "Marktwert-Datum": "Market value date",
  "Marktwert-Quelle": "Market value source",
  "Mittel": "Medium",
  "Nach Destillerie": "By distillery",
  "Nach Land": "By country",
  "Nach Region": "By region",
  "Nach Typ": "By type",
  "Name *": "Name *",
  "Nase": "Nose",
  "Natürliche Farbe": "Natural colour",
  "Nein": "No",
  "Neueste zuerst": "Newest first",
  "Nicht angegeben": "Not specified",
  "Nicht einsortiert": "Not placed in rack",
  "Nie wieder": "Never again",
  "Niedrig": "Low",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "No whisky yet — click ➕ Add to start your collection.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "No tastings yet — add one via \"🥂 Tasting\".",
  "Noch keine geleerten Flaschen oder Samples.": "No emptied bottles or samples yet.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "No finished whiskies yet — mark a bottle as empty or add a tasting outside your collection.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Only at price X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Only empty fields are filled; the purchase price stays untouched.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Only regular retail prices as market value (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — no promo or portal low prices.",
  "Offizielle Bewertung (/5)": "Official rating (/5)",
  "Offizielle/externe Noten": "Official/external notes",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Official/external notes (blind — visible only after reveal)",
  "Ort der Verkostung": "Tasting location",
  "Persönliche Anmerkungen": "Personal notes",
  "Persönliche Bewertung (/5)": "Personal rating (/5)",
  "Phenole (ppm)": "Phenols (ppm)",
  "Platz": "Slot",
  "Preislimit (€)": "Price limit (€)",
  "Recherche fehlgeschlagen:": "Research failed:",
  "Recherche läuft…": "Research in progress…",
  "Regal": "Rack",
  "Region": "Region",
  "Reifungsdauer (Jahre)": "Maturation (years)",
  "Reifungsübersicht": "Maturation summary",
  "Sample": "Sample",
  "Schließen": "Close",
  "Sonstiges": "Other",
  "Speichern": "Save",
  "Standort der Destillerie": "Distillery location",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AI provider daily limit exceeded — try again tomorrow or enter the data manually.",
  "Torfig": "Peated",
  "Torfigkeit": "Peatiness",
  "Typ": "Type",
  "Unabhängige Abfüllung": "Independent bottling",
  "Unabhängiger Abfüller": "Independent bottler",
  "Unbekannt": "Unknown",
  "Unbekannter Fehler.": "Unknown error.",
  "Ungültiger Füllstand (0 bis 100).": "Invalid fill level (0 to 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "connections (https). This is not a WhiskyDB issue — ",
  "Verknüpft mit": "Linked to",
  "Verknüpfung zur Sammlung": "Link to collection",
  "Verkostet am": "Tasted on",
  "Verkostung": "Tasting",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "A tasting as its own event — linked to a collection bottle or free-standing (sample, bar, someone else's bottle).",
  "Verkostungen": "tastings",
  "Versiegelt": "Sealed",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Manage your whisky collection: detailed entries, AI photo recognition, statistics.",
  "Volumen (ml)": "Volume (ml)",
  "Wasser dazu": "Water added",
  "Wert (aktueller Bestand)": "Value (current stock)",
  "Wert pro Dram": "Value per dram",
  "Wert-Metaebene": "Value meta level",
  "Whisky bearbeiten": "Edit whisky",
  "Whisky hinzufügen": "Add whisky",
  "Whisky(s) getrunken": "whisky(s) drunk",
  "WhiskyDB — Sammlung": "WhiskyDB — Collection",
  "Whiskybase-ID (optional)": "Whiskybase ID (optional)",
  "Whiskybase-Link (optional)": "Whiskybase link (optional)",
  "Wie lange offen (Min.)": "Open for (min)",
  "Wieder kaufen": "Buy again",
  "Wiederkauf": "Repurchase",
  "Wishlist-Übersicht": "Wishlist overview",
  "Währung": "Currency",
  "Zeitüberschreitung — bitte erneut versuchen.": "Timed out — please try again.",
  "Zu kaufen": "To buy",
  "Zur Sammlung hinzufügen": "Add to collection",
  "Zur Verkostung springen": "Jump to tasting",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia unavailable:",
  "aus der Sammlung,": "from the collection,",
  "außerhalb)": "outside)",
  "davon mit Marktwert": "of which with market value",
  "endgültig löschen — inklusive aller Exemplare?": "delete permanently — including all bottles?",
  "falls abweichend von der Destillerie": "if different from the distillery",
  "geöffnet": "opened",
  "geöffnet am": "opened on",
  "keine Flasche": "no bottle",
  "leer": "empty",
  "leer seit": "empty since",
  "nicht torfig": "not peated",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "take the photo with your camera app and then select it in the gallery, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "or connect via https (external URL / Nabu Casa) for direct capture.",
  "torfig": "peated",
  "versiegelt": "sealed",
  "von": "of",
  "z. B. 16 Year Old": "e.g. 16 Year Old",
  "z. B. 16, leer bei NAS": "e.g. 16, empty for NAS",
  "z. B. Bar Le Malt": "e.g. Bar Le Malt",
  "z. B. Islay": "e.g. Islay",
  "z. B. Lagavulin": "e.g. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "e.g. Lagavulin 16 Years Old",
  "z. B. Schottland": "e.g. Scotland",
  "z. B. Talisker 18 Years Old": "e.g. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "e.g. living room cabinet",
  "z. B. leicht, mittel, stark": "e.g. light, medium, strong",
  "z. B. whisky.de": "e.g. whisky.de",
  "Öffnen": "Open",
  "Ø": "Avg.",
  "Ø gesamt": "Overall Ø",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Edit",
  "➕ Exemplar hinzufügen": "➕ Add bottle",
  "➕ Hinzufügen": "➕ Add",
  "⭐ Notizen & Medien": "⭐ Notes & media",
  "🌍 Herkunft": "🌍 Origin",
  "🏷️ Klassifikation": "🏷️ Classification",
  "👃 Eigene Notizen": "👃 Own notes",
  "👃 Verkostung": "👃 Tasting",
  "💰 Persönliche Sammlung": "💰 Personal collection",
  "📊 Sammlungs-Statistiken": "📊 Collection statistics",
  "📊 Statistiken": "📊 Statistics",
  "📥 Beim Anlegen": "📥 On creation",
  "📦 Abfüllung": "📦 Bottling",
  "📷 Aufnehmen": "📷 Capture",
  "📷 Foto aufnehmen": "📷 Take photo",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Research market value & label",
  "🔎 Foto wird analysiert…": "🔎 Photo is being analysed…",
  "🔎 Name, Destillerie, Region…": "🔎 Name, distillery, region…",
  "🔓 Offizielle Noten aufdecken": "🔓 Reveal official notes",
  "🔗 Externe Referenzen": "🔗 External references",
  "🔬 Eigenschaften": "🔬 Properties",
  "🖼️ Galerie": "🖼️ Gallery",
  "🗑️ Löschen": "🗑️ Delete",
  "🚫 Etikett verwerfen": "🚫 Discard label",
  "🛢️ Fassreifung": "🛢️ Cask maturation",
  "🥂 Außerhalb der Sammlung": "🥂 Outside the collection",
  "🥂 Getrunkene": "🥂 Finished",
  "🥂 Verkostung": "🥂 Tasting",
  "🥂 Verkostung bearbeiten": "🥂 Edit tasting",
  "🥂 Verkostung hinzufügen": "🥂 Add tasting",
  "🥂 Verkostungen": "🥂 Tastings",
  "🥃 Identität": "🥃 Identity",
  "🥃 Sammlung": "🥃 Collection",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Collection"
},
"es": {
  "Nur für Administratoren.": "Solo administradores.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Demasiadas solicitudes: espera un momento e inténtalo de nuevo.",
  "Bild zu groß (max. 8 MB).": "Imagen demasiado grande (máx. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Formato de imagen no compatible (solo PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "¿Descartar los cambios?",
  "Verwerfen": "Descartar",  "% verbleibend": "% restante",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Ajustes → Aplicaciones → Home Assistant → Permisos → Cámara). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>No hay campos aprovechables.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Clave de API no válida o rechazada por el proveedor.",
  "Abbrechen": "Cancelar",
  "Abfülljahr": "Año de embotellado",
  "Abgang": "Final",
  "Aktualisieren": "Actualizar",
  "Aktueller geschätzter Wert": "Valor actual estimado",
  "Alkoholgehalt (% vol)": "Gradación alcohólica (% vol)",
  "Alle Arten": "Todos los tipos",
  "Alle Status": "Todos los estados",
  "Alle Typen": "Todos los tipos",
  "Alle Verdicts": "Todos los juicios",
  "Allgemeine Notizen": "Notas generales",
  "Als leer markieren": "Marcar como terminada",
  "Alter (Jahre)": "Edad (años)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analiza la etiqueta con IA — comprueba los resultados antes de guardar.",
  "Anfangsstatus": "Estado inicial",
  "Anlass": "ocasión",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Respuesta truncada — inténtalo de nuevo con una foto más nítida.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Respuesta de la IA ilegible — inténtalo de nuevo.",
  "Anzahl": "Cantidad",
  "Art": "Tipo",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "No se reconoció información aprovechable en la foto — complétala manualmente.",
  "Aufmachung": "Presentación",
  "Ausgewählte Felder übernehmen": "Aplicar campos seleccionados",
  "Bar": "Bar",
  "Barcode": "Código de barras",
  "Basis: Kaufpreis": "Base: precio de compra",
  "Basis: Marktwert": "Base: valor de mercado",
  "Batch": "Lote",
  "Bei Freunden": "En casa de amigos",
  "Bereits gepflegt — nichts zu ergänzen.": "Ya está mantenido — nada que añadir.",
  "Beste zuerst": "Mejores primero",
  "Bewertung": "Valoración",
  "Bewertung (/5)": "Valoración (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Mientras tanto, la vía de la galería sigue funcionando.",
  "Datum": "Fecha",
  "Datum unbekannt": "Fecha desconocida",
  "Der Name des Whiskys ist erforderlich.": "El nombre del whisky es obligatorio.",
  "Destillationsjahr": "Año de destilación",
  "Destillerie": "Destilería",
  "Destillerien": "Destilerías",
  "Diese Verkostung löschen": "Eliminar esta degustación",
  "Diese Verkostung löschen?": "¿Eliminar esta degustación?",
  "Dieses Exemplar entfernen?": "¿Retirar esta botella?",
  "Differenz (Markt − Kauf)": "Diferencia (mercado − compra)",
  "Durchschnittsalter (Jahre)": "Edad media (años)",
  "Edition": "Edición",
  "Eigene Flasche": "Botella propia",
  "Einträge": "Entradas",
  "Einträge,": "entradas,",
  "Einträgen angezeigt (": "entradas mostradas (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Subpuntuaciones (0–5, pasos de 0,25)",
  "Enddatum unbekannt": "Fecha de fin desconocida",
  "Entfernen": "Retirar",
  "Entscheidung vom": "Decisión del",
  "Ergebnisse der Erkennung": "Resultados del reconocimiento",
  "Etikett": "Etiqueta",
  "Etikett verwerfen?": "¿Descartar la imagen de la etiqueta?",
  "Etikettenfoto (URL)": "Foto de etiqueta (URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "ID externo",
  "Externer Link": "Enlace externo",
  "Fassnummer": "Número de barrica",
  "Fasstyp": "Tipo de barrica",
  "Fehler:": "Error:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "campo(s) reconocido(s) y aplicado(s) automáticamente — revisa y guarda.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "campo(s) aplicado(s) — revisa y guarda.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Los campos se aplican automáticamente al formulario de abajo (excepto los ya rellenados a mano) — ajusta las casillas y pulsa «Aplicar». No se guarda nada hasta que envíes el formulario.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (Cask Finish)",
  "Flasche": "Botella",
  "Flaschen": "Botellas",
  "Flaschen)": "botellas)",
  "Flaschennummer": "Número de botella",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto desde la galería: el acceso directo a la cámara solo funciona con ",
  "Foto konnte nicht gelesen werden.": "No se pudo leer la foto.",
  "Foto leer oder unlesbar.": "Foto vacía o ilegible.",
  "Füllstand": "Nivel de llenado",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Para un whisky solo degustado (bar, casa de amigos, cata) — sin añadirlo a la colección.",
  "Gaumen": "Paladar",
  "Gesamtkonfidenz:": "Confianza global:",
  "Gesamtzahl produzierter Flaschen": "Botellas totales producidas",
  "Geschmack": "Sabor",
  "Gesellschaft": "Compañía",
  "Geöffnet": "Abierta",
  "Glas": "Copa",
  "Hinzufügen": "Añadir",
  "Hoch": "Alta",
  "Ja": "Sí",
  "Jahre": "años",
  "KI-Dienst momentan nicht erreichbar.": "Servicio de IA no disponible en este momento.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Acceso a la cámara denegado — comprueba los permisos de la app de Home Assistant ",
  "Kaufdatum": "Fecha de compra",
  "Kaufort": "Lugar de compra",
  "Kaufpreis": "Precio de compra",
  "Kaufwert (Bestand)": "Valor de compra (existencias)",
  "Kaufwert": "Valor de compra",
  "Voll": "Llena",
  "Angebrochen": "Abierta",
  "Bestand": "Existencias",
  "Gesamt": "Total",
  "mit Kaufpreis": "con precio de compra",
  "Kein Bild hinterlegt": "Sin imagen guardada",
  "Kein Exemplar.": "Sin botella.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "No hay clave de API de IA configurada — introdúcela en los ajustes de la integración o escribe los datos a mano.",
  "Kein Modell mit diesem API-Key erreichbar.": "No hay ningún modelo accesible con esta clave de API.",
  "Keine Einträge entsprechen diesen Filtern.": "Ninguna entrada coincide con estos filtros.",
  "Keine Verknüpfung": "Sin vínculo",
  "Kommentar": "Comentario",
  "Komplexität": "Complejidad",
  "Kühlfiltration": "Filtrado en frío",
  "Laden": "Tienda",
  "Lagerort": "Lugar de almacenaje",
  "Land": "País",
  "Leer": "Terminada",
  "Leer seit": "Terminada desde",
  "Lieblinge": "Favoritos",
  "Lieblingsflasche": "Botella favorita",
  "Limitierte Edition": "Edición limitada",
  "Marke": "Marca",
  "Marktwert (Bestand)": "Valor de mercado (existencias)",
  "Marktwert (Fachhandelspreis)": "Valor de mercado (precio de comercio)",
  "Marktwert-Datum": "Fecha del valor de mercado",
  "Marktwert-Quelle": "Fuente del valor de mercado",
  "Mittel": "Media",
  "Nach Destillerie": "Por destilería",
  "Nach Land": "Por país",
  "Nach Region": "Por región",
  "Nach Typ": "Por tipo",
  "Name *": "Nombre *",
  "Nase": "Nariz",
  "Natürliche Farbe": "Color natural",
  "Nein": "No",
  "Neueste zuerst": "Más recientes primero",
  "Nicht angegeben": "Sin especificar",
  "Nicht einsortiert": "Sin ubicar",
  "Nie wieder": "Nunca más",
  "Niedrig": "Baja",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Todavía no hay ningún whisky — pulsa ➕ Añadir para empezar tu colección.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Aún no hay catas — añade una con \"🥂 Cata\".",
  "Noch keine geleerten Flaschen oder Samples.": "Aún no hay botellas ni samples vacíos.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Todavía no hay whiskys terminados — marca una botella como terminada o añade una degustación fuera de la colección.",
  "Nosing": "Nariz",
  "Nur bei Preis X": "Solo a precio X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Solo se rellenan los campos vacíos; el precio de compra no se toca.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Solo precios regulares de tienda especializada como valor de mercado (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — sin precios promocionales ni mínimos de portales.",
  "Offizielle Bewertung (/5)": "Valoración oficial (/5)",
  "Offizielle/externe Noten": "Notas oficiales/externas",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Notas oficiales/externas (a ciegas — solo tras mostrarlas)",
  "Ort der Verkostung": "Lugar de la degustación",
  "Persönliche Anmerkungen": "Notas personales",
  "Persönliche Bewertung (/5)": "Valoración personal (/5)",
  "Phenole (ppm)": "Fenoles (ppm)",
  "Platz": "Hueco",
  "Preislimit (€)": "Límite de precio (€)",
  "Recherche fehlgeschlagen:": "Investigación fallida:",
  "Recherche läuft…": "Investigación en curso…",
  "Regal": "Estantería",
  "Region": "Región",
  "Reifungsdauer (Jahre)": "Duración de crianza (años)",
  "Reifungsübersicht": "Resumen de crianza",
  "Sample": "Sample",
  "Schließen": "Cerrar",
  "Sonstiges": "Otro",
  "Speichern": "Guardar",
  "Standort der Destillerie": "Ubicación de la destilería",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Límite diario del proveedor de IA superado — inténtalo mañana o escribe los datos a mano.",
  "Torfig": "Con turba",
  "Torfigkeit": "Turba",
  "Typ": "Tipo",
  "Unabhängige Abfüllung": "Embotellado independiente",
  "Unabhängiger Abfüller": "Embotellador independiente",
  "Unbekannt": "Desconocida",
  "Unbekannter Fehler.": "Error desconocido.",
  "Ungültiger Füllstand (0 bis 100).": "Nivel de llenado no válido (0 a 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "conexiones seguras (https). No es un fallo de WhiskyDB — ",
  "Verknüpft mit": "Vinculado a",
  "Verknüpfung zur Sammlung": "Vínculo con la colección",
  "Verkostet am": "Degustado el",
  "Verkostung": "Degustación",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Una cata como evento propio — vinculada a una botella de la colección o suelta (sample, bar, botella ajena).",
  "Verkostungen": "catas",
  "Versiegelt": "Sellada",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Gestiona tu colección de whiskys: entradas detalladas, reconocimiento de fotos con IA, estadísticas.",
  "Volumen (ml)": "Volumen (ml)",
  "Wasser dazu": "Agua añadida",
  "Wert (aktueller Bestand)": "Valor (existencias actuales)",
  "Wert pro Dram": "Valor por dramo",
  "Wert-Metaebene": "Nivel de metavalor",
  "Whisky bearbeiten": "Editar whisky",
  "Whisky hinzufügen": "Añadir whisky",
  "Whisky(s) getrunken": "whisky(s) bebido(s)",
  "WhiskyDB — Sammlung": "WhiskyDB — Colección",
  "Whiskybase-ID (optional)": "ID de Whiskybase (opcional)",
  "Whiskybase-Link (optional)": "Enlace de Whiskybase (opcional)",
  "Wie lange offen (Min.)": "Tiempo abierta (min)",
  "Wieder kaufen": "Comprar de nuevo",
  "Wiederkauf": "Recompra",
  "Wishlist-Übersicht": "Resumen de la lista de deseos",
  "Währung": "Moneda",
  "Zeitüberschreitung — bitte erneut versuchen.": "Tiempo de espera agotado — inténtalo de nuevo.",
  "Zu kaufen": "Por comprar",
  "Zur Sammlung hinzufügen": "Añadir a la colección",
  "Zur Verkostung springen": "Ir a la cata",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia no disponible:",
  "aus der Sammlung,": "de la colección,",
  "außerhalb)": "fuera)",
  "davon mit Marktwert": "de los cuales con valor de mercado",
  "endgültig löschen — inklusive aller Exemplare?": "¿eliminar definitivamente — incluidas todas las botellas?",
  "falls abweichend von der Destillerie": "si difiere de la destilería",
  "geöffnet": "abierta",
  "geöffnet am": "abierta el",
  "keine Flasche": "sin botella",
  "leer": "terminada",
  "leer seit": "terminada desde",
  "nicht torfig": "sin turba",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "haz la foto con tu app de cámara y selecciónala luego en la galería, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "o conéctate por https (URL externa / Nabu Casa) para la captura directa.",
  "torfig": "con turba",
  "versiegelt": "sellada",
  "von": "de",
  "z. B. 16 Year Old": "p. ej. 16 Year Old",
  "z. B. 16, leer bei NAS": "p. ej. 16, vacío para NAS",
  "z. B. Bar Le Malt": "p. ej. Bar Le Malt",
  "z. B. Islay": "p. ej. Islay",
  "z. B. Lagavulin": "p. ej. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "p. ej. Lagavulin 16 Years Old",
  "z. B. Schottland": "p. ej. Escocia",
  "z. B. Talisker 18 Years Old": "p. ej. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "p. ej. aparador del salón",
  "z. B. leicht, mittel, stark": "p. ej. suave, medio, intenso",
  "z. B. whisky.de": "p. ej. whisky.de",
  "Öffnen": "Abrir",
  "Ø": "prom.",
  "Ø gesamt": "Ø total",
  "€/Dram": "€/dramo",
  "✏️ Bearbeiten": "✏️ Editar",
  "➕ Exemplar hinzufügen": "➕ Añadir botella",
  "➕ Hinzufügen": "➕ Añadir",
  "⭐ Notizen & Medien": "⭐ Notas y multimedia",
  "🌍 Herkunft": "🌍 Origen",
  "🏷️ Klassifikation": "🏷️ Clasificación",
  "👃 Eigene Notizen": "👃 Notas propias",
  "👃 Verkostung": "👃 Degustación",
  "💰 Persönliche Sammlung": "💰 Colección personal",
  "📊 Sammlungs-Statistiken": "📊 Estadísticas de la colección",
  "📊 Statistiken": "📊 Estadísticas",
  "📥 Beim Anlegen": "📥 Al crear",
  "📦 Abfüllung": "📦 Embotellado",
  "📷 Aufnehmen": "📷 Capturar",
  "📷 Foto aufnehmen": "📷 Hacer foto",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Investigar valor de mercado y etiqueta",
  "🔎 Foto wird analysiert…": "🔎 Analizando la foto…",
  "🔎 Name, Destillerie, Region…": "🔎 Nombre, destilería, región…",
  "🔓 Offizielle Noten aufdecken": "🔓 Mostrar notas oficiales",
  "🔗 Externe Referenzen": "🔗 Referencias externas",
  "🔬 Eigenschaften": "🔬 Propiedades",
  "🖼️ Galerie": "🖼️ Galería",
  "🗑️ Löschen": "🗑️ Eliminar",
  "🚫 Etikett verwerfen": "🚫 Descartar etiqueta",
  "🛢️ Fassreifung": "🛢️ Crianza en barrica",
  "🥂 Außerhalb der Sammlung": "🥂 Fuera de la colección",
  "🥂 Getrunkene": "🥂 Whisky bebido",
  "🥂 Verkostung": "🥂 Cata",
  "🥂 Verkostung bearbeiten": "🥂 Editar cata",
  "🥂 Verkostung hinzufügen": "🥂 Añadir degustación",
  "🥂 Verkostungen": "🥂 Catas",
  "🥃 Identität": "🥃 Identidad",
  "🥃 Sammlung": "🥃 Colección",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Colección"
},
"fr": {
  "Nur für Administratoren.": "Administrateurs uniquement.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Trop de requêtes — veuillez patienter un instant puis réessayer.",
  "Bild zu groß (max. 8 MB).": "Image trop volumineuse (8 Mo max).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Format d'image non pris en charge (PNG, JPEG, WebP uniquement).",
  "Änderungen verwerfen?": "Abandonner les modifications ?",
  "Verwerfen": "Abandonner",  "% verbleibend": "% restante",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Réglages → Applications → Home Assistant → Autorisations → Caméra). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Aucun champ exploitable.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Clé d'API invalide ou refusée par le fournisseur.",
  "Abbrechen": "Annuler",
  "Abfülljahr": "Année de mise en bouteille",
  "Abgang": "Finale",
  "Aktualisieren": "Mettre à jour",
  "Aktueller geschätzter Wert": "Valeur actuelle estimée",
  "Alkoholgehalt (% vol)": "Taux d'alcool (% vol)",
  "Alle Arten": "Tous les types",
  "Alle Status": "Tous les statuts",
  "Alle Typen": "Tous les types",
  "Alle Verdicts": "Tous les verdicts",
  "Allgemeine Notizen": "Notes générales",
  "Als leer markieren": "Marquer comme terminée",
  "Alter (Jahre)": "Âge (années)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyse l'étiquette par IA — vérifie les résultats avant d'enregistrer.",
  "Anfangsstatus": "Statut initial",
  "Anlass": "Occasion",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Réponse tronquée — veuillez réessayer avec une photo plus nette.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Réponse de l'IA illisible — veuillez réessayer.",
  "Anzahl": "Quantité",
  "Art": "Type",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Aucune information exploitable reconnue sur la photo — veuillez compléter à la main.",
  "Aufmachung": "Présentation",
  "Ausgewählte Felder übernehmen": "Appliquer les champs sélectionnés",
  "Bar": "Bar",
  "Barcode": "Code-barres",
  "Basis: Kaufpreis": "Base : prix d'achat",
  "Basis: Marktwert": "Base : valeur de marché",
  "Batch": "Batch",
  "Bei Freunden": "Chez des amis",
  "Bereits gepflegt — nichts zu ergänzen.": "Déjà à jour — rien à ajouter.",
  "Beste zuerst": "Meilleures d'abord",
  "Bewertung": "Note",
  "Bewertung (/5)": "Note (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "D'ici là, le passage par la galerie fonctionne.",
  "Datum": "Date",
  "Datum unbekannt": "Date inconnue",
  "Der Name des Whiskys ist erforderlich.": "Le nom du whisky est requis.",
  "Destillationsjahr": "Année de distillation",
  "Destillerie": "Distillerie",
  "Destillerien": "Distilleries",
  "Diese Verkostung löschen": "Supprimer cette dégustation",
  "Diese Verkostung löschen?": "Supprimer cette dégustation ?",
  "Dieses Exemplar entfernen?": "Retirer cet exemplaire ?",
  "Differenz (Markt − Kauf)": "Delta (marché − achat)",
  "Durchschnittsalter (Jahre)": "Âge moyen (années)",
  "Edition": "Édition",
  "Eigene Flasche": "Bouteille perso",
  "Einträge": "Entrées",
  "Einträge,": "entrées,",
  "Einträgen angezeigt (": "entrées affichées (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Sous-scores (0–5, pas de 0,25)",
  "Enddatum unbekannt": "Date de fin inconnue",
  "Entfernen": "Retirer",
  "Entscheidung vom": "Décision du",
  "Ergebnisse der Erkennung": "Résultats de la reconnaissance",
  "Etikett": "Étiquette",
  "Etikett verwerfen?": "Rejeter l'image de l'étiquette ?",
  "Etikettenfoto (URL)": "Photo d'étiquette (URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "ID externe",
  "Externer Link": "Lien externe",
  "Fassnummer": "Numéro de fût",
  "Fasstyp": "Type de fût",
  "Fehler:": "Erreur :",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "champ(s) reconnu(s) et appliqué(s) automatiquement — vérifie puis enregistre.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "champ(s) appliqué(s) — vérifie puis enregistre.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Les champs sont reportés automatiquement dans le formulaire ci-dessous (sauf ceux déjà remplis à la main) — ajuste les cases, puis « Appliquer ». Rien n'est enregistré avant l'envoi du formulaire.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (Cask Finish)",
  "Flasche": "Bouteille",
  "Flaschen": "Bouteilles",
  "Flaschen)": "bouteilles)",
  "Flaschennummer": "Numéro de bouteille",
  "Foto (URL)": "Photo (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Photo depuis la galerie : l'accès direct à la caméra n'est possible que via une ",
  "Foto konnte nicht gelesen werden.": "Impossible de lire la photo.",
  "Foto leer oder unlesbar.": "Photo vide ou illisible.",
  "Füllstand": "Niveau restant",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Pour un whisky simplement dégusté (bar, chez des amis, tasting) — sans l'ajouter à la collection.",
  "Gaumen": "Bouche",
  "Gesamtkonfidenz:": "Confiance globale :",
  "Gesamtzahl produzierter Flaschen": "Nombre total de bouteilles produites",
  "Geschmack": "Goût",
  "Gesellschaft": "Compagnie",
  "Geöffnet": "Ouverte",
  "Glas": "Verre",
  "Hinzufügen": "Ajouter",
  "Hoch": "Haute",
  "Ja": "Oui",
  "Jahre": "ans",
  "KI-Dienst momentan nicht erreichbar.": "Service IA momentanément indisponible.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Accès caméra refusé — vérifie les autorisations de l'application Home Assistant ",
  "Kaufdatum": "Date d'achat",
  "Kaufort": "Lieu d'achat",
  "Kaufpreis": "Prix d'achat",
  "Kaufwert (Bestand)": "Valeur d'achat (stock)",
  "Kaufwert": "Valeur d'achat",
  "Voll": "Pleine",
  "Angebrochen": "Entamée",
  "Bestand": "Stock",
  "Gesamt": "Total",
  "mit Kaufpreis": "avec prix d'achat",
  "Kein Bild hinterlegt": "Aucune image enregistrée",
  "Kein Exemplar.": "Aucun exemplaire.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Aucune clé d'API IA configurée — renseigne-la dans les paramètres de l'intégration ou saisis les données à la main.",
  "Kein Modell mit diesem API-Key erreichbar.": "Aucun modèle accessible avec cette clé d'API.",
  "Keine Einträge entsprechen diesen Filtern.": "Aucune entrée ne correspond à ces filtres.",
  "Keine Verknüpfung": "Aucun lien",
  "Kommentar": "Commentaire",
  "Komplexität": "Complexité",
  "Kühlfiltration": "Filtrage à froid",
  "Laden": "Magasin",
  "Lagerort": "Lieu de stockage",
  "Land": "Pays",
  "Leer": "Terminée",
  "Leer seit": "Terminée depuis",
  "Lieblinge": "Favoris",
  "Lieblingsflasche": "Bouteille favorite",
  "Limitierte Edition": "Édition limitée",
  "Marke": "Marque",
  "Marktwert (Bestand)": "Valeur de marché (stock)",
  "Marktwert (Fachhandelspreis)": "Valeur de marché (prix du commerce)",
  "Marktwert-Datum": "Date de la valeur de marché",
  "Marktwert-Quelle": "Source de la valeur de marché",
  "Mittel": "Moyenne",
  "Nach Destillerie": "Par distillerie",
  "Nach Land": "Par pays",
  "Nach Region": "Par région",
  "Nach Typ": "Par type",
  "Name *": "Nom *",
  "Nase": "Nez",
  "Natürliche Farbe": "Couleur naturelle",
  "Nein": "Non",
  "Neueste zuerst": "Plus récentes d'abord",
  "Nicht angegeben": "Non renseigné",
  "Nicht einsortiert": "Non rangé",
  "Nie wieder": "Plus jamais",
  "Niedrig": "Basse",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Aucun whisky pour l'instant — clique sur ➕ Ajouter pour démarrer ta collection.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Pas encore de dégustations — ajoutez-en une via « 🥂 Dégustation ».",
  "Noch keine geleerten Flaschen oder Samples.": "Aucune bouteille ou sample vidée pour l'instant.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Aucun whisky bu pour l'instant — marque une bouteille comme terminée ou ajoute une dégustation hors collection.",
  "Nosing": "Nez",
  "Nur bei Preis X": "Seulement au prix X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Seuls les champs vides sont remplis ; le prix d'achat reste inchangé.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Uniquement des prix réguliers du commerce spécialisé comme valeur de marché (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — pas de prix promo ni de portails.",
  "Offizielle Bewertung (/5)": "Note officielle (/5)",
  "Offizielle/externe Noten": "Notes officielles/externes",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Notes officielles/externes (à l'aveugle — visibles après révélation)",
  "Ort der Verkostung": "Lieu de dégustation",
  "Persönliche Anmerkungen": "Remarques personnelles",
  "Persönliche Bewertung (/5)": "Note personnelle (/5)",
  "Phenole (ppm)": "Phénols (ppm)",
  "Platz": "Emplacement",
  "Preislimit (€)": "Plafond de prix (€)",
  "Recherche fehlgeschlagen:": "Recherche échouée :",
  "Recherche läuft…": "Recherche en cours…",
  "Regal": "Étagère",
  "Region": "Région",
  "Reifungsdauer (Jahre)": "Durée d'élevage (années)",
  "Reifungsübersicht": "Résumé de l'élevage",
  "Sample": "Sample",
  "Schließen": "Fermer",
  "Sonstiges": "Autre",
  "Speichern": "Enregistrer",
  "Standort der Destillerie": "Localisation de la distillerie",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Limite quotidienne du fournisseur d'IA dépassée — réessaie demain ou saisis les données à la main.",
  "Torfig": "Tourbé",
  "Torfigkeit": "Tourbe",
  "Typ": "Type",
  "Unabhängige Abfüllung": "Mise en bouteille indépendante",
  "Unabhängiger Abfüller": "Embouteilleur indépendant",
  "Unbekannt": "Inconnue",
  "Unbekannter Fehler.": "Erreur inconnue.",
  "Ungültiger Füllstand (0 bis 100).": "Niveau restant invalide (0 à 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "connexion sécurisée (https). Ce n'est pas un défaut de WhiskyDB — ",
  "Verknüpft mit": "Lié à",
  "Verknüpfung zur Sammlung": "Lien vers la collection",
  "Verkostet am": "Dégusté le",
  "Verkostung": "Dégustation",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Une dégustation comme événement à part — liée à une bouteille de la collection ou libre (sample, bar, bouteille d'autrui).",
  "Verkostungen": "dégustations",
  "Versiegelt": "Scellée",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Gère ta collection de whiskys : entrées détaillées, reconnaissance photo par IA, statistiques.",
  "Volumen (ml)": "Volume (ml)",
  "Wasser dazu": "Eau ajoutée",
  "Wert (aktueller Bestand)": "Valeur (stock actuel)",
  "Wert pro Dram": "Valeur par dram",
  "Wert-Metaebene": "Niveau méta de valeur",
  "Whisky bearbeiten": "Modifier le whisky",
  "Whisky hinzufügen": "Ajouter un whisky",
  "Whisky(s) getrunken": "whisky(s) bu(s)",
  "WhiskyDB — Sammlung": "WhiskyDB — Collection",
  "Whiskybase-ID (optional)": "ID Whiskybase (optionnel)",
  "Whiskybase-Link (optional)": "Lien Whiskybase (optionnel)",
  "Wie lange offen (Min.)": "Ouverte depuis (min)",
  "Wieder kaufen": "Racheter",
  "Wiederkauf": "Rachat",
  "Wishlist-Übersicht": "Aperçu de la liste d'envies",
  "Währung": "Devise",
  "Zeitüberschreitung — bitte erneut versuchen.": "Délai dépassé — veuillez réessayer.",
  "Zu kaufen": "À acheter",
  "Zur Sammlung hinzufügen": "Ajouter à la collection",
  "Zur Verkostung springen": "Aller à la dégustation",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia indisponible :",
  "aus der Sammlung,": "de la collection,",
  "außerhalb)": "hors collection)",
  "davon mit Marktwert": "dont avec valeur de marché",
  "endgültig löschen — inklusive aller Exemplare?": "supprimer définitivement — y compris tous les exemplaires ?",
  "falls abweichend von der Destillerie": "si différent de la distillerie",
  "geöffnet": "ouverte",
  "geöffnet am": "ouverte le",
  "keine Flasche": "aucune bouteille",
  "leer": "terminée",
  "leer seit": "terminée depuis",
  "nicht torfig": "non tourbé",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "prends la photo avec ton application caméra puis sélectionne-la dans la galerie, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "ou connecte-toi via https (URL externe / Nabu Casa) pour la prise de vue directe.",
  "torfig": "tourbé",
  "versiegelt": "scellée",
  "von": "sur",
  "z. B. 16 Year Old": "ex. 16 Year Old",
  "z. B. 16, leer bei NAS": "ex. 16, vide pour un NAS",
  "z. B. Bar Le Malt": "ex. Bar Le Malt",
  "z. B. Islay": "ex. Islay",
  "z. B. Lagavulin": "ex. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "ex. Lagavulin 16 Years Old",
  "z. B. Schottland": "ex. Écosse",
  "z. B. Talisker 18 Years Old": "ex. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "ex. buffet du salon",
  "z. B. leicht, mittel, stark": "ex. léger, moyen, prononcé",
  "z. B. whisky.de": "ex. whisky.de",
  "Öffnen": "Ouvrir",
  "Ø": "moy.",
  "Ø gesamt": "Ø global",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Modifier",
  "➕ Exemplar hinzufügen": "➕ Ajouter un exemplaire",
  "➕ Hinzufügen": "➕ Ajouter",
  "⭐ Notizen & Medien": "⭐ Notes & médias",
  "🌍 Herkunft": "🌍 Origine",
  "🏷️ Klassifikation": "🏷️ Classification",
  "👃 Eigene Notizen": "👃 Notes personnelles",
  "👃 Verkostung": "👃 Dégustation",
  "💰 Persönliche Sammlung": "💰 Collection personnelle",
  "📊 Sammlungs-Statistiken": "📊 Statistiques de la collection",
  "📊 Statistiken": "📊 Statistiques",
  "📥 Beim Anlegen": "📥 À la création",
  "📦 Abfüllung": "📦 Mise en bouteille",
  "📷 Aufnehmen": "📷 Capturer",
  "📷 Foto aufnehmen": "📷 Prendre une photo",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Rechercher valeur de marché et étiquette",
  "🔎 Foto wird analysiert…": "🔎 Analyse de la photo…",
  "🔎 Name, Destillerie, Region…": "🔎 Nom, distillerie, région…",
  "🔓 Offizielle Noten aufdecken": "🔓 Révéler les notes officielles",
  "🔗 Externe Referenzen": "🔗 Références externes",
  "🔬 Eigenschaften": "🔬 Caractéristiques",
  "🖼️ Galerie": "🖼️ Galerie",
  "🗑️ Löschen": "🗑️ Supprimer",
  "🚫 Etikett verwerfen": "🚫 Rejeter l'étiquette",
  "🛢️ Fassreifung": "🛢️ Élevage en fût",
  "🥂 Außerhalb der Sammlung": "🥂 Hors collection",
  "🥂 Getrunkene": "🥂 Whisky bu",
  "🥂 Verkostung": "🥂 Dégustation",
  "🥂 Verkostung bearbeiten": "🥂 Modifier la dégustation",
  "🥂 Verkostung hinzufügen": "🥂 Ajouter une dégustation",
  "🥂 Verkostungen": "🥂 Dégustations",
  "🥃 Identität": "🥃 Identité",
  "🥃 Sammlung": "🥃 Collection",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Collection"
},
"it": {
  "Nur für Administratoren.": "Solo amministratori.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Troppe richieste: attendi un momento e riprova.",
  "Bild zu groß (max. 8 MB).": "Immagine troppo grande (max 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Formato immagine non supportato (solo PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Scartare le modifiche?",
  "Verwerfen": "Scarta",  "% verbleibend": "% rimanente",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Impostazioni → App → Home Assistant → Permessi → Fotocamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Nessun campo utilizzabile.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Chiave API non valida o rifiutata dal fornitore.",
  "Abbrechen": "Annulla",
  "Abfülljahr": "Anno di imbottigliamento",
  "Abgang": "Finale",
  "Aktualisieren": "Aggiorna",
  "Aktueller geschätzter Wert": "Valore attuale stimato",
  "Alkoholgehalt (% vol)": "Gradazione alcolica (% vol)",
  "Alle Arten": "Tutti i tipi",
  "Alle Status": "Tutti gli stati",
  "Alle Typen": "Tutti i tipi",
  "Alle Verdicts": "Tutti i giudizi",
  "Allgemeine Notizen": "Note generali",
  "Als leer markieren": "Segna come terminata",
  "Alter (Jahre)": "Età (anni)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analizza l'etichetta con l'IA — controlla i risultati prima di salvare.",
  "Anfangsstatus": "Stato iniziale",
  "Anlass": "Occasione",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Risposta troncata — riprova con una foto più nitida.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Risposta dell'IA illeggibile — riprova.",
  "Anzahl": "Quantità",
  "Art": "Tipo",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Nessuna informazione utile riconosciuta nella foto — completala a mano.",
  "Aufmachung": "Presentazione",
  "Ausgewählte Felder übernehmen": "Applica campi selezionati",
  "Bar": "Bar",
  "Barcode": "Codice a barre",
  "Basis: Kaufpreis": "Base: prezzo d'acquisto",
  "Basis: Marktwert": "Base: valore di mercato",
  "Batch": "Batch",
  "Bei Freunden": "Da amici",
  "Bereits gepflegt — nichts zu ergänzen.": "Già mantenuto — niente da aggiungere.",
  "Beste zuerst": "Migliori prima",
  "Bewertung": "Valutazione",
  "Bewertung (/5)": "Valutazione (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Nel frattempo, il percorso via galleria continua a funzionare.",
  "Datum": "Data",
  "Datum unbekannt": "Data sconosciuta",
  "Der Name des Whiskys ist erforderlich.": "Il nome del whisky è obbligatorio.",
  "Destillationsjahr": "Anno di distillazione",
  "Destillerie": "Distilleria",
  "Destillerien": "Distillerie",
  "Diese Verkostung löschen": "Elimina questa degustazione",
  "Diese Verkostung löschen?": "Eliminare questa degustazione?",
  "Dieses Exemplar entfernen?": "Rimuovere questa bottiglia?",
  "Differenz (Markt − Kauf)": "Delta (mercato − acquisto)",
  "Durchschnittsalter (Jahre)": "Età media (anni)",
  "Edition": "Edizione",
  "Eigene Flasche": "Bottiglia propria",
  "Einträge": "Voci",
  "Einträge,": "voci,",
  "Einträgen angezeigt (": "voci mostrate (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Sotto-punteggi (0–5, passi da 0,25)",
  "Enddatum unbekannt": "Data di fine sconosciuta",
  "Entfernen": "Rimuovi",
  "Entscheidung vom": "Decisione del",
  "Ergebnisse der Erkennung": "Risultati del riconoscimento",
  "Etikett": "Etichetta",
  "Etikett verwerfen?": "Scartare l'immagine dell'etichetta?",
  "Etikettenfoto (URL)": "Foto etichetta (URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "ID esterno",
  "Externer Link": "Link esterno",
  "Fassnummer": "Numero della botte",
  "Fasstyp": "Tipo di botte",
  "Fehler:": "Errore:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "campo/i riconosciuto/i e applicato/i automaticamente — controlla e salva.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "campo/i applicato/i — controlla e salva.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "I campi vengono riportati automaticamente nel modulo qui sotto (tranne quelli già compilati a mano) — regola le spunte, poi premi «Applica». Nulla viene salvato prima di inviare il modulo.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (Cask Finish)",
  "Flasche": "Bottiglia",
  "Flaschen": "Bottiglie",
  "Flaschen)": "bottiglie)",
  "Flaschennummer": "Numero di bottiglia",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto dalla galleria: l'accesso diretto alla fotocamera funziona solo con ",
  "Foto konnte nicht gelesen werden.": "Impossibile leggere la foto.",
  "Foto leer oder unlesbar.": "Foto vuota o illeggibile.",
  "Füllstand": "Livello rimanente",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Per un whisky solo degustato (bar, da amici, tasting) — senza aggiungerlo alla collezione.",
  "Gaumen": "Palato",
  "Gesamtkonfidenz:": "Confidenza globale:",
  "Gesamtzahl produzierter Flaschen": "Bottiglie totali prodotte",
  "Geschmack": "Gusto",
  "Gesellschaft": "Compagnia",
  "Geöffnet": "Aperta",
  "Glas": "Bicchiere",
  "Hinzufügen": "Aggiungi",
  "Hoch": "Alta",
  "Ja": "Sì",
  "Jahre": "anni",
  "KI-Dienst momentan nicht erreichbar.": "Servizio IA momentaneamente non raggiungibile.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Accesso alla fotocamera negato — controlla i permessi dell'app Home Assistant ",
  "Kaufdatum": "Data di acquisto",
  "Kaufort": "Luogo di acquisto",
  "Kaufpreis": "Prezzo di acquisto",
  "Kaufwert (Bestand)": "Valore d'acquisto (scorte)",
  "Kaufwert": "Valore d'acquisto",
  "Voll": "Piena",
  "Angebrochen": "Aperta",
  "Bestand": "Scorte",
  "Gesamt": "Totale",
  "mit Kaufpreis": "con prezzo d'acquisto",
  "Kein Bild hinterlegt": "Nessuna immagine salvata",
  "Kein Exemplar.": "Nessuna bottiglia.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Nessuna chiave API IA configurata — inseriscila nelle impostazioni dell'integrazione oppure compila i dati a mano.",
  "Kein Modell mit diesem API-Key erreichbar.": "Nessun modello raggiungibile con questa chiave API.",
  "Keine Einträge entsprechen diesen Filtern.": "Nessuna voce corrisponde a questi filtri.",
  "Keine Verknüpfung": "Nessun collegamento",
  "Kommentar": "Commento",
  "Komplexität": "Complessità",
  "Kühlfiltration": "Filtrazione a freddo",
  "Laden": "Negozio",
  "Lagerort": "Luogo di conservazione",
  "Land": "Paese",
  "Leer": "Terminata",
  "Leer seit": "Terminata dal",
  "Lieblinge": "Preferiti",
  "Lieblingsflasche": "Bottiglia preferita",
  "Limitierte Edition": "Edizione limitata",
  "Marke": "Marca",
  "Marktwert (Bestand)": "Valore di mercato (scorte)",
  "Marktwert (Fachhandelspreis)": "Valore di mercato (prezzo del negozio)",
  "Marktwert-Datum": "Data del valore di mercato",
  "Marktwert-Quelle": "Fonte del valore di mercato",
  "Mittel": "Media",
  "Nach Destillerie": "Per distilleria",
  "Nach Land": "Per paese",
  "Nach Region": "Per regione",
  "Nach Typ": "Per tipo",
  "Name *": "Nome *",
  "Nase": "Naso",
  "Natürliche Farbe": "Colore naturale",
  "Nein": "No",
  "Neueste zuerst": "Più recenti prima",
  "Nicht angegeben": "Non specificato",
  "Nicht einsortiert": "Non riposta",
  "Nie wieder": "Mai più",
  "Niedrig": "Bassa",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Ancora nessun whisky — premi ➕ Aggiungi per iniziare la tua collezione.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Nessuna degustazione — aggiungine una con \"🥂 Degustazione\".",
  "Noch keine geleerten Flaschen oder Samples.": "Nessuna bottiglia o sample vuota.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Ancora nessun whisky terminato — segna una bottiglia come terminata oppure aggiungi una degustazione fuori dalla collezione.",
  "Nosing": "Naso",
  "Nur bei Preis X": "Solo al prezzo X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Vengono riempiti solo i campi vuoti; il prezzo d'acquisto resta intatto.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Solo prezzi regolari del commercio specializzato come valore di mercato (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — niente prezzi promo o minimi dei portali.",
  "Offizielle Bewertung (/5)": "Valutazione ufficiale (/5)",
  "Offizielle/externe Noten": "Note ufficiali/esterne",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Note ufficiali/esterne (alla cieca — visibili solo dopo la rivelazione)",
  "Ort der Verkostung": "Luogo della degustazione",
  "Persönliche Anmerkungen": "Note personali",
  "Persönliche Bewertung (/5)": "Valutazione personale (/5)",
  "Phenole (ppm)": "Fenoli (ppm)",
  "Platz": "Postazione",
  "Preislimit (€)": "Limite di prezzo (€)",
  "Recherche fehlgeschlagen:": "Ricerca fallita:",
  "Recherche läuft…": "Ricerca in corso…",
  "Regal": "Mensola",
  "Region": "Regione",
  "Reifungsdauer (Jahre)": "Durata di invecchiamento (anni)",
  "Reifungsübersicht": "Riepilogo invecchiamento",
  "Sample": "Sample",
  "Schließen": "Chiudi",
  "Sonstiges": "Altro",
  "Speichern": "Salva",
  "Standort der Destillerie": "Località della distilleria",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Limite giornaliero del fornitore IA superato — riprova domani oppure compila i dati a mano.",
  "Torfig": "Torbato",
  "Torfigkeit": "Torbatura",
  "Typ": "Tipo",
  "Unabhängige Abfüllung": "Imbottigliamento indipendente",
  "Unabhängiger Abfüller": "Imbottigliatore indipendente",
  "Unbekannt": "Sconosciuta",
  "Unbekannter Fehler.": "Errore sconosciuto.",
  "Ungültiger Füllstand (0 bis 100).": "Livello non valido (da 0 a 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "connessioni sicure (https). Non è un difetto di WhiskyDB — ",
  "Verknüpft mit": "Collegato a",
  "Verknüpfung zur Sammlung": "Collegamento alla collezione",
  "Verkostet am": "Degustato il",
  "Verkostung": "Degustazione",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Una degustazione come evento a sé — collegata a una bottiglia della collezione o libera (sample, bar, bottiglia altrui).",
  "Verkostungen": "degustazioni",
  "Versiegelt": "Sigillata",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Gestisci la tua collezione di whisky: voci dettagliate, riconoscimento foto via IA, statistiche.",
  "Volumen (ml)": "Volume (ml)",
  "Wasser dazu": "Acqua aggiunta",
  "Wert (aktueller Bestand)": "Valore (scorta attuale)",
  "Wert pro Dram": "Valore per dram",
  "Wert-Metaebene": "Livello meta del valore",
  "Whisky bearbeiten": "Modifica whisky",
  "Whisky hinzufügen": "Aggiungi whisky",
  "Whisky(s) getrunken": "whisky bevuto/i",
  "WhiskyDB — Sammlung": "WhiskyDB — Collezione",
  "Whiskybase-ID (optional)": "ID Whiskybase (opzionale)",
  "Whiskybase-Link (optional)": "Link Whiskybase (opzionale)",
  "Wie lange offen (Min.)": "Aperta da (min)",
  "Wieder kaufen": "Riacquista",
  "Wiederkauf": "Riacquisto",
  "Wishlist-Übersicht": "Panoramica della wishlist",
  "Währung": "Valuta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Timeout — riprova.",
  "Zu kaufen": "Da comprare",
  "Zur Sammlung hinzufügen": "Aggiungi alla collezione",
  "Zur Verkostung springen": "Vai alla degustazione",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia non disponibile:",
  "aus der Sammlung,": "dalla collezione,",
  "außerhalb)": "fuori)",
  "davon mit Marktwert": "di cui con valore di mercato",
  "endgültig löschen — inklusive aller Exemplare?": "eliminare definitivamente — incluse tutte le bottiglie?",
  "falls abweichend von der Destillerie": "se diverso dalla distilleria",
  "geöffnet": "aperta",
  "geöffnet am": "aperta il",
  "keine Flasche": "nessuna bottiglia",
  "leer": "terminata",
  "leer seit": "terminata dal",
  "nicht torfig": "non torbato",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "scatta la foto con l'app fotocamera e poi selezionala nella galleria, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "oppure collegati via https (URL esterno / Nabu Casa) per lo scatto diretto.",
  "torfig": "torbato",
  "versiegelt": "sigillata",
  "von": "su",
  "z. B. 16 Year Old": "es. 16 Year Old",
  "z. B. 16, leer bei NAS": "es. 16, vuoto per NAS",
  "z. B. Bar Le Malt": "es. Bar Le Malt",
  "z. B. Islay": "es. Islay",
  "z. B. Lagavulin": "es. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "es. Lagavulin 16 Years Old",
  "z. B. Schottland": "es. Scozia",
  "z. B. Talisker 18 Years Old": "es. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "es. mobile del salotto",
  "z. B. leicht, mittel, stark": "es. leggero, medio, intenso",
  "z. B. whisky.de": "es. whisky.de",
  "Öffnen": "Apri",
  "Ø": "media",
  "Ø gesamt": "Ø complessivo",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Modifica",
  "➕ Exemplar hinzufügen": "➕ Aggiungi bottiglia",
  "➕ Hinzufügen": "➕ Aggiungi",
  "⭐ Notizen & Medien": "⭐ Note e media",
  "🌍 Herkunft": "🌍 Origine",
  "🏷️ Klassifikation": "🏷️ Classificazione",
  "👃 Eigene Notizen": "👃 Note personali",
  "👃 Verkostung": "👃 Degustazione",
  "💰 Persönliche Sammlung": "💰 Collezione personale",
  "📊 Sammlungs-Statistiken": "📊 Statistiche della collezione",
  "📊 Statistiken": "📊 Statistiche",
  "📥 Beim Anlegen": "📥 Alla creazione",
  "📦 Abfüllung": "📦 Imbottigliamento",
  "📷 Aufnehmen": "📷 Scatta",
  "📷 Foto aufnehmen": "📷 Scatta foto",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Cerca valore di mercato ed etichetta",
  "🔎 Foto wird analysiert…": "🔎 Analisi della foto…",
  "🔎 Name, Destillerie, Region…": "🔎 Nome, distilleria, regione…",
  "🔓 Offizielle Noten aufdecken": "🔓 Rivela note ufficiali",
  "🔗 Externe Referenzen": "🔗 Riferimenti esterni",
  "🔬 Eigenschaften": "🔬 Caratteristiche",
  "🖼️ Galerie": "🖼️ Galleria",
  "🗑️ Löschen": "🗑️ Elimina",
  "🚫 Etikett verwerfen": "🚫 Scarta etichetta",
  "🛢️ Fassreifung": "🛢️ Invecchiamento in botte",
  "🥂 Außerhalb der Sammlung": "🥂 Fuori dalla collezione",
  "🥂 Getrunkene": "🥂 Whisky bevuti",
  "🥂 Verkostung": "🥂 Degustazione",
  "🥂 Verkostung bearbeiten": "🥂 Modifica degustazione",
  "🥂 Verkostung hinzufügen": "🥂 Aggiungi degustazione",
  "🥂 Verkostungen": "🥂 Degustazioni",
  "🥃 Identität": "🥃 Identità",
  "🥃 Sammlung": "🥃 Collezione",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Collezione"
},
"ja": {
  "Nur für Administratoren.": "管理者のみ。",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "リクエストが多すぎます。しばらくしてからもう一度お試しください。",
  "Bild zu groß (max. 8 MB).": "画像が大きすぎます（最大8MB）。",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "サポートされていない画像形式です（PNG、JPEG、WebPのみ）。",
  "Änderungen verwerfen?": "変更を破棄しますか？",
  "Verwerfen": "破棄",  "% verbleibend": "% 残量",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(設定 → アプリ → Home Assistant → 権限 → カメラ)。 ",
  "<em>Keine verwertbaren Felder.</em>": "<em>利用可能なフィールドがありません。</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "APIキーが無効か、プロバイダーに拒否されました。",
  "Abbrechen": "キャンセル",
  "Abfülljahr": "ボトリング年",
  "Abgang": "フィニッシュ",
  "Aktualisieren": "更新",
  "Aktueller geschätzter Wert": "現在の推定価値",
  "Alkoholgehalt (% vol)": "アルコール度数 (% vol)",
  "Alle Arten": "すべての種類",
  "Alle Status": "すべてのステータス",
  "Alle Typen": "すべてのタイプ",
  "Alle Verdicts": "すべてのverdict",
  "Allgemeine Notizen": "一般メモ",
  "Als leer markieren": "空きボトルにする",
  "Alter (Jahre)": "熟成年数 (年)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "AIでラベルを解析します — 保存前に結果をご確認ください。",
  "Anfangsstatus": "初期ステータス",
  "Anlass": "機会",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "応答が途切れました — より鮮明な写真でもう一度お試しください。",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AIの応答を読み取れません — もう一度お試しください。",
  "Anzahl": "本数",
  "Art": "種類",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "写真から利用可能な情報を認識できませんでした — 手動で入力してください。",
  "Aufmachung": "外観",
  "Ausgewählte Felder übernehmen": "選択したフィールドを適用",
  "Bar": "バー",
  "Barcode": "バーコード",
  "Basis: Kaufpreis": "基礎: 購入価格",
  "Basis: Marktwert": "基礎: 市場価値",
  "Batch": "バッチ",
  "Bei Freunden": "友人宅",
  "Bereits gepflegt — nichts zu ergänzen.": "すでに管理済み — 追加するものはありません。",
  "Beste zuerst": "評価の高い順",
  "Bewertung": "評価",
  "Bewertung (/5)": "評価 (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "それまでの間はギャラリーからの選択が利用できます。",
  "Datum": "日付",
  "Datum unbekannt": "日付不明",
  "Der Name des Whiskys ist erforderlich.": "ウイスキー名は必須です。",
  "Destillationsjahr": "蒸留年",
  "Destillerie": "蒸留所",
  "Destillerien": "蒸留所数",
  "Diese Verkostung löschen": "このテイスティングを削除",
  "Diese Verkostung löschen?": "このテイスティングを削除しますか？",
  "Dieses Exemplar entfernen?": "このボトルを取り除きますか？",
  "Differenz (Markt − Kauf)": "差分（市場 − 購入）",
  "Durchschnittsalter (Jahre)": "平均熟成年数 (年)",
  "Edition": "エディション",
  "Eigene Flasche": "自分のボトル",
  "Einträge": "登録数",
  "Einträge,": "件、",
  "Einträgen angezeigt (": "件を表示 (",
  "Einzelscores (0–5, 0,25er-Schritte)": "サブスコア (0–5、0.25刻み)",
  "Enddatum unbekannt": "終了日不明",
  "Entfernen": "取り除く",
  "Entscheidung vom": "決定日",
  "Ergebnisse der Erkennung": "認識結果",
  "Etikett": "ラベル",
  "Etikett verwerfen?": "ラベル画像を破棄しますか？",
  "Etikettenfoto (URL)": "ラベル写真 (URL)",
  "Expression / Cuvée": "エクスプレッション / キュヴェ",
  "Externe ID": "外部ID",
  "Externer Link": "外部リンク",
  "Fassnummer": "樽番号",
  "Fasstyp": "樽のタイプ",
  "Fehler:": "エラー:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "件のフィールドを認識して自動適用しました — 確認して保存してください。",
  "Feld(er) übernommen — bitte prüfen und speichern.": "件のフィールドを適用しました — 確認して保存してください。",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "フィールドは下のフォームに自動反映されます（手動入力済みの項目を除く）— チェックを調整して「適用」を押してください。フォームを送信するまで保存されません。",
  "Festival": "フェスティバル",
  "Finish (Cask Finish)": "フィニッシュ (カスクフィニッシュ)",
  "Flasche": "ボトル",
  "Flaschen": "ボトル",
  "Flaschen)": "本)",
  "Flaschennummer": "ボトル番号",
  "Foto (URL)": "写真 (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "ギャラリーから写真を選択：カメラへの直接アクセスは安全な ",
  "Foto konnte nicht gelesen werden.": "写真を読み込めませんでした。",
  "Foto leer oder unlesbar.": "写真が空か読み取れません。",
  "Füllstand": "残量",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "テイスティングのみのウイスキー（バー、友人宅、テイスティング会）用 — コレクションに追加せずに記録します。",
  "Gaumen": "口当たり",
  "Gesamtkonfidenz:": "総合信頼度:",
  "Gesamtzahl produzierter Flaschen": "生産本数",
  "Geschmack": "味わい",
  "Gesellschaft": "同席者",
  "Geöffnet": "開封",
  "Glas": "グラス",
  "Hinzufügen": "追加",
  "Hoch": "高",
  "Ja": "はい",
  "Jahre": "年",
  "KI-Dienst momentan nicht erreichbar.": "AIサービスに現在接続できません。",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "カメラアクセスが拒否されました — Home Assistantアプリの権限を確認してください ",
  "Kaufdatum": "購入日",
  "Kaufort": "購入場所",
  "Kaufpreis": "購入価格",
  "Kaufwert (Bestand)": "購入価額（在庫）",
  "Kaufwert": "購入価額",
  "Voll": "満杯",
  "Angebrochen": "開封済み",
  "Bestand": "在庫",
  "Gesamt": "合計",
  "mit Kaufpreis": "購入価格あり",
  "Kein Bild hinterlegt": "画像がありません",
  "Kein Exemplar.": "ボトルなし。",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "AIのAPIキーが未設定です — 統合の設定で登録するか、手動で入力してください。",
  "Kein Modell mit diesem API-Key erreichbar.": "このAPIキーでアクセスできるモデルがありません。",
  "Keine Einträge entsprechen diesen Filtern.": "このフィルターに一致する登録はありません。",
  "Keine Verknüpfung": "リンクなし",
  "Kommentar": "コメント",
  "Komplexität": "複雑さ",
  "Kühlfiltration": "チルフィルター",
  "Laden": "店頭",
  "Lagerort": "保管場所",
  "Land": "国",
  "Leer": "空き",
  "Leer seit": "飲み切った日",
  "Lieblinge": "お気に入り",
  "Lieblingsflasche": "お気に入りのボトル",
  "Limitierte Edition": "限定エディション",
  "Marke": "ブランド",
  "Marktwert (Bestand)": "市場価値（在庫）",
  "Marktwert (Fachhandelspreis)": "市場価値（小売価格）",
  "Marktwert-Datum": "市場価値の日付",
  "Marktwert-Quelle": "市場価値の出典",
  "Mittel": "中",
  "Nach Destillerie": "蒸留所別",
  "Nach Land": "国別",
  "Nach Region": "地方別",
  "Nach Typ": "タイプ別",
  "Name *": "名前 *",
  "Nase": "香り",
  "Natürliche Farbe": "天然着色なし",
  "Nein": "いいえ",
  "Neueste zuerst": "新しい順",
  "Nicht angegeben": "未入力",
  "Nicht einsortiert": "未配置",
  "Nie wieder": "二度と買わない",
  "Niedrig": "低",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "まだウイスキーがありません — ➕ 追加を押してコレクションを始めましょう。",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "まだテイスティングがありません — 「🥂 テイスティング」から追加してください。",
  "Noch keine geleerten Flaschen oder Samples.": "空になったボトル/サンプルはまだありません。",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "まだ飲んだウイスキーがありません — ボトルを空きにするか、コレクション外のテイスティングを追加してください。",
  "Nosing": "ノーズ",
  "Nur bei Preis X": "価格Xの場合のみ",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "空のフィールドのみ 채워집니다。購入価格は変更されません。",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "市場価値には正規の専門店価格のみ（whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL）— セールやポータル最安値は不可。",
  "Offizielle Bewertung (/5)": "公式評価 (/5)",
  "Offizielle/externe Noten": "公式/外部ノート",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "公式/外部ノート（ブラインド — 開示後のみ表示）",
  "Ort der Verkostung": "テイスティング場所",
  "Persönliche Anmerkungen": "個人メモ",
  "Persönliche Bewertung (/5)": "個人評価 (/5)",
  "Phenole (ppm)": "フェノール値 (ppm)",
  "Platz": "位置",
  "Preislimit (€)": "上限価格 (€)",
  "Recherche fehlgeschlagen:": "検索に失敗しました:",
  "Recherche läuft…": "検索中…",
  "Regal": "棚",
  "Region": "地方",
  "Reifungsdauer (Jahre)": "熟成期間 (年)",
  "Reifungsübersicht": "熟成の概要",
  "Sample": "サンプル",
  "Schließen": "閉じる",
  "Sonstiges": "その他",
  "Speichern": "保存",
  "Standort der Destillerie": "蒸留所の場所",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AIプロバイダーの1日の上限に達しました — 明日もう一度お試しいただくか、手動で入力してください。",
  "Torfig": "ピーティ",
  "Torfigkeit": "ピート感",
  "Typ": "タイプ",
  "Unabhängige Abfüllung": "インディペンデントボトリング",
  "Unabhängiger Abfüller": "インディペンデント・ボトラー",
  "Unbekannt": "不明",
  "Unbekannter Fehler.": "不明なエラー。",
  "Ungültiger Füllstand (0 bis 100).": "残量が無効です（0〜100）。",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "接続（https）でのみ可能です。これはWhiskyDBの不具合ではありません — ",
  "Verknüpft mit": "リンク先",
  "Verknüpfung zur Sammlung": "コレクションへのリンク",
  "Verkostet am": "テイスティング日",
  "Verkostung": "テイスティング",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "テイスティングは独立した記録 — コレクションのボトルに紐づけるか、自由に（サンプル、バー、他人のボトル）。",
  "Verkostungen": "テイスティング",
  "Versiegelt": "未開封",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "ウイスキーコレクションを管理：詳細な記録、AIによる写真認識、統計。",
  "Volumen (ml)": "容量 (ml)",
  "Wasser dazu": "加水",
  "Wert (aktueller Bestand)": "価値（現在の在庫）",
  "Wert pro Dram": "1ドラムあたりの価値",
  "Wert-Metaebene": "価値メタレベル",
  "Whisky bearbeiten": "ウイスキーを編集",
  "Whisky hinzufügen": "ウイスキーを追加",
  "Whisky(s) getrunken": "本のウイスキーを飲みました",
  "WhiskyDB — Sammlung": "WhiskyDB — コレクション",
  "Whiskybase-ID (optional)": "Whiskybase ID（任意）",
  "Whiskybase-Link (optional)": "Whiskybaseリンク（任意）",
  "Wie lange offen (Min.)": "開封後の時間(分)",
  "Wieder kaufen": "また買う",
  "Wiederkauf": "再購入",
  "Wishlist-Übersicht": "ウィッシュリスト概要",
  "Währung": "通貨",
  "Zeitüberschreitung — bitte erneut versuchen.": "タイムアウト — もう一度お試しください。",
  "Zu kaufen": "購入予定",
  "Zur Sammlung hinzufügen": "コレクションに追加",
  "Zur Verkostung springen": "テイスティングへ移動",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMediaを利用できません:",
  "aus der Sammlung,": "コレクションから、",
  "außerhalb)": "コレクション外)",
  "davon mit Marktwert": "うち市場価値あり",
  "endgültig löschen — inklusive aller Exemplare?": "を完全に削除しますか — すべてのボトルも含めて？",
  "falls abweichend von der Destillerie": "蒸留所と異なる場合",
  "geöffnet": "開封",
  "geöffnet am": "開封日",
  "keine Flasche": "ボトルなし",
  "leer": "空き",
  "leer seit": "飲み切った日",
  "nicht torfig": "ピーティではない",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "カメラアプリで撮影し、ギャラリーから選択してください。 ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "または https（外部URL / Nabu Casa）経由で接続して直接撮影してください。",
  "torfig": "ピーティ",
  "versiegelt": "未開封",
  "von": "/",
  "z. B. 16 Year Old": "例：16 Year Old",
  "z. B. 16, leer bei NAS": "例：16、NASの場合は空欄",
  "z. B. Bar Le Malt": "例：Bar Le Malt",
  "z. B. Islay": "例：アイラ",
  "z. B. Lagavulin": "例：ラガヴーリン",
  "z. B. Lagavulin 16 Years Old": "例：ラガヴーリン16年",
  "z. B. Schottland": "例：スコットランド",
  "z. B. Talisker 18 Years Old": "例：タリスカー18年",
  "z. B. Wohnzimmerschrank": "例：リビングのキャビネット",
  "z. B. leicht, mittel, stark": "例：軽い、中程度、強い",
  "z. B. whisky.de": "例: whisky.de",
  "Öffnen": "開封する",
  "Ø": "平均",
  "Ø gesamt": "総合 Ø",
  "€/Dram": "€/ドラム",
  "✏️ Bearbeiten": "✏️ 編集",
  "➕ Exemplar hinzufügen": "➕ ボトルを追加",
  "➕ Hinzufügen": "➕ 追加",
  "⭐ Notizen & Medien": "⭐ メモとメディア",
  "🌍 Herkunft": "🌍 産地",
  "🏷️ Klassifikation": "🏷️ 分類",
  "👃 Eigene Notizen": "👃 自分のメモ",
  "👃 Verkostung": "👃 テイスティング",
  "💰 Persönliche Sammlung": "💰 個人コレクション",
  "📊 Sammlungs-Statistiken": "📊 コレクション統計",
  "📊 Statistiken": "📊 統計",
  "📥 Beim Anlegen": "📥 登録時",
  "📦 Abfüllung": "📦 ボトリング",
  "📷 Aufnehmen": "📷 撮影",
  "📷 Foto aufnehmen": "📷 写真を撮る",
  "🔍 Marktwert & Etikett recherchieren": "🔍 市場価値とラベルを検索",
  "🔎 Foto wird analysiert…": "🔎 写真を解析中…",
  "🔎 Name, Destillerie, Region…": "🔎 名前、蒸留所、地方…",
  "🔓 Offizielle Noten aufdecken": "🔓 公式ノートを開示",
  "🔗 Externe Referenzen": "🔗 外部参照",
  "🔬 Eigenschaften": "🔬 特徴",
  "🖼️ Galerie": "🖼️ ギャラリー",
  "🗑️ Löschen": "🗑️ 削除",
  "🚫 Etikett verwerfen": "🚫 ラベルを破棄",
  "🛢️ Fassreifung": "🛢️ 樽熟成",
  "🥂 Außerhalb der Sammlung": "🥂 コレクション外",
  "🥂 Getrunkene": "🥂 飲んだウイスキー",
  "🥂 Verkostung": "🥂 テイスティング",
  "🥂 Verkostung bearbeiten": "🥂 テイスティングを編集",
  "🥂 Verkostung hinzufügen": "🥂 テイスティングを追加",
  "🥂 Verkostungen": "🥂 テイスティング",
  "🥃 Identität": "🥃 基本",
  "🥃 Sammlung": "🥃 コレクション",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — コレクション"
},
"ko": {
  "Nur für Administratoren.": "관리자만 사용할 수 있습니다.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  "Bild zu groß (max. 8 MB).": "이미지가 너무 큽니다(최대 8MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "지원되지 않는 이미지 형식입니다(PNG, JPEG, WebP만 가능).",
  "Änderungen verwerfen?": "변경 사항을 버리시겠습니까?",
  "Verwerfen": "버리기",  "% verbleibend": "% 남음",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(설정 → 앱 → Home Assistant → 권한 → 카메라). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>사용 가능한 항목이 없습니다.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API 키가 잘못되었거나 제공자가 거부했습니다.",
  "Abbrechen": "취소",
  "Abfülljahr": "보틀링 연도",
  "Abgang": "피니시",
  "Aktualisieren": "업데이트",
  "Aktueller geschätzter Wert": "현재 추정 가치",
  "Alkoholgehalt (% vol)": "알코올 도수 (% vol)",
  "Alle Arten": "모든 종류",
  "Alle Status": "모든 상태",
  "Alle Typen": "모든 타입",
  "Alle Verdicts": "모든 판정",
  "Allgemeine Notizen": "일반 노트",
  "Als leer markieren": "빈 병으로 표시",
  "Alter (Jahre)": "숙성 연수 (년)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "AI로 라벨을 분석합니다 — 저장하기 전에 결과를 확인하세요.",
  "Anfangsstatus": "초기 상태",
  "Anlass": "계기",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "응답이 잘렸습니다 — 더 선명한 사진으로 다시 시도해 주세요.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI 응답을 읽을 수 없습니다 — 다시 시도해 주세요.",
  "Anzahl": "수량",
  "Art": "종류",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "사진에서 사용 가능한 정보를 인식하지 못했습니다 — 직접 입력해 주세요.",
  "Aufmachung": "외관",
  "Ausgewählte Felder übernehmen": "선택한 항목 적용",
  "Bar": "바",
  "Barcode": "바코드",
  "Basis: Kaufpreis": "기준: 구매가",
  "Basis: Marktwert": "기준: 시장 가치",
  "Batch": "배치",
  "Bei Freunden": "친구 집",
  "Bereits gepflegt — nichts zu ergänzen.": "이미 관리됨 — 추가할 내용 없음.",
  "Beste zuerst": "평점 높은순",
  "Bewertung": "평점",
  "Bewertung (/5)": "평점 (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "그동안은 갤러리 경로를 이용할 수 있습니다.",
  "Datum": "날짜",
  "Datum unbekannt": "날짜 미상",
  "Der Name des Whiskys ist erforderlich.": "위스키 이름은 필수입니다.",
  "Destillationsjahr": "증류 연도",
  "Destillerie": "증류소",
  "Destillerien": "증류소 수",
  "Diese Verkostung löschen": "이 테이스팅 삭제",
  "Diese Verkostung löschen?": "이 테이스팅을 삭제할까요?",
  "Dieses Exemplar entfernen?": "이 병을 제거할까요?",
  "Differenz (Markt − Kauf)": "차이(시장 − 구매)",
  "Durchschnittsalter (Jahre)": "평균 숙성 연수 (년)",
  "Edition": "에디션",
  "Eigene Flasche": "내 병",
  "Einträge": "항목",
  "Einträge,": "개 항목,",
  "Einträgen angezeigt (": "개 항목 표시 (",
  "Einzelscores (0–5, 0,25er-Schritte)": "하위 점수 (0–5, 0.25 단위)",
  "Enddatum unbekannt": "종료일 미상",
  "Entfernen": "제거",
  "Entscheidung vom": "결정일",
  "Ergebnisse der Erkennung": "인식 결과",
  "Etikett": "라벨",
  "Etikett verwerfen?": "라벨 이미지를 버릴까요?",
  "Etikettenfoto (URL)": "라벨 사진 (URL)",
  "Expression / Cuvée": "익스프레션 / 큐베",
  "Externe ID": "외부 ID",
  "Externer Link": "외부 링크",
  "Fassnummer": "오크통 번호",
  "Fasstyp": "오크통 타입",
  "Fehler:": "오류:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "개 항목을 인식하여 자동 적용했습니다 — 확인 후 저장하세요.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "개 항목을 적용했습니다 — 확인 후 저장하세요.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "항목이 아래 양식에 자동으로 반영됩니다(이미 직접 입력한 항목 제외) — 체크를 조정한 뒤 «적용»을 누르세요. 양식을 제출하기 전까지 저장되지 않습니다.",
  "Festival": "페스티벌",
  "Finish (Cask Finish)": "피니시 (캐스크 피니시)",
  "Flasche": "병",
  "Flaschen": "병",
  "Flaschen)": "병)",
  "Flaschennummer": "병 번호",
  "Foto (URL)": "사진 (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "갤러리에서 사진 선택: 카메라 직접 접근은 보안 연결 ",
  "Foto konnte nicht gelesen werden.": "사진을 읽을 수 없습니다.",
  "Foto leer oder unlesbar.": "사진이 비어 있거나 읽을 수 없습니다.",
  "Füllstand": "잔량",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "테이스팅만 한 위스키용(바, 친구 집, 시음회) — 컬렉션에 추가하지 않습니다.",
  "Gaumen": "팔레트",
  "Gesamtkonfidenz:": "전체 신뢰도:",
  "Gesamtzahl produzierter Flaschen": "총 생산 병수",
  "Geschmack": "맛",
  "Gesellschaft": "동행",
  "Geöffnet": "개봉",
  "Glas": "잔",
  "Hinzufügen": "추가",
  "Hoch": "높음",
  "Ja": "예",
  "Jahre": "년",
  "KI-Dienst momentan nicht erreichbar.": "AI 서비스에 현재 접속할 수 없습니다.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "카메라 접근이 거부되었습니다 — Home Assistant 앱 권한을 확인하세요 ",
  "Kaufdatum": "구매일",
  "Kaufort": "구매 장소",
  "Kaufpreis": "구매 가격",
  "Kaufwert (Bestand)": "구매 가치(재고)",
  "Kaufwert": "구매 가치",
  "Voll": "가득 참",
  "Angebrochen": "개봉함",
  "Bestand": "재고",
  "Gesamt": "합계",
  "mit Kaufpreis": "구매가 있음",
  "Kein Bild hinterlegt": "저장된 이미지 없음",
  "Kein Exemplar.": "병이 없습니다.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "AI API 키가 설정되지 않았습니다 — 통합 설정에서 입력하거나 직접 입력해 주세요.",
  "Kein Modell mit diesem API-Key erreichbar.": "이 API 키로 접근 가능한 모델이 없습니다.",
  "Keine Einträge entsprechen diesen Filtern.": "이 필터에 일치하는 항목이 없습니다.",
  "Keine Verknüpfung": "연결 없음",
  "Kommentar": "코멘트",
  "Komplexität": "복잡성",
  "Kühlfiltration": "칠 필터링",
  "Laden": "매장",
  "Lagerort": "보관 장소",
  "Land": "국가",
  "Leer": "빈 병",
  "Leer seit": "다 마신 날",
  "Lieblinge": "즐겨찾기",
  "Lieblingsflasche": "가장 아끼는 병",
  "Limitierte Edition": "한정 에디션",
  "Marke": "브랜드",
  "Marktwert (Bestand)": "시장 가치(재고)",
  "Marktwert (Fachhandelspreis)": "시장 가치(소매 가격)",
  "Marktwert-Datum": "시장 가치 날짜",
  "Marktwert-Quelle": "시장 가치 출처",
  "Mittel": "중간",
  "Nach Destillerie": "증류소별",
  "Nach Land": "국가별",
  "Nach Region": "지역별",
  "Nach Typ": "타입별",
  "Name *": "이름 *",
  "Nase": "향",
  "Natürliche Farbe": "천연 색소",
  "Nein": "아니요",
  "Neueste zuerst": "최신순",
  "Nicht angegeben": "미지정",
  "Nicht einsortiert": "미배치",
  "Nie wieder": "다시는 안买",
  "Niedrig": "낮음",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "아직 위스키가 없습니다 — ➕ 추가를 눌러 컬렉션을 시작하세요.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "아직 테이스팅이 없습니다 — \"🥂 테이스팅\"으로 추가하세요.",
  "Noch keine geleerten Flaschen oder Samples.": "비어 있는 병이나 샘플이 아직 없습니다.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "아직 마신 위스키가 없습니다 — 병을 빈 병으로 표시하거나 컬렉션 외 테이스팅을 추가하세요.",
  "Nosing": "향",
  "Nur bei Preis X": "가격 X일 때만",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "빈 필드만 채워집니다. 구매가는 변경되지 않습니다.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "시장 가치는 정가 전문점 가격만 (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — 행사/포털 최저가는 불가.",
  "Offizielle Bewertung (/5)": "공식 평점 (/5)",
  "Offizielle/externe Noten": "공식/외부 노트",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "공식/외부 노트(블라인드 — 공개 후 표시)",
  "Ort der Verkostung": "테이스팅 장소",
  "Persönliche Anmerkungen": "개인 메모",
  "Persönliche Bewertung (/5)": "개인 평점 (/5)",
  "Phenole (ppm)": "페놀 (ppm)",
  "Platz": "칸",
  "Preislimit (€)": "가격 상한 (€)",
  "Recherche fehlgeschlagen:": "검색 실패:",
  "Recherche läuft…": "검색 중…",
  "Regal": "선반",
  "Region": "지역",
  "Reifungsdauer (Jahre)": "숙성 기간 (년)",
  "Reifungsübersicht": "숙성 개요",
  "Sample": "샘플",
  "Schließen": "닫기",
  "Sonstiges": "기타",
  "Speichern": "저장",
  "Standort der Destillerie": "증류소 위치",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AI 제공자의 일일 한도를 초과했습니다 — 내일 다시 시도하거나 직접 입력해 주세요.",
  "Torfig": "피티",
  "Torfigkeit": "피트감",
  "Typ": "타입",
  "Unabhängige Abfüllung": "인디펜던트 보틀링",
  "Unabhängiger Abfüller": "인디펜던트 보틀러",
  "Unbekannt": "미상",
  "Unbekannter Fehler.": "알 수 없는 오류.",
  "Ungültiger Füllstand (0 bis 100).": "잔량이 잘못되었습니다 (0~100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "(https)에서만 가능합니다. WhiskyDB의 오류가 아닙니다 — ",
  "Verknüpft mit": "연결됨",
  "Verknüpfung zur Sammlung": "컬렉션 연결",
  "Verkostet am": "시음일",
  "Verkostung": "테이스팅",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "테이스팅은 독립된 기록 — 컬렉션 병과 연결하거나 자유롭게(샘플, 바, 타인 병).",
  "Verkostungen": "테이스팅",
  "Versiegelt": "밀봉",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "위스키 컬렉션 관리: 상세 항목, AI 사진 인식, 통계.",
  "Volumen (ml)": "용량 (ml)",
  "Wasser dazu": "물 추가",
  "Wert (aktueller Bestand)": "가치 (현재 재고)",
  "Wert pro Dram": "드램당 가치",
  "Wert-Metaebene": "가치 메타 레벨",
  "Whisky bearbeiten": "위스키 편집",
  "Whisky hinzufügen": "위스키 추가",
  "Whisky(s) getrunken": "개의 위스키를 마심",
  "WhiskyDB — Sammlung": "WhiskyDB — 컬렉션",
  "Whiskybase-ID (optional)": "Whiskybase ID (선택)",
  "Whiskybase-Link (optional)": "Whiskybase 링크 (선택)",
  "Wie lange offen (Min.)": "열린 시간(분)",
  "Wieder kaufen": "다시 구매",
  "Wiederkauf": "재구매",
  "Wishlist-Übersicht": "위시리스트 개요",
  "Währung": "통화",
  "Zeitüberschreitung — bitte erneut versuchen.": "시간 초과 — 다시 시도해 주세요.",
  "Zu kaufen": "구매 예정",
  "Zur Sammlung hinzufügen": "컬렉션에 추가",
  "Zur Verkostung springen": "시음으로 이동",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia를 사용할 수 없습니다:",
  "aus der Sammlung,": "컬렉션에서,",
  "außerhalb)": "컬렉션 외)",
  "davon mit Marktwert": "중 시장 가치 있음",
  "endgültig löschen — inklusive aller Exemplare?": "을 완전히 삭제할까요 — 모든 병 포함?",
  "falls abweichend von der Destillerie": "증류소와 다른 경우",
  "geöffnet": "개봉",
  "geöffnet am": "개봉일",
  "keine Flasche": "병 없음",
  "leer": "빈 병",
  "leer seit": "다 마신 날",
  "nicht torfig": "피티 아님",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "카메라 앱으로 촬영한 뒤 갤러리에서 선택하세요. ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "또는 https(외부 URL / Nabu Casa)로 접속하여 직접 촬영하세요.",
  "torfig": "피티",
  "versiegelt": "밀봉",
  "von": "/",
  "z. B. 16 Year Old": "예: 16 Year Old",
  "z. B. 16, leer bei NAS": "예: 16, NAS는 비워 두기",
  "z. B. Bar Le Malt": "예: Bar Le Malt",
  "z. B. Islay": "예: 아일라",
  "z. B. Lagavulin": "예: 라가불린",
  "z. B. Lagavulin 16 Years Old": "예: 라가불린 16년",
  "z. B. Schottland": "예: 스코틀랜드",
  "z. B. Talisker 18 Years Old": "예: 탈리스커 18년",
  "z. B. Wohnzimmerschrank": "예: 거실 장식장",
  "z. B. leicht, mittel, stark": "예: 약함, 중간, 강함",
  "z. B. whisky.de": "예: whisky.de",
  "Öffnen": "개봉하기",
  "Ø": "평균",
  "Ø gesamt": "종합 Ø",
  "€/Dram": "€/드램",
  "✏️ Bearbeiten": "✏️ 편집",
  "➕ Exemplar hinzufügen": "➕ 병 추가",
  "➕ Hinzufügen": "➕ 추가",
  "⭐ Notizen & Medien": "⭐ 노트 및 미디어",
  "🌍 Herkunft": "🌍 원산지",
  "🏷️ Klassifikation": "🏷️ 분류",
  "👃 Eigene Notizen": "👃 내 노트",
  "👃 Verkostung": "👃 테이스팅",
  "💰 Persönliche Sammlung": "💰 개인 컬렉션",
  "📊 Sammlungs-Statistiken": "📊 컬렉션 통계",
  "📊 Statistiken": "📊 통계",
  "📥 Beim Anlegen": "📥 등록 시",
  "📦 Abfüllung": "📦 보틀링",
  "📷 Aufnehmen": "📷 촬영",
  "📷 Foto aufnehmen": "📷 사진 촬영",
  "🔍 Marktwert & Etikett recherchieren": "🔍 시장 가치 및 라벨 검색",
  "🔎 Foto wird analysiert…": "🔎 사진 분석 중…",
  "🔎 Name, Destillerie, Region…": "🔎 이름, 증류소, 지역…",
  "🔓 Offizielle Noten aufdecken": "🔓 공식 노트 공개",
  "🔗 Externe Referenzen": "🔗 외부 참조",
  "🔬 Eigenschaften": "🔬 특성",
  "🖼️ Galerie": "🖼️ 갤러리",
  "🗑️ Löschen": "🗑️ 삭제",
  "🚫 Etikett verwerfen": "🚫 라벨 버리기",
  "🛢️ Fassreifung": "🛢️ 오크통 숙성",
  "🥂 Außerhalb der Sammlung": "🥂 컬렉션 외",
  "🥂 Getrunkene": "🥂 마신 위스키",
  "🥂 Verkostung": "🥂 테이스팅",
  "🥂 Verkostung bearbeiten": "🥂 테이스팅 편집",
  "🥂 Verkostung hinzufügen": "🥂 테이스팅 추가",
  "🥂 Verkostungen": "🥂 테이스팅",
  "🥃 Identität": "🥃 기본",
  "🥃 Sammlung": "🥃 컬렉션",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — 컬렉션"
},
"nl": {
  "Nur für Administratoren.": "Alleen beheerders.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Te veel verzoeken — wacht even en probeer het opnieuw.",
  "Bild zu groß (max. 8 MB).": "Afbeelding te groot (max. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Niet-ondersteund afbeeldingsformaat (alleen PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Wijzigingen verwerpen?",
  "Verwerfen": "Verwerpen",  "% verbleibend": "% remaining",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Instellingen → Apps → Home Assistant → Machtigingen → Camera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Geen bruikbare velden.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-sleutel ongeldig of geweigerd door de aanbieder.",
  "Abbrechen": "Annuleren",
  "Abfülljahr": "Botteljaar",
  "Abgang": "Afdronk",
  "Aktualisieren": "Bijwerken",
  "Aktueller geschätzter Wert": "Huidige geschatte waarde",
  "Alkoholgehalt (% vol)": "Alcoholgehalte (% vol)",
  "Alle Arten": "Alle soorten",
  "Alle Status": "Alle statussen",
  "Alle Typen": "Alle types",
  "Alle Verdicts": "Alle oordelen",
  "Allgemeine Notizen": "Algemene notities",
  "Als leer markieren": "Als leeg markeren",
  "Alter (Jahre)": "Leeftijd (jaar)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyseert het etiket met AI — controleer de resultaten voordat je opslaat.",
  "Anfangsstatus": "Beginstatus",
  "Anlass": "Gelegenheid",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Antwoord afgekapt — probeer het opnieuw met een scherpere foto.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI-antwoord onleesbaar — probeer het opnieuw.",
  "Anzahl": "Aantal",
  "Art": "Soort",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Er zijn geen bruikbare gegevens herkend op de foto — vul zelf aan.",
  "Aufmachung": "Presentatie",
  "Ausgewählte Felder übernehmen": "Geselecteerde velden toepassen",
  "Bar": "Bar",
  "Barcode": "Barcode",
  "Basis: Kaufpreis": "Basis: aankoopprijs",
  "Basis: Marktwert": "Basis: marktwaarde",
  "Batch": "Batch",
  "Bei Freunden": "Bij vrienden",
  "Bereits gepflegt — nichts zu ergänzen.": "Al bijgewerkt — niets aan te vullen.",
  "Beste zuerst": "Beste eerst",
  "Bewertung": "Beoordeling",
  "Bewertung (/5)": "Beoordeling (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Tot die tijd blijft de galerij-route werken.",
  "Datum": "Datum",
  "Datum unbekannt": "Datum onbekend",
  "Der Name des Whiskys ist erforderlich.": "De naam van de whisky is verplicht.",
  "Destillationsjahr": "Distillatiejaar",
  "Destillerie": "Distilleerderij",
  "Destillerien": "Distilleerderijen",
  "Diese Verkostung löschen": "Deze proeverij verwijderen",
  "Diese Verkostung löschen?": "Deze proeverij verwijderen?",
  "Dieses Exemplar entfernen?": "Deze fles verwijderen?",
  "Differenz (Markt − Kauf)": "Verschil (markt − aankoop)",
  "Durchschnittsalter (Jahre)": "Gemiddelde leeftijd (jaar)",
  "Edition": "Editie",
  "Eigene Flasche": "Eigen fles",
  "Einträge": "Vermeldingen",
  "Einträge,": "vermeldingen,",
  "Einträgen angezeigt (": "vermeldingen getoond (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Subscores (0–5, stappen van 0,25)",
  "Enddatum unbekannt": "Einddatum onbekend",
  "Entfernen": "Verwijderen",
  "Entscheidung vom": "Beslissing van",
  "Ergebnisse der Erkennung": "Herkenningsresultaten",
  "Etikett": "Etiket",
  "Etikett verwerfen?": "Etiketafbeelding verwerpen?",
  "Etikettenfoto (URL)": "Etiketfoto (URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "Externe ID",
  "Externer Link": "Externe link",
  "Fassnummer": "Vatnummer",
  "Fasstyp": "Vattype",
  "Fehler:": "Fout:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "veld(en) herkend en automatisch toegepast — controleer en sla op.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "veld(en) toegepast — controleer en sla op.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Velden worden automatisch overgenomen in het formulier hieronder (behalve degene die je al handmatig invulde) — pas de vinkjes aan en klik op «Toepassen». Er wordt niets opgeslagen voordat je het formulier verzendt.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (Cask Finish)",
  "Flasche": "Fles",
  "Flaschen": "Flessen",
  "Flaschen)": "flessen)",
  "Flaschennummer": "Flesnummer",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto uit galerij: directe cameratoegang werkt alleen via een ",
  "Foto konnte nicht gelesen werden.": "Foto kon niet worden gelezen.",
  "Foto leer oder unlesbar.": "Foto leeg of onleesbaar.",
  "Füllstand": "Vulniveau",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Voor een whisky die je alleen proefde (bar, bij vrienden, tasting) — zonder hem aan je collectie toe te voegen.",
  "Gaumen": "Smaak",
  "Gesamtkonfidenz:": "Totale betrouwbaarheid:",
  "Gesamtzahl produzierter Flaschen": "Totaal aantal geproduceerde flessen",
  "Geschmack": "Smaak",
  "Gesellschaft": "Gezelschap",
  "Geöffnet": "Geopend",
  "Glas": "Glas",
  "Hinzufügen": "Toevoegen",
  "Hoch": "Hoog",
  "Ja": "Ja",
  "Jahre": "jaar",
  "KI-Dienst momentan nicht erreichbar.": "AI-service momenteel niet bereikbaar.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Cameratoegang geweigerd — controleer de machtigingen van de Home Assistant-app ",
  "Kaufdatum": "Aankoopdatum",
  "Kaufort": "Aankooplocatie",
  "Kaufpreis": "Aankooprijs",
  "Kaufwert (Bestand)": "Aankoopwaarde (voorraad)",
  "Kaufwert": "Aankoopwaarde",
  "Voll": "Vol",
  "Angebrochen": "Aangebroken",
  "Bestand": "Voorraad",
  "Gesamt": "Totaal",
  "mit Kaufpreis": "met aankoopprijs",
  "Kein Bild hinterlegt": "Geen afbeelding opgeslagen",
  "Kein Exemplar.": "Geen fles.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Geen AI-API-sleutel ingesteld — stel die in bij de integratie-instellingen of vul de gegevens handmatig in.",
  "Kein Modell mit diesem API-Key erreichbar.": "Geen model bereikbaar met deze API-sleutel.",
  "Keine Einträge entsprechen diesen Filtern.": "Geen vermeldingen voldoen aan deze filters.",
  "Keine Verknüpfung": "Geen koppeling",
  "Kommentar": "Opmerking",
  "Komplexität": "Complexiteit",
  "Kühlfiltration": "Koude filtratie",
  "Laden": "Winkel",
  "Lagerort": "Bewaarplaats",
  "Land": "Land",
  "Leer": "Leeg",
  "Leer seit": "Leeg sinds",
  "Lieblinge": "Favorieten",
  "Lieblingsflasche": "Favoriete fles",
  "Limitierte Edition": "Gelimiteerde editie",
  "Marke": "Merk",
  "Marktwert (Bestand)": "Marktwaarde (voorraad)",
  "Marktwert (Fachhandelspreis)": "Marktwaarde (winkelprijs)",
  "Marktwert-Datum": "Datum van de marktwaarde",
  "Marktwert-Quelle": "Bron van de marktwaarde",
  "Mittel": "Gemiddeld",
  "Nach Destillerie": "Per distilleerderij",
  "Nach Land": "Per land",
  "Nach Region": "Per regio",
  "Nach Typ": "Per type",
  "Name *": "Naam *",
  "Nase": "Neus",
  "Natürliche Farbe": "Natuurlijke kleur",
  "Nein": "Nee",
  "Neueste zuerst": "Nieuwste eerst",
  "Nicht angegeben": "Niet opgegeven",
  "Nicht einsortiert": "Niet ingedeeld",
  "Nie wieder": "Nooit meer",
  "Niedrig": "Laag",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Nog geen whisky — klik op ➕ Toevoegen om je collectie te starten.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Nog geen proeverijen — voeg er een toe via \"🥂 Proeverij\".",
  "Noch keine geleerten Flaschen oder Samples.": "Nog geen lege flessen of samples.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Nog geen gedronken whisky's — markeer een fles als leeg of voeg een proeverij buiten je collectie toe.",
  "Nosing": "Neus",
  "Nur bei Preis X": "Alleen bij prijs X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Alleen lege velden worden gevuld; de aankoopprijs blijft ongemoeid.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Alleen reguliere winkelprijzen als marktwaarde (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — geen actie- of portal bodemprijzen.",
  "Offizielle Bewertung (/5)": "Officiële beoordeling (/5)",
  "Offizielle/externe Noten": "Officiële/externe notities",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Officiële/externe notities (blind — pas na onthulling zichtbaar)",
  "Ort der Verkostung": "Locatie van de proeverij",
  "Persönliche Anmerkungen": "Persoonlijke notities",
  "Persönliche Bewertung (/5)": "Persoonlijke beoordeling (/5)",
  "Phenole (ppm)": "Fenolen (ppm)",
  "Platz": "Plek",
  "Preislimit (€)": "Prijslimiet (€)",
  "Recherche fehlgeschlagen:": "Onderzoek mislukt:",
  "Recherche läuft…": "Onderzoek bezig…",
  "Regal": "Rek",
  "Region": "Regio",
  "Reifungsdauer (Jahre)": "Rijping (jaar)",
  "Reifungsübersicht": "Rijpingsoverzicht",
  "Sample": "Sample",
  "Schließen": "Sluiten",
  "Sonstiges": "Overig",
  "Speichern": "Opslaan",
  "Standort der Destillerie": "Locatie van de distilleerderij",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Daglimiet van de AI-aanbieder overschreden — probeer het morgen opnieuw of vul de gegevens handmatig in.",
  "Torfig": "Turfachtig",
  "Torfigkeit": "Turf",
  "Typ": "Type",
  "Unabhängige Abfüllung": "Onafhankelijke botteling",
  "Unabhängiger Abfüller": "Onafhankelijke bottelaar",
  "Unbekannt": "Onbekend",
  "Unbekannter Fehler.": "Onbekende fout.",
  "Ungültiger Füllstand (0 bis 100).": "Ongeldig vulniveau (0 tot 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "beveiligde verbinding (https). Dit is geen fout van WhiskyDB — ",
  "Verknüpft mit": "Gekoppeld aan",
  "Verknüpfung zur Sammlung": "Koppeling met collectie",
  "Verkostet am": "Geproefd op",
  "Verkostung": "Proeverij",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Een proeverij als eigen gebeurtenis — gekoppeld aan een collectie-fles of los (sample, bar, andermans fles).",
  "Verkostungen": "proeverijen",
  "Versiegelt": "Verzegeld",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Beheer je whiskycollectie: gedetailleerde vermeldingen, AI-fotoherkenning, statistieken.",
  "Volumen (ml)": "Volume (ml)",
  "Wasser dazu": "Water toegevoegd",
  "Wert (aktueller Bestand)": "Waarde (huidige voorraad)",
  "Wert pro Dram": "Waarde per dram",
  "Wert-Metaebene": "Waarde-meta niveau",
  "Whisky bearbeiten": "Whisky bewerken",
  "Whisky hinzufügen": "Whisky toevoegen",
  "Whisky(s) getrunken": "whisky's gedronken",
  "WhiskyDB — Sammlung": "WhiskyDB — Collectie",
  "Whiskybase-ID (optional)": "Whiskybase-ID (optioneel)",
  "Whiskybase-Link (optional)": "Whiskybase-link (optioneel)",
  "Wie lange offen (Min.)": "Open sinds (min)",
  "Wieder kaufen": "Opnieuw kopen",
  "Wiederkauf": "Heraankoop",
  "Wishlist-Übersicht": "Wishlist-overzicht",
  "Währung": "Valuta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Time-out — probeer het opnieuw.",
  "Zu kaufen": "Te kopen",
  "Zur Sammlung hinzufügen": "Aan collectie toevoegen",
  "Zur Verkostung springen": "Naar proeverij springen",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia niet beschikbaar:",
  "aus der Sammlung,": "uit de collectie,",
  "außerhalb)": "buiten)",
  "davon mit Marktwert": "waarvan met marktwaarde",
  "endgültig löschen — inklusive aller Exemplare?": "definitief verwijderen — inclusief alle flessen?",
  "falls abweichend von der Destillerie": "indien anders dan de distilleerderij",
  "geöffnet": "geopend",
  "geöffnet am": "geopend op",
  "keine Flasche": "geen fles",
  "leer": "leeg",
  "leer seit": "leeg sinds",
  "nicht torfig": "niet turfachtig",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "maak de foto met je camera-app en kies hem daarna in de galerij, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "of maak verbinding via https (externe URL / Nabu Casa) voor directe opname.",
  "torfig": "turfachtig",
  "versiegelt": "verzegeld",
  "von": "van",
  "z. B. 16 Year Old": "bv. 16 Year Old",
  "z. B. 16, leer bei NAS": "bv. 16, leeg bij NAS",
  "z. B. Bar Le Malt": "bv. Bar Le Malt",
  "z. B. Islay": "bv. Islay",
  "z. B. Lagavulin": "bv. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "bv. Lagavulin 16 Years Old",
  "z. B. Schottland": "bv. Schotland",
  "z. B. Talisker 18 Years Old": "bv. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "bv. woonkamerkast",
  "z. B. leicht, mittel, stark": "bv. licht, medium, sterk",
  "z. B. whisky.de": "bv. whisky.de",
  "Öffnen": "Openen",
  "Ø": "gem.",
  "Ø gesamt": "Totaal Ø",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Bewerken",
  "➕ Exemplar hinzufügen": "➕ Fles toevoegen",
  "➕ Hinzufügen": "➕ Toevoegen",
  "⭐ Notizen & Medien": "⭐ Notities & media",
  "🌍 Herkunft": "🌍 Herkomst",
  "🏷️ Klassifikation": "🏷️ Classificatie",
  "👃 Eigene Notizen": "👃 Eigen notities",
  "👃 Verkostung": "👃 Proeverij",
  "💰 Persönliche Sammlung": "💰 Persoonlijke collectie",
  "📊 Sammlungs-Statistiken": "📊 Collectiestatistieken",
  "📊 Statistiken": "📊 Statistieken",
  "📥 Beim Anlegen": "📥 Bij aanmaken",
  "📦 Abfüllung": "📦 Botteling",
  "📷 Aufnehmen": "📷 Opnemen",
  "📷 Foto aufnehmen": "📷 Foto maken",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Marktwaarde en etiket onderzoeken",
  "🔎 Foto wird analysiert…": "🔎 Foto wordt geanalyseerd…",
  "🔎 Name, Destillerie, Region…": "🔎 Naam, distilleerderij, regio…",
  "🔓 Offizielle Noten aufdecken": "🔓 Officiële notities onthullen",
  "🔗 Externe Referenzen": "🔗 Externe referenties",
  "🔬 Eigenschaften": "🔬 Eigenschappen",
  "🖼️ Galerie": "🖼️ Galerij",
  "🗑️ Löschen": "🗑️ Verwijderen",
  "🚫 Etikett verwerfen": "🚫 Etiket verwerpen",
  "🛢️ Fassreifung": "🛢️ Vatrijping",
  "🥂 Außerhalb der Sammlung": "🥂 Buiten de collectie",
  "🥂 Getrunkene": "🥂 Gedronken",
  "🥂 Verkostung": "🥂 Proeverij",
  "🥂 Verkostung bearbeiten": "🥂 Proeverij bewerken",
  "🥂 Verkostung hinzufügen": "🥂 Proeverij toevoegen",
  "🥂 Verkostungen": "🥂 Proeverijen",
  "🥃 Identität": "🥃 Identiteit",
  "🥃 Sammlung": "🥃 Collectie",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Collectie"
},
"pl": {
  "Nur für Administratoren.": "Tylko administratorzy.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Za dużo żądań — poczekaj chwilę i spróbuj ponownie.",
  "Bild zu groß (max. 8 MB).": "Obraz za duży (maks. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Nieobsługiwany format obrazu (tylko PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Odrzucić zmiany?",
  "Verwerfen": "Odrzuć",  "% verbleibend": "% pozostało",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Ustawienia → Aplikacje → Home Assistant → Uprawnienia → Aparat). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Brak użytecznych pól.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Klucz API jest nieprawidłowy lub odrzucony przez dostawcę.",
  "Abbrechen": "Anuluj",
  "Abfülljahr": "Rok rozlewania",
  "Abgang": "Finisz",
  "Aktualisieren": "Aktualizuj",
  "Aktueller geschätzter Wert": "Aktualna szacowana wartość",
  "Alkoholgehalt (% vol)": "Zawartość alkoholu (% obj.)",
  "Alle Arten": "Wszystkie rodzaje",
  "Alle Status": "Wszystkie statusy",
  "Alle Typen": "Wszystkie typy",
  "Alle Verdicts": "Wszystkie oceny",
  "Allgemeine Notizen": "Notatki ogólne",
  "Als leer markieren": "Oznacz jako pustą",
  "Alter (Jahre)": "Wiek (lata)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analizuje etykietę za pomocą AI — sprawdź wyniki przed zapisaniem.",
  "Anfangsstatus": "Status początkowy",
  "Anlass": "Okazja",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Odpowiedź ucięta — spróbuj ponownie z ostrzejszym zdjęciem.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Odpowiedź AI nieczytelna — spróbuj ponownie.",
  "Anzahl": "Liczba",
  "Art": "Rodzaj",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Na zdjęciu nie rozpoznano żadnych użytecznych informacji — uzupełnij ręcznie.",
  "Aufmachung": "Prezentacja",
  "Ausgewählte Felder übernehmen": "Zastosuj zaznaczone pola",
  "Bar": "Bar",
  "Barcode": "Kod kreskowy",
  "Basis: Kaufpreis": "Podstawa: cena zakupu",
  "Basis: Marktwert": "Podstawa: wartość rynkowa",
  "Batch": "Batch",
  "Bei Freunden": "U znajomych",
  "Bereits gepflegt — nichts zu ergänzen.": "Już aktualne — nic do uzupełnienia.",
  "Beste zuerst": "Najlepsze pierwsze",
  "Bewertung": "Ocena",
  "Bewertung (/5)": "Ocena (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Do tego czasu działa ścieżka przez galerię.",
  "Datum": "Data",
  "Datum unbekannt": "Data nieznana",
  "Der Name des Whiskys ist erforderlich.": "Nazwa whisky jest wymagana.",
  "Destillationsjahr": "Rok destylacji",
  "Destillerie": "Destylarnia",
  "Destillerien": "Destylarnie",
  "Diese Verkostung löschen": "Usuń tę degustację",
  "Diese Verkostung löschen?": "Usunąć tę degustację?",
  "Dieses Exemplar entfernen?": "Usunąć tę butelkę?",
  "Differenz (Markt − Kauf)": "Różnica (rynek − zakup)",
  "Durchschnittsalter (Jahre)": "Średni wiek (lata)",
  "Edition": "Edycja",
  "Eigene Flasche": "Własna butelka",
  "Einträge": "Wpisy",
  "Einträge,": "wpisy,",
  "Einträgen angezeigt (": "wpisów wyświetlonych (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Sub-oceny (0–5, co 0,25)",
  "Enddatum unbekannt": "Data zakończenia nieznana",
  "Entfernen": "Usuń",
  "Entscheidung vom": "Decyzja z dnia",
  "Ergebnisse der Erkennung": "Wyniki rozpoznawania",
  "Etikett": "Etykieta",
  "Etikett verwerfen?": "Odrzucić obraz etykiety?",
  "Etikettenfoto (URL)": "Zdjęcie etykiety (URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "ID zewnętrzne",
  "Externer Link": "Link zewnętrzny",
  "Fassnummer": "Numer beczki",
  "Fasstyp": "Typ beczki",
  "Fehler:": "Błąd:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "pól rozpoznanych i automatycznie przeniesionych — sprawdź i zapisz.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "pól przeniesionych — sprawdź i zapisz.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Pola są automatycznie przenoszone do formularza poniżej (poza już wypełnionymi ręcznie) — dostosuj zaznaczenia, a potem kliknij «Zastosuj». Nic nie zostanie zapisane, dopóki nie wyślesz formularza.",
  "Festival": "Festiwal",
  "Finish (Cask Finish)": "Finish (Cask Finish)",
  "Flasche": "Butelka",
  "Flaschen": "Butelki",
  "Flaschen)": "butelek)",
  "Flaschennummer": "Numer butelki",
  "Foto (URL)": "Zdjęcie (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Zdjęcie z galerii: bezpośredni dostęp do aparatu działa tylko przez ",
  "Foto konnte nicht gelesen werden.": "Nie udało się odczytać zdjęcia.",
  "Foto leer oder unlesbar.": "Zdjęcie puste lub nieczytelne.",
  "Füllstand": "Poziom zawartości",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Dla whisky tylko degustowanej (bar, u znajomych, tasting) — bez dodawania jej do kolekcji.",
  "Gaumen": "Podniebienie",
  "Gesamtkonfidenz:": "Ogólne zaufanie:",
  "Gesamtzahl produzierter Flaschen": "Łączna liczba wyprodukowanych butelek",
  "Geschmack": "Smak",
  "Gesellschaft": "Towarzystwo",
  "Geöffnet": "Otwarta",
  "Glas": "Kieliszek",
  "Hinzufügen": "Dodaj",
  "Hoch": "Wysokie",
  "Ja": "Tak",
  "Jahre": "lat",
  "KI-Dienst momentan nicht erreichbar.": "Usługa AI jest obecnie niedostępna.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Odmowa dostępu do aparatu — sprawdź uprawnienia aplikacji Home Assistant ",
  "Kaufdatum": "Data zakupu",
  "Kaufort": "Miejsce zakupu",
  "Kaufpreis": "Cena zakupu",
  "Kaufwert (Bestand)": "Wartość zakupu (stan)",
  "Kaufwert": "Wartość zakupu",
  "Voll": "Pełna",
  "Angebrochen": "Otwarta",
  "Bestand": "Stan",
  "Gesamt": "Razem",
  "mit Kaufpreis": "z ceną zakupu",
  "Kein Bild hinterlegt": "Brak zapisanego obrazu",
  "Kein Exemplar.": "Brak butelki.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Brak skonfigurowanego klucza API dla AI — ustaw go w ustawieniach integracji lub wprowadź dane ręcznie.",
  "Kein Modell mit diesem API-Key erreichbar.": "Brak modelu dostępnego z tym kluczem API.",
  "Keine Einträge entsprechen diesen Filtern.": "Żaden wpis nie pasuje do tych filtrów.",
  "Keine Verknüpfung": "Brak powiązania",
  "Kommentar": "Komentarz",
  "Komplexität": "Złożoność",
  "Kühlfiltration": "Filtrowanie na zimno",
  "Laden": "Sklep",
  "Lagerort": "Miejsce przechowywania",
  "Land": "Kraj",
  "Leer": "Pusta",
  "Leer seit": "Pusta od",
  "Lieblinge": "Ulubione",
  "Lieblingsflasche": "Ulubiona butelka",
  "Limitierte Edition": "Edycja limitowana",
  "Marke": "Marka",
  "Marktwert (Bestand)": "Wartość rynkowa (stan)",
  "Marktwert (Fachhandelspreis)": "Wartość rynkowa (cena w sklepie)",
  "Marktwert-Datum": "Data wartości rynkowej",
  "Marktwert-Quelle": "Źródło wartości rynkowej",
  "Mittel": "Średnie",
  "Nach Destillerie": "Według destylarni",
  "Nach Land": "Według kraju",
  "Nach Region": "Według regionu",
  "Nach Typ": "Według typu",
  "Name *": "Nazwa *",
  "Nase": "Nos",
  "Natürliche Farbe": "Naturalny kolor",
  "Nein": "Nie",
  "Neueste zuerst": "Najnowsze pierwsze",
  "Nicht angegeben": "Nie podano",
  "Nicht einsortiert": "Nie umieszczona",
  "Nie wieder": "Nigdy więcej",
  "Niedrig": "Niskie",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Nie ma jeszcze żadnej whisky — kliknij ➕ Dodaj, aby rozpocząć kolekcję.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Brak degustacji — dodaj jedną przez „🥂 Degustacja\".",
  "Noch keine geleerten Flaschen oder Samples.": "Nie ma jeszcze opróżnionych butelek ani próbek.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Nie ma jeszcze wypitych whisky — oznacz butelkę jako pustą lub dodaj degustację poza kolekcją.",
  "Nosing": "Nos",
  "Nur bei Preis X": "Tylko w cenie X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Wypełniane są tylko puste pola; cena zakupu pozostaje bez zmian.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Tylko zwykłe ceny sklepów specjalistycznych jako wartość rynkowa (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — bez promocji i najniższych cen portali.",
  "Offizielle Bewertung (/5)": "Oficjalna ocena (/5)",
  "Offizielle/externe Noten": "Oficjalne/zewnętrzne noty",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Oficjalne/zewnętrzne noty (na ślepo — widoczne po odkryciu)",
  "Ort der Verkostung": "Miejsce degustacji",
  "Persönliche Anmerkungen": "Uwagi osobiste",
  "Persönliche Bewertung (/5)": "Ocena osobista (/5)",
  "Phenole (ppm)": "Fenole (ppm)",
  "Platz": "Miejsce",
  "Preislimit (€)": "Limit ceny (€)",
  "Recherche fehlgeschlagen:": "Wyszukiwanie nie powiodło się:",
  "Recherche läuft…": "Wyszukiwanie w toku…",
  "Regal": "Półka",
  "Region": "Region",
  "Reifungsdauer (Jahre)": "Czas leżakowania (lata)",
  "Reifungsübersicht": "Podsumowanie leżakowania",
  "Sample": "Sample",
  "Schließen": "Zamknij",
  "Sonstiges": "Inne",
  "Speichern": "Zapisz",
  "Standort der Destillerie": "Lokalizacja destylarni",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Dzienny limit dostawcy AI przekroczony — spróbuj jutro lub wprowadź dane ręcznie.",
  "Torfig": "Torfowy",
  "Torfigkeit": "Torfowość",
  "Typ": "Typ",
  "Unabhängige Abfüllung": "Niezależny rozlew",
  "Unabhängiger Abfüller": "Niezależny rozlewnia",
  "Unbekannt": "Nieznane",
  "Unbekannter Fehler.": "Nieznany błąd.",
  "Ungültiger Füllstand (0 bis 100).": "Nieprawidłowy poziom (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "bezpieczne połączenie (https). To nie jest błąd WhiskyDB — ",
  "Verknüpft mit": "Powiązane z",
  "Verknüpfung zur Sammlung": "Powiązanie z kolekcją",
  "Verkostet am": "Degustowane",
  "Verkostung": "Degustacja",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Degustacja jako osobne wydarzenie — powiązana z butelką kolekcji lub luźna (sample, bar, cudza butelka).",
  "Verkostungen": "degustacje",
  "Versiegelt": "Zakorkowana",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Zarządzaj swoją kolekcją whisky: szczegółowe wpisy, rozpoznawanie zdjęć przez AI, statystyki.",
  "Volumen (ml)": "Pojemność (ml)",
  "Wasser dazu": "Dodana woda",
  "Wert (aktueller Bestand)": "Wartość (aktualne zapasy)",
  "Wert pro Dram": "Wartość za dram",
  "Wert-Metaebene": "Meta-poziom wartości",
  "Whisky bearbeiten": "Edytuj whisky",
  "Whisky hinzufügen": "Dodaj whisky",
  "Whisky(s) getrunken": "whisky wypity(ch)",
  "WhiskyDB — Sammlung": "WhiskyDB — Kolekcja",
  "Whiskybase-ID (optional)": "ID Whiskybase (opcjonalnie)",
  "Whiskybase-Link (optional)": "Link Whiskybase (opcjonalnie)",
  "Wie lange offen (Min.)": "Otwarta od (min)",
  "Wieder kaufen": "Kup ponownie",
  "Wiederkauf": "Ponowny zakup",
  "Wishlist-Übersicht": "Przegląd listy życzeń",
  "Währung": "Waluta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Przekroczono czas — spróbuj ponownie.",
  "Zu kaufen": "Do kupienia",
  "Zur Sammlung hinzufügen": "Dodaj do kolekcji",
  "Zur Verkostung springen": "Przejdź do degustacji",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia niedostępne:",
  "aus der Sammlung,": "z kolekcji,",
  "außerhalb)": "poza)",
  "davon mit Marktwert": "w tym z wartością rynkową",
  "endgültig löschen — inklusive aller Exemplare?": "usunąć trwale — wraz ze wszystkimi butelkami?",
  "falls abweichend von der Destillerie": "jeśli różni się od destylarni",
  "geöffnet": "otwarta",
  "geöffnet am": "otwarta",
  "keine Flasche": "brak butelki",
  "leer": "pusta",
  "leer seit": "pusta od",
  "nicht torfig": "nietorfowy",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "zrób zdjęcie aplikacją aparatu, a potem wybierz je w galerii, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "albo połącz się przez https (zewnętrzny URL / Nabu Casa), aby zrobić zdjęcie bezpośrednio.",
  "torfig": "torfowy",
  "versiegelt": "zakorkowana",
  "von": "z",
  "z. B. 16 Year Old": "np. 16 Year Old",
  "z. B. 16, leer bei NAS": "np. 16, puste przy NAS",
  "z. B. Bar Le Malt": "np. Bar Le Malt",
  "z. B. Islay": "np. Islay",
  "z. B. Lagavulin": "np. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "np. Lagavulin 16 Years Old",
  "z. B. Schottland": "np. Szkocja",
  "z. B. Talisker 18 Years Old": "np. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "np. szafka w salonie",
  "z. B. leicht, mittel, stark": "np. lekki, średni, mocny",
  "z. B. whisky.de": "np. whisky.de",
  "Öffnen": "Otwórz",
  "Ø": "śr.",
  "Ø gesamt": "Ø łącznie",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Edytuj",
  "➕ Exemplar hinzufügen": "➕ Dodaj butelkę",
  "➕ Hinzufügen": "➕ Dodaj",
  "⭐ Notizen & Medien": "⭐ Notatki i multimedia",
  "🌍 Herkunft": "🌍 Pochodzenie",
  "🏷️ Klassifikation": "🏷️ Klasyfikacja",
  "👃 Eigene Notizen": "👃 Własne notatki",
  "👃 Verkostung": "👃 Degustacja",
  "💰 Persönliche Sammlung": "💰 Kolekcja osobista",
  "📊 Sammlungs-Statistiken": "📊 Statystyki kolekcji",
  "📊 Statistiken": "📊 Statystyki",
  "📥 Beim Anlegen": "📥 Przy dodawaniu",
  "📦 Abfüllung": "📦 Rozlew",
  "📷 Aufnehmen": "📷 Zrób zdjęcie",
  "📷 Foto aufnehmen": "📷 Zrób zdjęcie",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Wyszukaj wartość rynkową i etykietę",
  "🔎 Foto wird analysiert…": "🔎 Analizowanie zdjęcia…",
  "🔎 Name, Destillerie, Region…": "🔎 Nazwa, destylarnia, region…",
  "🔓 Offizielle Noten aufdecken": "🔓 Odkryj oficjalne noty",
  "🔗 Externe Referenzen": "🔗 Referencje zewnętrzne",
  "🔬 Eigenschaften": "🔬 Właściwości",
  "🖼️ Galerie": "🖼️ Galeria",
  "🗑️ Löschen": "🗑️ Usuń",
  "🚫 Etikett verwerfen": "🚫 Odrzuć etykietę",
  "🛢️ Fassreifung": "🛢️ Leżakowanie w beczce",
  "🥂 Außerhalb der Sammlung": "🥂 Poza kolekcją",
  "🥂 Getrunkene": "🥂 Wypite",
  "🥂 Verkostung": "🥂 Degustacja",
  "🥂 Verkostung bearbeiten": "🥂 Edytuj degustację",
  "🥂 Verkostung hinzufügen": "🥂 Dodaj degustację",
  "🥂 Verkostungen": "🥂 Degustacje",
  "🥃 Identität": "🥃 Tożsamość",
  "🥃 Sammlung": "🥃 Kolekcja",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Kolekcja"
},
"pt-BR": {
  "Nur für Administratoren.": "Somente administradores.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Muitas solicitações — aguarde um momento e tente novamente.",
  "Bild zu groß (max. 8 MB).": "Imagem muito grande (máx. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Formato de imagem sem suporte (somente PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Descartar alterações?",
  "Verwerfen": "Descartar",  "% verbleibend": "% restante",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Configurações → Apps → Home Assistant → Permissões → Câmera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Nenhum campo utilizável.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Chave de API inválida ou rejeitada pelo provedor.",
  "Abbrechen": "Cancelar",
  "Abfülljahr": "Ano de engarrafamento",
  "Abgang": "Final",
  "Aktualisieren": "Atualizar",
  "Aktueller geschätzter Wert": "Valor atual estimado",
  "Alkoholgehalt (% vol)": "Teor alcoólico (% vol)",
  "Alle Arten": "Todos os tipos",
  "Alle Status": "Todos os status",
  "Alle Typen": "Todos os tipos",
  "Alle Verdicts": "Todos os vereditos",
  "Allgemeine Notizen": "Notas gerais",
  "Als leer markieren": "Marcar como vazia",
  "Alter (Jahre)": "Idade (anos)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analisa o rótulo com IA — confira os resultados antes de salvar.",
  "Anfangsstatus": "Status inicial",
  "Anlass": "Ocasião",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Resposta truncada — tente novamente com uma foto mais nítida.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Resposta da IA ilegível — tente novamente.",
  "Anzahl": "Quantidade",
  "Art": "Tipo",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Nenhuma informação utilizável reconhecida na foto — preencha manualmente.",
  "Aufmachung": "Apresentação",
  "Ausgewählte Felder übernehmen": "Aplicar campos selecionados",
  "Bar": "Bar",
  "Barcode": "Código de barras",
  "Basis: Kaufpreis": "Base: preço de compra",
  "Basis: Marktwert": "Base: valor de mercado",
  "Batch": "Lote",
  "Bei Freunden": "Na casa de amigos",
  "Bereits gepflegt — nichts zu ergänzen.": "Já mantido — nada a adicionar.",
  "Beste zuerst": "Melhores primeiro",
  "Bewertung": "Avaliação",
  "Bewertung (/5)": "Avaliação (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Até lá, o caminho pela galeria continua funcionando.",
  "Datum": "Data",
  "Datum unbekannt": "Data desconhecida",
  "Der Name des Whiskys ist erforderlich.": "O nome do whisky é obrigatório.",
  "Destillationsjahr": "Ano de destilação",
  "Destillerie": "Destilaria",
  "Destillerien": "Destilarias",
  "Diese Verkostung löschen": "Excluir esta degustação",
  "Diese Verkostung löschen?": "Excluir esta degustação?",
  "Dieses Exemplar entfernen?": "Remover esta garrafa?",
  "Differenz (Markt − Kauf)": "Diferença (mercado − compra)",
  "Durchschnittsalter (Jahre)": "Idade média (anos)",
  "Edition": "Edição",
  "Eigene Flasche": "Garrafa própria",
  "Einträge": "Registros",
  "Einträge,": "registros,",
  "Einträgen angezeigt (": "registros exibidos (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Subnotas (0–5, passos de 0,25)",
  "Enddatum unbekannt": "Data de término desconhecida",
  "Entfernen": "Remover",
  "Entscheidung vom": "Decisão de",
  "Ergebnisse der Erkennung": "Resultados do reconhecimento",
  "Etikett": "Rótulo",
  "Etikett verwerfen?": "Descartar a imagem do rótulo?",
  "Etikettenfoto (URL)": "Foto do rótulo (URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "ID externo",
  "Externer Link": "Link externo",
  "Fassnummer": "Número do barril",
  "Fasstyp": "Tipo de barril",
  "Fehler:": "Erro:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "campo(s) reconhecido(s) e aplicado(s) automaticamente — revise e salve.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "campo(s) aplicado(s) — revise e salve.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Os campos são aplicados automaticamente no formulário abaixo (exceto os já preenchidos manualmente) — ajuste as marcações e clique em «Aplicar». Nada é salvo antes de você enviar o formulário.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (Cask Finish)",
  "Flasche": "Garrafa",
  "Flaschen": "Garrafas",
  "Flaschen)": "garrafas)",
  "Flaschennummer": "Número da garrafa",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto da galeria: o acesso direto à câmera só funciona com ",
  "Foto konnte nicht gelesen werden.": "Não foi possível ler a foto.",
  "Foto leer oder unlesbar.": "Foto vazia ou ilegível.",
  "Füllstand": "Nível",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Para um whisky apenas degustado (bar, na casa de amigos, tasting) — sem adicioná-lo à coleção.",
  "Gaumen": "Paladar",
  "Gesamtkonfidenz:": "Confiança geral:",
  "Gesamtzahl produzierter Flaschen": "Total de garrafas produzidas",
  "Geschmack": "Paladar",
  "Gesellschaft": "Companhia",
  "Geöffnet": "Aberta",
  "Glas": "Taça",
  "Hinzufügen": "Adicionar",
  "Hoch": "Alta",
  "Ja": "Sim",
  "Jahre": "anos",
  "KI-Dienst momentan nicht erreichbar.": "Serviço de IA momentaneamente indisponível.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Acesso à câmera negado — verifique as permissões do app Home Assistant ",
  "Kaufdatum": "Data de compra",
  "Kaufort": "Local de compra",
  "Kaufpreis": "Preço de compra",
  "Kaufwert (Bestand)": "Valor de compra (estoque)",
  "Kaufwert": "Valor de compra",
  "Voll": "Cheia",
  "Angebrochen": "Aberta",
  "Bestand": "Estoque",
  "Gesamt": "Total",
  "mit Kaufpreis": "com preço de compra",
  "Kein Bild hinterlegt": "Nenhuma imagem salva",
  "Kein Exemplar.": "Sem garrafa.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Nenhuma chave de API de IA configurada — cadastre-a nas configurações da integração ou insira os dados manualmente.",
  "Kein Modell mit diesem API-Key erreichbar.": "Nenhum modelo acessível com esta chave de API.",
  "Keine Einträge entsprechen diesen Filtern.": "Nenhum registro corresponde a estes filtros.",
  "Keine Verknüpfung": "Sem vínculo",
  "Kommentar": "Comentário",
  "Komplexität": "Complexidade",
  "Kühlfiltration": "Filtração a frio",
  "Laden": "Loja",
  "Lagerort": "Local de armazenamento",
  "Land": "País",
  "Leer": "Vazia",
  "Leer seit": "Vazia desde",
  "Lieblinge": "Favoritos",
  "Lieblingsflasche": "Garrafa favorita",
  "Limitierte Edition": "Edição limitada",
  "Marke": "Marca",
  "Marktwert (Bestand)": "Valor de mercado (estoque)",
  "Marktwert (Fachhandelspreis)": "Valor de mercado (preço de varejo)",
  "Marktwert-Datum": "Data do valor de mercado",
  "Marktwert-Quelle": "Fonte do valor de mercado",
  "Mittel": "Média",
  "Nach Destillerie": "Por destilaria",
  "Nach Land": "Por país",
  "Nach Region": "Por região",
  "Nach Typ": "Por tipo",
  "Name *": "Nome *",
  "Nase": "Nariz",
  "Natürliche Farbe": "Cor natural",
  "Nein": "Não",
  "Neueste zuerst": "Mais recentes primeiro",
  "Nicht angegeben": "Não informado",
  "Nicht einsortiert": "Não alocada",
  "Nie wieder": "Nunca mais",
  "Niedrig": "Baixa",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Ainda não há nenhum whisky — clique em ➕ Adicionar para começar sua coleção.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Ainda não há degustações — adicione uma com \"🥂 Degustação\".",
  "Noch keine geleerten Flaschen oder Samples.": "Ainda não há garrafas ou samples vazios.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Ainda não há whiskys concluídos — marque uma garrafa como vazia ou adicione uma degustação fora da coleção.",
  "Nosing": "Nariz",
  "Nur bei Preis X": "Só ao preço X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Apenas campos vazios são preenchidos; o preço de compra não é alterado.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Apenas preços regulares de varejo como valor de mercado (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — sem preços promocionais ou mínimos de portais.",
  "Offizielle Bewertung (/5)": "Avaliação oficial (/5)",
  "Offizielle/externe Noten": "Notas oficiais/externas",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Notas oficiais/externas (às cegas — visíveis só após revelar)",
  "Ort der Verkostung": "Local da degustação",
  "Persönliche Anmerkungen": "Observações pessoais",
  "Persönliche Bewertung (/5)": "Avaliação pessoal (/5)",
  "Phenole (ppm)": "Fenóis (ppm)",
  "Platz": "Posição",
  "Preislimit (€)": "Limite de preço (€)",
  "Recherche fehlgeschlagen:": "Pesquisa falhou:",
  "Recherche läuft…": "Pesquisa em andamento…",
  "Regal": "Estante",
  "Region": "Região",
  "Reifungsdauer (Jahre)": "Tempo de maturação (anos)",
  "Reifungsübersicht": "Resumo da maturação",
  "Sample": "Sample",
  "Schließen": "Fechar",
  "Sonstiges": "Outro",
  "Speichern": "Salvar",
  "Standort der Destillerie": "Localização da destilaria",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Limite diário do provedor de IA excedido — tente novamente amanhã ou insira os dados manualmente.",
  "Torfig": "Turfeado",
  "Torfigkeit": "Turfa",
  "Typ": "Tipo",
  "Unabhängige Abfüllung": "Engarrafamento independente",
  "Unabhängiger Abfüller": "Engarrafador independente",
  "Unbekannt": "Desconhecida",
  "Unbekannter Fehler.": "Erro desconhecido.",
  "Ungültiger Füllstand (0 bis 100).": "Nível inválido (0 a 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "conexões seguras (https). Não é um defeito do WhiskyDB — ",
  "Verknüpft mit": "Vinculado a",
  "Verknüpfung zur Sammlung": "Vínculo com a coleção",
  "Verkostet am": "Degustado em",
  "Verkostung": "Degustação",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Uma degustação como evento próprio — vinculada a uma garrafa da coleção ou livre (sample, bar, garrafa de outra pessoa).",
  "Verkostungen": "degustações",
  "Versiegelt": "Selada",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Gerencie sua coleção de whiskys: registros detalhados, reconhecimento de foto por IA, estatísticas.",
  "Volumen (ml)": "Volume (ml)",
  "Wasser dazu": "Água adicionada",
  "Wert (aktueller Bestand)": "Valor (estoque atual)",
  "Wert pro Dram": "Valor por dramo",
  "Wert-Metaebene": "Nível meta de valor",
  "Whisky bearbeiten": "Editar whisky",
  "Whisky hinzufügen": "Adicionar whisky",
  "Whisky(s) getrunken": "whisky(s) consumido(s)",
  "WhiskyDB — Sammlung": "WhiskyDB — Coleção",
  "Whiskybase-ID (optional)": "ID Whiskybase (opcional)",
  "Whiskybase-Link (optional)": "Link Whiskybase (opcional)",
  "Wie lange offen (Min.)": "Aberta há (min)",
  "Wieder kaufen": "Comprar de novo",
  "Wiederkauf": "Recompra",
  "Wishlist-Übersicht": "Visão geral da lista de desejos",
  "Währung": "Moeda",
  "Zeitüberschreitung — bitte erneut versuchen.": "Tempo esgotado — tente novamente.",
  "Zu kaufen": "A comprar",
  "Zur Sammlung hinzufügen": "Adicionar à coleção",
  "Zur Verkostung springen": "Ir para a degustação",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia indisponível:",
  "aus der Sammlung,": "da coleção,",
  "außerhalb)": "fora)",
  "davon mit Marktwert": "dos quais com valor de mercado",
  "endgültig löschen — inklusive aller Exemplare?": "excluir definitivamente — incluindo todas as garrafas?",
  "falls abweichend von der Destillerie": "se diferente da destilaria",
  "geöffnet": "aberta",
  "geöffnet am": "aberta em",
  "keine Flasche": "sem garrafa",
  "leer": "vazia",
  "leer seit": "vazia desde",
  "nicht torfig": "sem turfa",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "tire a foto com o app da câmera e depois selecione-a na galeria, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "ou acesse via https (URL externa / Nabu Casa) para captura direta.",
  "torfig": "turfeado",
  "versiegelt": "selada",
  "von": "de",
  "z. B. 16 Year Old": "ex.: 16 Year Old",
  "z. B. 16, leer bei NAS": "ex.: 16, vazio para NAS",
  "z. B. Bar Le Malt": "ex.: Bar Le Malt",
  "z. B. Islay": "ex.: Islay",
  "z. B. Lagavulin": "ex.: Lagavulin",
  "z. B. Lagavulin 16 Years Old": "ex.: Lagavulin 16 Years Old",
  "z. B. Schottland": "ex.: Escócia",
  "z. B. Talisker 18 Years Old": "ex.: Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "ex.: armário da sala",
  "z. B. leicht, mittel, stark": "ex.: leve, médio, forte",
  "z. B. whisky.de": "ex. whisky.de",
  "Öffnen": "Abrir",
  "Ø": "média",
  "Ø gesamt": "Ø geral",
  "€/Dram": "€/dramo",
  "✏️ Bearbeiten": "✏️ Editar",
  "➕ Exemplar hinzufügen": "➕ Adicionar garrafa",
  "➕ Hinzufügen": "➕ Adicionar",
  "⭐ Notizen & Medien": "⭐ Notas e mídia",
  "🌍 Herkunft": "🌍 Origem",
  "🏷️ Klassifikation": "🏷️ Classificação",
  "👃 Eigene Notizen": "👃 Notas próprias",
  "👃 Verkostung": "👃 Degustação",
  "💰 Persönliche Sammlung": "💰 Coleção pessoal",
  "📊 Sammlungs-Statistiken": "📊 Estatísticas da coleção",
  "📊 Statistiken": "📊 Estatísticas",
  "📥 Beim Anlegen": "📥 Ao criar",
  "📦 Abfüllung": "📦 Engarrafamento",
  "📷 Aufnehmen": "📷 Capturar",
  "📷 Foto aufnehmen": "📷 Tirar foto",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Pesquisar valor de mercado e rótulo",
  "🔎 Foto wird analysiert…": "🔎 Analisando a foto…",
  "🔎 Name, Destillerie, Region…": "🔎 Nome, destilaria, região…",
  "🔓 Offizielle Noten aufdecken": "🔓 Revelar notas oficiais",
  "🔗 Externe Referenzen": "🔗 Referências externas",
  "🔬 Eigenschaften": "🔬 Propriedades",
  "🖼️ Galerie": "🖼️ Galeria",
  "🗑️ Löschen": "🗑️ Excluir",
  "🚫 Etikett verwerfen": "🚫 Descartar rótulo",
  "🛢️ Fassreifung": "🛢️ Maturação em barril",
  "🥂 Außerhalb der Sammlung": "🥂 Fora da coleção",
  "🥂 Getrunkene": "🥂 Whisky consumido",
  "🥂 Verkostung": "🥂 Degustação",
  "🥂 Verkostung bearbeiten": "🥂 Editar degustação",
  "🥂 Verkostung hinzufügen": "🥂 Adicionar degustação",
  "🥂 Verkostungen": "🥂 Degustações",
  "🥃 Identität": "🥃 Identidade",
  "🥃 Sammlung": "🥃 Coleção",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Coleção"
},
"zh-Hans": {
  "Nur für Administratoren.": "仅限管理员。",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "请求过多 — 请稍等片刻后重试。",
  "Bild zu groß (max. 8 MB).": "图片过大（最大 8 MB）。",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "不支持的图片格式（仅限 PNG、JPEG、WebP）。",
  "Änderungen verwerfen?": "放弃更改？",
  "Verwerfen": "放弃",  "% verbleibend": "剩余 %",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(设置 → 应用 → Home Assistant → 权限 → 相机)。 ",
  "<em>Keine verwertbaren Felder.</em>": "<em>没有可用的字段。</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API 密钥无效或被服务商拒绝。",
  "Abbrechen": "取消",
  "Abfülljahr": "装瓶年份",
  "Abgang": "尾韵",
  "Aktualisieren": "刷新",
  "Aktueller geschätzter Wert": "当前估算价值",
  "Alkoholgehalt (% vol)": "酒精度(% vol)",
  "Alle Arten": "所有类型",
  "Alle Status": "所有状态",
  "Alle Typen": "所有类型",
  "Alle Verdicts": "全部评价",
  "Allgemeine Notizen": "常规笔记",
  "Als leer markieren": "标记为已喝完",
  "Alter (Jahre)": "酒龄(年)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "通过 AI 分析酒标 — 保存前请核对结果。",
  "Anfangsstatus": "初始状态",
  "Anlass": "场合",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "回复被截断 — 请用更清晰的照片重试。",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI 回复无法读取 — 请重试。",
  "Anzahl": "数量",
  "Art": "类型",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "照片中未识别出可用信息 — 请手动补充。",
  "Aufmachung": "外观",
  "Ausgewählte Felder übernehmen": "应用所选字段",
  "Bar": "酒吧",
  "Barcode": "条形码",
  "Basis: Kaufpreis": "基准：购买价",
  "Basis: Marktwert": "基准：市场价值",
  "Batch": "批次",
  "Bei Freunden": "朋友家",
  "Bereits gepflegt — nichts zu ergänzen.": "已维护 — 无需补充。",
  "Beste zuerst": "评分最高优先",
  "Bewertung": "评分",
  "Bewertung (/5)": "评分(/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "在此之前可以走相册这条路。",
  "Datum": "日期",
  "Datum unbekannt": "日期未知",
  "Der Name des Whiskys ist erforderlich.": "威士忌名称为必填项。",
  "Destillationsjahr": "蒸馏年份",
  "Destillerie": "蒸馏厂",
  "Destillerien": "蒸馏厂",
  "Diese Verkostung löschen": "删除此次品鉴",
  "Diese Verkostung löschen?": "删除此次品鉴?",
  "Dieses Exemplar entfernen?": "移除此瓶?",
  "Differenz (Markt − Kauf)": "差额（市场 − 购买）",
  "Durchschnittsalter (Jahre)": "平均酒龄(年)",
  "Edition": "版本",
  "Eigene Flasche": "自己的酒瓶",
  "Einträge": "条目",
  "Einträge,": "个条目,",
  "Einträgen angezeigt (": "个条目已显示(",
  "Einzelscores (0–5, 0,25er-Schritte)": "分项评分 (0–5，0.25 步进)",
  "Enddatum unbekannt": "结束日期未知",
  "Entfernen": "移除",
  "Entscheidung vom": "决定于",
  "Ergebnisse der Erkennung": "识别结果",
  "Etikett": "标签",
  "Etikett verwerfen?": "丢弃标签图片？",
  "Etikettenfoto (URL)": "酒标照片(URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "外部 ID",
  "Externer Link": "外部链接",
  "Fassnummer": "桶号",
  "Fasstyp": "桶型",
  "Fehler:": "错误:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "个字段已识别并自动填入 — 请核对后保存。",
  "Feld(er) übernommen — bitte prüfen und speichern.": "个字段已填入 — 请核对后保存。",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "字段会自动填入下方表单(已手动填写的除外)— 调整勾选后点击“应用”。提交表单前不会保存任何内容。",
  "Festival": "展会/节日",
  "Finish (Cask Finish)": "过桶(Finish)",
  "Flasche": "酒瓶",
  "Flaschen": "瓶",
  "Flaschen)": "瓶)",
  "Flaschennummer": "瓶号",
  "Foto (URL)": "照片(URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "相册选图:直接使用相机需要安全 ",
  "Foto konnte nicht gelesen werden.": "无法读取照片。",
  "Foto leer oder unlesbar.": "照片为空或无法读取。",
  "Füllstand": "液位",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "用于仅品鉴过的威士忌(酒吧、朋友家、品鉴会)— 不收入收藏。",
  "Gaumen": "口感",
  "Gesamtkonfidenz:": "总体置信度:",
  "Gesamtzahl produzierter Flaschen": "生产总量(瓶)",
  "Geschmack": "口感",
  "Gesellschaft": "同行者",
  "Geöffnet": "已开瓶",
  "Glas": "酒杯",
  "Hinzufügen": "添加",
  "Hoch": "高",
  "Ja": "是",
  "Jahre": "年",
  "KI-Dienst momentan nicht erreichbar.": "AI 服务暂时不可用。",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "相机访问被拒绝 — 请检查 Home Assistant 应用的权限 ",
  "Kaufdatum": "购买日期",
  "Kaufort": "购买地点",
  "Kaufpreis": "购买价格",
  "Kaufwert (Bestand)": "购买总值（库存）",
  "Kaufwert": "购买总值",
  "Voll": "满瓶",
  "Angebrochen": "已开封",
  "Bestand": "库存",
  "Gesamt": "总计",
  "mit Kaufpreis": "有购买价",
  "Kein Bild hinterlegt": "未保存图片",
  "Kein Exemplar.": "暂无瓶记录。",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "未配置 AI API 密钥 — 请在集成设置中填写,或手动输入数据。",
  "Kein Modell mit diesem API-Key erreichbar.": "该 API 密钥无法访问任何模型。",
  "Keine Einträge entsprechen diesen Filtern.": "没有条目符合这些筛选条件。",
  "Keine Verknüpfung": "不关联",
  "Kommentar": "备注",
  "Komplexität": "复杂度",
  "Kühlfiltration": "冷凝过滤",
  "Laden": "商店",
  "Lagerort": "存放位置",
  "Land": "国家",
  "Leer": "已喝完",
  "Leer seit": "喝完日期",
  "Lieblinge": "最爱",
  "Lieblingsflasche": "最爱瓶",
  "Limitierte Edition": "限量版",
  "Marke": "品牌",
  "Marktwert (Bestand)": "市场总值（库存）",
  "Marktwert (Fachhandelspreis)": "市场价值（零售价）",
  "Marktwert-Datum": "市场价值日期",
  "Marktwert-Quelle": "市场价值来源",
  "Mittel": "中",
  "Nach Destillerie": "按蒸馏厂",
  "Nach Land": "按国家",
  "Nach Region": "按产区",
  "Nach Typ": "按类型",
  "Name *": "名称 *",
  "Nase": "闻香",
  "Natürliche Farbe": "自然色",
  "Nein": "否",
  "Neueste zuerst": "最新优先",
  "Nicht angegeben": "未注明",
  "Nicht einsortiert": "未分类",
  "Nie wieder": "再也不买",
  "Niedrig": "低",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "还没有威士忌 — 点击 ➕ 添加,开启你的收藏。",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "还没有品饮记录 — 通过「🥂 品饮」添加。",
  "Noch keine geleerten Flaschen oder Samples.": "还没有喝空的酒瓶或样品。",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "还没有喝过的威士忌 — 把一瓶标记为已喝完,或添加一次收藏之外的品鉴。",
  "Nosing": "香气",
  "Nur bei Preis X": "仅当价格为 X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "只填充空字段；购买价不受影响。",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "市场价值只取正规专卖店价格（whisky.de、whisky.com、whiskyfass.de、Whisky-Erlebnis-OL）— 不含促销价或比价网站最低价。",
  "Offizielle Bewertung (/5)": "官方评分 (/5)",
  "Offizielle/externe Noten": "官方/外部笔记",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "官方/外部笔记（盲品 — 揭示后才显示）",
  "Ort der Verkostung": "品鉴地点",
  "Persönliche Anmerkungen": "个人备注",
  "Persönliche Bewertung (/5)": "个人评分(/5)",
  "Phenole (ppm)": "泥煤酚含量(ppm)",
  "Platz": "格位",
  "Preislimit (€)": "价格上限 (€)",
  "Recherche fehlgeschlagen:": "搜索失败：",
  "Recherche läuft…": "搜索中…",
  "Regal": "酒架",
  "Region": "产区",
  "Reifungsdauer (Jahre)": "熟成时长(年)",
  "Reifungsübersicht": "熟成概览",
  "Sample": "样品",
  "Schließen": "关闭",
  "Sonstiges": "其他",
  "Speichern": "保存",
  "Standort der Destillerie": "蒸馏厂所在地",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "已超出 AI 服务商的每日限额 — 请明天再试,或手动输入数据。",
  "Torfig": "泥煤",
  "Torfigkeit": "泥煤度",
  "Typ": "类型",
  "Unabhängige Abfüllung": "独立装瓶",
  "Unabhängiger Abfüller": "独立装瓶商",
  "Unbekannt": "未知",
  "Unbekannter Fehler.": "未知错误。",
  "Ungültiger Füllstand (0 bis 100).": "液位无效(0 到 100)。",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "连接(https)。这不是 WhiskyDB 的问题 — ",
  "Verknüpft mit": "关联到",
  "Verknüpfung zur Sammlung": "关联到收藏",
  "Verkostet am": "品鉴日期",
  "Verkostung": "品鉴",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "品饮作为独立事件 — 可关联收藏酒瓶或自由记录（样品、酒吧、他人酒瓶）。",
  "Verkostungen": "品饮",
  "Versiegelt": "未开封",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "管理你的威士忌收藏:详细条目、AI 照片识别、统计数据。",
  "Volumen (ml)": "容量(ml)",
  "Wasser dazu": "加水",
  "Wert (aktueller Bestand)": "价值(当前库存)",
  "Wert pro Dram": "每杯(2.5cl)价值",
  "Wert-Metaebene": "价值汇总层",
  "Whisky bearbeiten": "编辑威士忌",
  "Whisky hinzufügen": "添加威士忌",
  "Whisky(s) getrunken": "瓶威士忌已喝完",
  "WhiskyDB — Sammlung": "WhiskyDB — 收藏",
  "Whiskybase-ID (optional)": "Whiskybase ID(可选)",
  "Whiskybase-Link (optional)": "Whiskybase 链接(可选)",
  "Wie lange offen (Min.)": "已开封(分钟)",
  "Wieder kaufen": "再买",
  "Wiederkauf": "复购",
  "Wishlist-Übersicht": "心愿单概览",
  "Währung": "货币",
  "Zeitüberschreitung — bitte erneut versuchen.": "请求超时 — 请重试。",
  "Zu kaufen": "待购买",
  "Zur Sammlung hinzufügen": "加入收藏",
  "Zur Verkostung springen": "跳转到品饮",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia 不可用:",
  "aus der Sammlung,": "来自收藏,",
  "außerhalb)": "收藏之外)",
  "davon mit Marktwert": "其中已录入市场价",
  "endgültig löschen — inklusive aller Exemplare?": " — 永久删除,包括所有瓶记录?",
  "falls abweichend von der Destillerie": "如与蒸馏厂不同",
  "geöffnet": "已开瓶",
  "geöffnet am": "开瓶日期",
  "keine Flasche": "无瓶记录",
  "leer": "已喝完",
  "leer seit": "喝完于",
  "nicht torfig": "非泥煤",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "请改用相机应用拍照,然后从相册选择, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "或通过 https(外部 URL / Nabu Casa)连接进行直接拍摄。",
  "torfig": "泥煤",
  "versiegelt": "未开封",
  "von": "/",
  "z. B. 16 Year Old": "如 16 Year Old",
  "z. B. 16, leer bei NAS": "如 16,NAS 留空",
  "z. B. Bar Le Malt": "如 Bar Le Malt",
  "z. B. Islay": "如 Islay",
  "z. B. Lagavulin": "如 Lagavulin",
  "z. B. Lagavulin 16 Years Old": "如 Lagavulin 16 Years Old",
  "z. B. Schottland": "如苏格兰",
  "z. B. Talisker 18 Years Old": "如 Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "如客厅酒柜",
  "z. B. leicht, mittel, stark": "如轻柔、中等、强劲",
  "z. B. whisky.de": "例如 whisky.de",
  "Öffnen": "开瓶",
  "Ø": "平均",
  "Ø gesamt": "综合 Ø",
  "€/Dram": "€/杯（2.5cl）",
  "✏️ Bearbeiten": "✏️ 编辑",
  "➕ Exemplar hinzufügen": "➕ 添加一瓶",
  "➕ Hinzufügen": "➕ 添加",
  "⭐ Notizen & Medien": "⭐ 笔记与媒体",
  "🌍 Herkunft": "🌍 产地",
  "🏷️ Klassifikation": "🏷️ 分类",
  "👃 Eigene Notizen": "👃 自己的笔记",
  "👃 Verkostung": "👃 品鉴",
  "💰 Persönliche Sammlung": "💰 个人收藏",
  "📊 Sammlungs-Statistiken": "📊 收藏统计",
  "📊 Statistiken": "📊 统计",
  "📥 Beim Anlegen": "📥 新建时",
  "📦 Abfüllung": "📦 装瓶信息",
  "📷 Aufnehmen": "📷 拍摄",
  "📷 Foto aufnehmen": "📷 拍摄照片",
  "🔍 Marktwert & Etikett recherchieren": "🔍 搜索市场价值和标签",
  "🔎 Foto wird analysiert…": "🔎 照片分析中…",
  "🔎 Name, Destillerie, Region…": "🔎 名称、蒸馏厂、产区…",
  "🔓 Offizielle Noten aufdecken": "🔓 揭示官方笔记",
  "🔗 Externe Referenzen": "🔗 外部参考",
  "🔬 Eigenschaften": "🔬 特性",
  "🖼️ Galerie": "🖼️ 图库",
  "🗑️ Löschen": "🗑️ 删除",
  "🚫 Etikett verwerfen": "🚫 丢弃标签",
  "🛢️ Fassreifung": "🛢️ 桶陈",
  "🥂 Außerhalb der Sammlung": "🥂 收藏之外",
  "🥂 Getrunkene": "🥂 喝过的",
  "🥂 Verkostung": "🥂 品饮",
  "🥂 Verkostung bearbeiten": "🥂 编辑品饮",
  "🥂 Verkostung hinzufügen": "🥂 添加品鉴",
  "🥂 Verkostungen": "🥂 品饮",
  "🥃 Identität": "🥃 基本信息",
  "🥃 Sammlung": "🥃 收藏",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — 收藏"
},
"zh-Hant": {
  "Nur für Administratoren.": "僅限管理員。",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "要求過多 — 請稍候片刻後再試。",
  "Bild zu groß (max. 8 MB).": "圖片過大（最大 8 MB）。",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "不支援的圖片格式（僅限 PNG、JPEG、WebP）。",
  "Änderungen verwerfen?": "放棄變更？",
  "Verwerfen": "放棄",  "% verbleibend": "剩餘 %",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(設定 → 應用程式 → Home Assistant → 權限 → 相機)。 ",
  "<em>Keine verwertbaren Felder.</em>": "<em>沒有可用的欄位。</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API 金鑰無效或被服務商拒絕。",
  "Abbrechen": "取消",
  "Abfülljahr": "裝瓶年份",
  "Abgang": "尾韻",
  "Aktualisieren": "重新整理",
  "Aktueller geschätzter Wert": "目前估計價值",
  "Alkoholgehalt (% vol)": "酒精濃度(% vol)",
  "Alle Arten": "所有類型",
  "Alle Status": "所有狀態",
  "Alle Typen": "所有類型",
  "Alle Verdicts": "全部評價",
  "Allgemeine Notizen": "一般筆記",
  "Als leer markieren": "標記為已喝完",
  "Alter (Jahre)": "酒齡(年)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "透過 AI 分析酒標 — 儲存前請核對結果。",
  "Anfangsstatus": "初始狀態",
  "Anlass": "場合",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "回覆被截斷 — 請用更清晰的照片再試一次。",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI 回覆無法讀取 — 請再試一次。",
  "Anzahl": "數量",
  "Art": "類型",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "照片中未辨識出可用資訊 — 請手動補充。",
  "Aufmachung": "外觀",
  "Ausgewählte Felder übernehmen": "套用所選欄位",
  "Bar": "酒吧",
  "Barcode": "條碼",
  "Basis: Kaufpreis": "基準：購買價",
  "Basis: Marktwert": "基準：市場價值",
  "Batch": "批次",
  "Bei Freunden": "朋友家",
  "Bereits gepflegt — nichts zu ergänzen.": "已維護 — 無需補充。",
  "Beste zuerst": "評分最高優先",
  "Bewertung": "評分",
  "Bewertung (/5)": "評分(/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "在此之前可以先透過相簿的方式。",
  "Datum": "日期",
  "Datum unbekannt": "日期未知",
  "Der Name des Whiskys ist erforderlich.": "威士忌名稱為必填欄位。",
  "Destillationsjahr": "蒸餾年份",
  "Destillerie": "蒸餾廠",
  "Destillerien": "蒸餾廠",
  "Diese Verkostung löschen": "刪除此次品嚐",
  "Diese Verkostung löschen?": "刪除此次品嚐?",
  "Dieses Exemplar entfernen?": "移除此瓶?",
  "Differenz (Markt − Kauf)": "差額（市場 − 購買）",
  "Durchschnittsalter (Jahre)": "平均酒齡(年)",
  "Edition": "版本",
  "Eigene Flasche": "自己的酒瓶",
  "Einträge": "條目",
  "Einträge,": "個條目,",
  "Einträgen angezeigt (": "個條目已顯示(",
  "Einzelscores (0–5, 0,25er-Schritte)": "分項評分 (0–5，0.25 級距)",
  "Enddatum unbekannt": "結束日期未知",
  "Entfernen": "移除",
  "Entscheidung vom": "決定於",
  "Ergebnisse der Erkennung": "辨識結果",
  "Etikett": "標籤",
  "Etikett verwerfen?": "捨棄標籤圖片？",
  "Etikettenfoto (URL)": "酒標照片(URL)",
  "Expression / Cuvée": "Expression / Cuvée",
  "Externe ID": "外部 ID",
  "Externer Link": "外部連結",
  "Fassnummer": "桶號",
  "Fasstyp": "桶型",
  "Fehler:": "錯誤:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "個欄位已辨識並自動帶入 — 請核對後儲存。",
  "Feld(er) übernommen — bitte prüfen und speichern.": "個欄位已帶入 — 請核對後儲存。",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "欄位會自動帶入下方表單(已手動填寫的除外)— 調整勾選後點選「套用」。送出表單前不會儲存任何內容。",
  "Festival": "展會/節日",
  "Finish (Cask Finish)": "過桶(Finish)",
  "Flasche": "酒瓶",
  "Flaschen": "瓶",
  "Flaschen)": "瓶)",
  "Flaschennummer": "瓶號",
  "Foto (URL)": "照片(URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "從相簿選圖:直接使用相機需要安全 ",
  "Foto konnte nicht gelesen werden.": "無法讀取照片。",
  "Foto leer oder unlesbar.": "照片為空或無法讀取。",
  "Füllstand": "液位",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "用於僅品嚐過的威士忌(酒吧、朋友家、品嚐會)— 不納入收藏。",
  "Gaumen": "口感",
  "Gesamtkonfidenz:": "整體信心度:",
  "Gesamtzahl produzierter Flaschen": "生產總量(瓶)",
  "Geschmack": "口感",
  "Gesellschaft": "同行者",
  "Geöffnet": "已開瓶",
  "Glas": "酒杯",
  "Hinzufügen": "新增",
  "Hoch": "高",
  "Ja": "是",
  "Jahre": "年",
  "KI-Dienst momentan nicht erreichbar.": "AI 服務暫時無法連線。",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "相機存取被拒絕 — 請檢查 Home Assistant 應用程式的權限 ",
  "Kaufdatum": "購買日期",
  "Kaufort": "購買地點",
  "Kaufpreis": "購買價格",
  "Kaufwert (Bestand)": "購買總值（庫存）",
  "Kaufwert": "購買總值",
  "Voll": "滿瓶",
  "Angebrochen": "已開封",
  "Bestand": "庫存",
  "Gesamt": "總計",
  "mit Kaufpreis": "有購買價",
  "Kein Bild hinterlegt": "未儲存圖片",
  "Kein Exemplar.": "暫無瓶紀錄。",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "尚未設定 AI API 金鑰 — 請在整合設定中填寫,或手動輸入資料。",
  "Kein Modell mit diesem API-Key erreichbar.": "此 API 金鑰無法連上任何模型。",
  "Keine Einträge entsprechen diesen Filtern.": "沒有條目符合這些篩選條件。",
  "Keine Verknüpfung": "不關聯",
  "Kommentar": "備註",
  "Komplexität": "複雜度",
  "Kühlfiltration": "冷凝過濾",
  "Laden": "商店",
  "Lagerort": "存放位置",
  "Land": "國家",
  "Leer": "已喝完",
  "Leer seit": "喝完日期",
  "Lieblinge": "最愛",
  "Lieblingsflasche": "最愛瓶",
  "Limitierte Edition": "限量版",
  "Marke": "品牌",
  "Marktwert (Bestand)": "市場總值（庫存）",
  "Marktwert (Fachhandelspreis)": "市場價值（零售價）",
  "Marktwert-Datum": "市場價值日期",
  "Marktwert-Quelle": "市場價值來源",
  "Mittel": "中",
  "Nach Destillerie": "按蒸餾廠",
  "Nach Land": "按國家",
  "Nach Region": "按產區",
  "Nach Typ": "按類型",
  "Name *": "名稱 *",
  "Nase": "聞香",
  "Natürliche Farbe": "自然色",
  "Nein": "否",
  "Neueste zuerst": "最新優先",
  "Nicht angegeben": "未註明",
  "Nicht einsortiert": "未分類",
  "Nie wieder": "再也不買",
  "Niedrig": "低",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "還沒有威士忌 — 點選 ➕ 新增,開始你的收藏。",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "還沒有品飲紀錄 — 透過「🥂 品飲」新增。",
  "Noch keine geleerten Flaschen oder Samples.": "還沒有喝空的酒瓶或樣品。",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "還沒有喝過的威士忌 — 將一瓶標記為已喝完,或新增一次收藏之外的品嚐。",
  "Nosing": "香氣",
  "Nur bei Preis X": "僅當價格為 X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "只填入空欄位；購買價不受影響。",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "市場價值只取正規專賣店價格（whisky.de、whisky.com、whiskyfass.de、Whisky-Erlebnis-OL）— 不含促銷價或比價網站最低價。",
  "Offizielle Bewertung (/5)": "官方評分 (/5)",
  "Offizielle/externe Noten": "官方/外部筆記",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "官方/外部筆記（盲品 — 揭示後才顯示）",
  "Ort der Verkostung": "品嚐地點",
  "Persönliche Anmerkungen": "個人備註",
  "Persönliche Bewertung (/5)": "個人評分(/5)",
  "Phenole (ppm)": "泥煤酚含量(ppm)",
  "Platz": "格位",
  "Preislimit (€)": "價格上限 (€)",
  "Recherche fehlgeschlagen:": "搜尋失敗：",
  "Recherche läuft…": "搜尋中…",
  "Regal": "酒架",
  "Region": "產區",
  "Reifungsdauer (Jahre)": "熟成時長(年)",
  "Reifungsübersicht": "熟成概覽",
  "Sample": "樣品",
  "Schließen": "關閉",
  "Sonstiges": "其他",
  "Speichern": "儲存",
  "Standort der Destillerie": "蒸餾廠所在地",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "已超過 AI 服務商的每日限額 — 請明天再試,或手動輸入資料。",
  "Torfig": "泥煤",
  "Torfigkeit": "泥煤度",
  "Typ": "類型",
  "Unabhängige Abfüllung": "獨立裝瓶",
  "Unabhängiger Abfüller": "獨立裝瓶商",
  "Unbekannt": "未知",
  "Unbekannter Fehler.": "未知錯誤。",
  "Ungültiger Füllstand (0 bis 100).": "液位無效(0 到 100)。",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "連線(https)。這不是 WhiskyDB 的問題 — ",
  "Verknüpft mit": "關聯到",
  "Verknüpfung zur Sammlung": "關聯到收藏",
  "Verkostet am": "品嚐日期",
  "Verkostung": "品嚐",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "品飲作為獨立事件 — 可關聯收藏酒瓶或自由記錄（樣品、酒吧、他人酒瓶）。",
  "Verkostungen": "品飲",
  "Versiegelt": "未開封",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "管理你的威士忌收藏:詳細條目、AI 照片辨識、統計資料。",
  "Volumen (ml)": "容量(ml)",
  "Wasser dazu": "加水",
  "Wert (aktueller Bestand)": "價值(目前庫存)",
  "Wert pro Dram": "每杯(2.5cl)價值",
  "Wert-Metaebene": "價值匯總層",
  "Whisky bearbeiten": "編輯威士忌",
  "Whisky hinzufügen": "新增威士忌",
  "Whisky(s) getrunken": "瓶威士忌已喝完",
  "WhiskyDB — Sammlung": "WhiskyDB — 收藏",
  "Whiskybase-ID (optional)": "Whiskybase ID(選填)",
  "Whiskybase-Link (optional)": "Whiskybase 連結(選填)",
  "Wie lange offen (Min.)": "已開封(分鐘)",
  "Wieder kaufen": "再買",
  "Wiederkauf": "復購",
  "Wishlist-Übersicht": "心願單概覽",
  "Währung": "貨幣",
  "Zeitüberschreitung — bitte erneut versuchen.": "請求逾時 — 請再試一次。",
  "Zu kaufen": "待購買",
  "Zur Sammlung hinzufügen": "加入收藏",
  "Zur Verkostung springen": "跳轉到品飲",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia 無法使用:",
  "aus der Sammlung,": "來自收藏,",
  "außerhalb)": "收藏之外)",
  "davon mit Marktwert": "其中已錄入市場價",
  "endgültig löschen — inklusive aller Exemplare?": " — 永久刪除,包含所有瓶紀錄?",
  "falls abweichend von der Destillerie": "如與蒸餾廠不同",
  "geöffnet": "已開瓶",
  "geöffnet am": "開瓶日期",
  "keine Flasche": "無瓶紀錄",
  "leer": "已喝完",
  "leer seit": "喝完於",
  "nicht torfig": "非泥煤",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "請改用相機 App 拍照,然後從相簿選擇, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "或透過 https(外部 URL / Nabu Casa)連線進行直接拍攝。",
  "torfig": "泥煤",
  "versiegelt": "未開封",
  "von": "/",
  "z. B. 16 Year Old": "如 16 Year Old",
  "z. B. 16, leer bei NAS": "如 16,NAS 留空",
  "z. B. Bar Le Malt": "如 Bar Le Malt",
  "z. B. Islay": "如 Islay",
  "z. B. Lagavulin": "如 Lagavulin",
  "z. B. Lagavulin 16 Years Old": "如 Lagavulin 16 Years Old",
  "z. B. Schottland": "如蘇格蘭",
  "z. B. Talisker 18 Years Old": "如 Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "如客廳酒櫃",
  "z. B. leicht, mittel, stark": "如輕柔、中等、強勁",
  "z. B. whisky.de": "例如 whisky.de",
  "Öffnen": "開瓶",
  "Ø": "平均",
  "Ø gesamt": "綜合 Ø",
  "€/Dram": "€/杯（2.5cl）",
  "✏️ Bearbeiten": "✏️ 編輯",
  "➕ Exemplar hinzufügen": "➕ 新增一瓶",
  "➕ Hinzufügen": "➕ 新增",
  "⭐ Notizen & Medien": "⭐ 筆記與媒體",
  "🌍 Herkunft": "🌍 產地",
  "🏷️ Klassifikation": "🏷️ 分類",
  "👃 Eigene Notizen": "👃 自己的筆記",
  "👃 Verkostung": "👃 品嚐",
  "💰 Persönliche Sammlung": "💰 個人收藏",
  "📊 Sammlungs-Statistiken": "📊 收藏統計",
  "📊 Statistiken": "📊 統計",
  "📥 Beim Anlegen": "📥 新增時",
  "📦 Abfüllung": "📦 裝瓶資訊",
  "📷 Aufnehmen": "📷 拍攝",
  "📷 Foto aufnehmen": "📷 拍攝照片",
  "🔍 Marktwert & Etikett recherchieren": "🔍 搜尋市場價值和標籤",
  "🔎 Foto wird analysiert…": "🔎 照片辨識中…",
  "🔎 Name, Destillerie, Region…": "🔎 名稱、蒸餾廠、產區…",
  "🔓 Offizielle Noten aufdecken": "🔓 揭示官方筆記",
  "🔗 Externe Referenzen": "🔗 外部參考",
  "🔬 Eigenschaften": "🔬 特性",
  "🖼️ Galerie": "🖼️ 圖庫",
  "🗑️ Löschen": "🗑️ 刪除",
  "🚫 Etikett verwerfen": "🚫 捨棄標籤",
  "🛢️ Fassreifung": "🛢️ 桶陳",
  "🥂 Außerhalb der Sammlung": "🥂 收藏之外",
  "🥂 Getrunkene": "🥂 喝過的",
  "🥂 Verkostung": "🥂 品飲",
  "🥂 Verkostung bearbeiten": "🥂 編輯品飲",
  "🥂 Verkostung hinzufügen": "🥂 新增品嚐",
  "🥂 Verkostungen": "🥂 品飲",
  "🥃 Identität": "🥃 基本資訊",
  "🥃 Sammlung": "🥃 收藏",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — 收藏"
},
"sv": {
  "Nur für Administratoren.": "Endast administratörer.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "För många förfrågningar — vänta en stund och försök igen.",
  "Bild zu groß (max. 8 MB).": "Bilden är för stor (max 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Bildformat som inte stöds (endast PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Kasta ändringarna?",
  "Verwerfen": "Kasta",  "% verbleibend": "% kvar",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Inställningar → Appar → Home Assistant → Behörigheter → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Inga användbara fält.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-nyckeln är ogiltig eller avvisades av leverantören.",
  "Abbrechen": "Avbryt",
  "Abfülljahr": "Buteljeringsår",
  "Abgang": "Eftersmak",
  "Aktualisieren": "Uppdatera",
  "Aktueller geschätzter Wert": "Aktuellt uppskattat värde",
  "Alkoholgehalt (% vol)": "Alkoholhalt (% vol)",
  "Alle Arten": "Alla typer",
  "Alle Status": "Alla statusar",
  "Alle Typen": "Alla typer",
  "Alle Verdicts": "Alla omdömen",
  "Allgemeine Notizen": "Allmänna anteckningar",
  "Als leer markieren": "Markera som tom",
  "Alter (Jahre)": "Ålder (år)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyserar etiketten med AI — kontrollera resultaten innan du sparar.",
  "Anfangsstatus": "Initial status",
  "Anlass": "Tillfälle",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Svaret klipptes av — försök igen med ett skarpare foto.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI-svaret är oläsligt — försök igen.",
  "Anzahl": "Antal",
  "Art": "Typ",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Ingen användbar information kunde tydas på fotot — fyll i manuellt.",
  "Aufmachung": "Presentation",
  "Ausgewählte Felder übernehmen": "Tillämpa valda fält",
  "Bar": "Bar",
  "Barcode": "Streckkod",
  "Basis: Kaufpreis": "Bas: inköpspris",
  "Basis: Marktwert": "Bas: marknadsvärde",
  "Batch": "Batch",
  "Bei Freunden": "Hos vänner",
  "Bereits gepflegt — nichts zu ergänzen.": "Redan underhållet — inget att lägga till.",
  "Beste zuerst": "Bäst först",
  "Bewertung": "Betyg",
  "Bewertung (/5)": "Betyg (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Tills dess fungerar vägen via galleriet.",
  "Datum": "Datum",
  "Datum unbekannt": "Datum okänt",
  "Der Name des Whiskys ist erforderlich.": "Whiskyns namn krävs.",
  "Destillationsjahr": "Destillationsår",
  "Destillerie": "Destilleri",
  "Destillerien": "Destillerier",
  "Diese Verkostung löschen": "Ta bort den här provningen",
  "Diese Verkostung löschen?": "Ta bort den här provningen?",
  "Dieses Exemplar entfernen?": "Ta bort den här flaskan?",
  "Differenz (Markt − Kauf)": "Delta (marknad − inköp)",
  "Durchschnittsalter (Jahre)": "Snittålder (år)",
  "Edition": "Utgåva",
  "Eigene Flasche": "Egen flaska",
  "Einträge": "Poster",
  "Einträge,": "poster,",
  "Einträgen angezeigt (": "poster visas (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Delbetyg (0–5, 0,25-steg)",
  "Enddatum unbekannt": "Slutdatum okänt",
  "Entfernen": "Ta bort",
  "Entscheidung vom": "Beslut från",
  "Ergebnisse der Erkennung": "Igenkänningsresultat",
  "Etikett": "Etikett",
  "Etikett verwerfen?": "Kasta etikettbilden?",
  "Etikettenfoto (URL)": "Etikettfoto (URL)",
  "Expression / Cuvée": "Expression / cuvée",
  "Externe ID": "Externt ID",
  "Externer Link": "Extern länk",
  "Fassnummer": "Fatnummer",
  "Fasstyp": "Fatstyp",
  "Fehler:": "Fel:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "fält erkända och tillämpade automatiskt — kontrollera och spara.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "fält tillämpade — kontrollera och spara.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Fält tillämpas automatiskt i formuläret nedan (utom redan manuellt ifyllda) — justera kryssrutorna och klicka sedan på ”Tillämpa”. Inget sparas innan du skickar formuläret.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (fatfinish)",
  "Flasche": "Flaska",
  "Flaschen": "Flaskor",
  "Flaschen)": "flaskor)",
  "Flaschennummer": "Flasknummer",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto från galleriet: Direkt kameraåtkomst är endast möjlig över säkra ",
  "Foto konnte nicht gelesen werden.": "Fotot kunde inte läsas.",
  "Foto leer oder unlesbar.": "Fotot är tomt eller oläsligt.",
  "Füllstand": "Fyllnivå",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "För en whisky du bara provat (bar, hos vänner, provning) — utan att lägga till den i samlingen.",
  "Gaumen": "Smak",
  "Gesamtkonfidenz:": "Total konfidens:",
  "Gesamtzahl produzierter Flaschen": "Totalt antal producerade flaskor",
  "Geschmack": "Smak",
  "Gesellschaft": "Sällskap",
  "Geöffnet": "Öppnad",
  "Glas": "Glas",
  "Hinzufügen": "Lägg till",
  "Hoch": "Hög",
  "Ja": "Ja",
  "Jahre": "år",
  "KI-Dienst momentan nicht erreichbar.": "AI-tjänsten är för tillfället inte nåbar.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Kameraåtkomst nekades — kontrollera behörigheterna för Home Assistant-appen ",
  "Kaufdatum": "Inköpsdatum",
  "Kaufort": "Inköpsställe",
  "Kaufpreis": "Inköpspris",
  "Kaufwert (Bestand)": "Inköpsvärde (bestånd)",
  "Kaufwert": "Inköpsvärde",
  "Voll": "Full",
  "Angebrochen": "Öppnad",
  "Bestand": "Lager",
  "Gesamt": "Totalt",
  "mit Kaufpreis": "med inköpspris",
  "Kein Bild hinterlegt": "Ingen bild sparad",
  "Kein Exemplar.": "Ingen flaska.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Ingen AI-API-nyckel konfigurerad — ange den i integrationens inställningar eller mata in data manuellt.",
  "Kein Modell mit diesem API-Key erreichbar.": "Ingen modell nåbar med denna API-nyckel.",
  "Keine Einträge entsprechen diesen Filtern.": "Inga poster matchar dessa filter.",
  "Keine Verknüpfung": "Ingen koppling",
  "Kommentar": "Kommentar",
  "Komplexität": "Komplexitet",
  "Kühlfiltration": "Kylfiltrering",
  "Laden": "Butik",
  "Lagerort": "Förvaringsplats",
  "Land": "Land",
  "Leer": "Tom",
  "Leer seit": "Tom sedan",
  "Lieblinge": "Favoriter",
  "Lieblingsflasche": "Favoritflaska",
  "Limitierte Edition": "Begränsad utgåva",
  "Marke": "Varumärke",
  "Marktwert (Bestand)": "Marknadsvärde (bestånd)",
  "Marktwert (Fachhandelspreis)": "Marknadsvärde (butikspris)",
  "Marktwert-Datum": "Marknadsvärdesdatum",
  "Marktwert-Quelle": "Marknadsvärdeskälla",
  "Mittel": "Medel",
  "Nach Destillerie": "Efter destilleri",
  "Nach Land": "Efter land",
  "Nach Region": "Efter region",
  "Nach Typ": "Efter typ",
  "Name *": "Namn *",
  "Nase": "Doft",
  "Natürliche Farbe": "Naturlig färg",
  "Nein": "Nej",
  "Neueste zuerst": "Nyast först",
  "Nicht angegeben": "Ej angivet",
  "Nicht einsortiert": "Ej placerad i hylla",
  "Nie wieder": "Aldrig igen",
  "Niedrig": "Låg",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Ingen whisky än — klicka på ➕ Lägg till för att starta din samling.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Inga provningar än — lägg till en via \"🥂 Provning\".",
  "Noch keine geleerten Flaschen oder Samples.": "Inga tomma flaskor eller samples än.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Inga avslutade whiskys än — markera en flaska som tom eller lägg till en provning utanför samlingen.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Endast vid pris X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Endast tomma fält fylls i; inköpspriset förblir orört.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Endast ordinarie butikspriser som marknadsvärde (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — inga kampanj- eller portalpriser.",
  "Offizielle Bewertung (/5)": "Officiellt betyg (/5)",
  "Offizielle/externe Noten": "Officiella/externa noter",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Officiella/externa noter (blind — synliga först efter avslöjande)",
  "Ort der Verkostung": "Provningsplats",
  "Persönliche Anmerkungen": "Personliga anteckningar",
  "Persönliche Bewertung (/5)": "Personligt betyg (/5)",
  "Phenole (ppm)": "Fenoler (ppm)",
  "Platz": "Plats",
  "Preislimit (€)": "Prisgräns (€)",
  "Recherche fehlgeschlagen:": "Research misslyckades:",
  "Recherche läuft…": "Research pågår…",
  "Regal": "Hylla",
  "Region": "Region",
  "Reifungsdauer (Jahre)": "Lagring (år)",
  "Reifungsübersicht": "Lagringsöversikt",
  "Sample": "Sample",
  "Schließen": "Stäng",
  "Sonstiges": "Övrigt",
  "Speichern": "Spara",
  "Standort der Destillerie": "Destilleriets plats",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AI-leverantörens dagsgräns har överskridits — försök igen imorgon eller mata in data manuellt.",
  "Torfig": "Rökig",
  "Torfigkeit": "Rökighet",
  "Typ": "Typ",
  "Unabhängige Abfüllung": "Oberoende butelering",
  "Unabhängiger Abfüller": "Oberoende buteljerare",
  "Unbekannt": "Okänt",
  "Unbekannter Fehler.": "Okänt fel.",
  "Ungültiger Füllstand (0 bis 100).": "Ogiltig fyllnivå (0 till 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "anslutningar (https). Det är inte ett WhiskyDB-fel — ",
  "Verknüpft mit": "Kopplad till",
  "Verknüpfung zur Sammlung": "Koppla till samlingen",
  "Verkostet am": "Provad den",
  "Verkostung": "Provning",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "En provning som egen händelse — kopplad till en samlingsflaska eller fristående (sample, bar, annans flaska).",
  "Verkostungen": "provningar",
  "Versiegelt": "Förseglad",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Hantera din whiskysamling: detaljerade poster, AI-fotoigenkänning, statistik.",
  "Volumen (ml)": "Volym (ml)",
  "Wasser dazu": "Vatten tillsatt",
  "Wert (aktueller Bestand)": "Värde (aktuellt bestånd)",
  "Wert pro Dram": "Värde per dram",
  "Wert-Metaebene": "Värdemetanivå",
  "Whisky bearbeiten": "Redigera whisky",
  "Whisky hinzufügen": "Lägg till whisky",
  "Whisky(s) getrunken": "whisky(ar) drackna",
  "WhiskyDB — Sammlung": "WhiskyDB — Samling",
  "Whiskybase-ID (optional)": "Whiskybase-ID (valfritt)",
  "Whiskybase-Link (optional)": "Whiskybase-länk (valfritt)",
  "Wie lange offen (Min.)": "Öppen i (min)",
  "Wieder kaufen": "Köp igen",
  "Wiederkauf": "Återköp",
  "Wishlist-Übersicht": "Inköpslistöversikt",
  "Währung": "Valuta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Tidsgränsen överskreds — försök igen.",
  "Zu kaufen": "Att köpa",
  "Zur Sammlung hinzufügen": "Lägg till i samlingen",
  "Zur Verkostung springen": "Hoppa till provningen",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia är inte tillgängligt:",
  "aus der Sammlung,": "från samlingen,",
  "außerhalb)": "utanför)",
  "davon mit Marktwert": "varav med marknadsvärde",
  "endgültig löschen — inklusive aller Exemplare?": "ta bort permanent — inklusive alla flaskor?",
  "falls abweichend von der Destillerie": "om annan än destilleriet",
  "geöffnet": "öppnad",
  "geöffnet am": "öppnad den",
  "keine Flasche": "ingen flaska",
  "leer": "tom",
  "leer seit": "tom sedan",
  "nicht torfig": "ej rökig",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "ta fotot med din kamera-app och välj det sedan i galleriet, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "eller anslut via https (extern URL / Nabu Casa) för direkt inspelning.",
  "torfig": "rökig",
  "versiegelt": "förseglad",
  "von": "av",
  "z. B. 16 Year Old": "t.ex. 16 Year Old",
  "z. B. 16, leer bei NAS": "t.ex. 16, tom för NAS",
  "z. B. Bar Le Malt": "t.ex. Bar Le Malt",
  "z. B. Islay": "t.ex. Islay",
  "z. B. Lagavulin": "t.ex. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "t.ex. Lagavulin 16 Years Old",
  "z. B. Schottland": "t.ex. Skottland",
  "z. B. Talisker 18 Years Old": "t.ex. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "t.ex. vardagsrumsskåp",
  "z. B. leicht, mittel, stark": "t.ex. lätt, medel, kraftig",
  "z. B. whisky.de": "t.ex. whisky.de",
  "Öffnen": "Öppna",
  "Ø": "snitt",
  "Ø gesamt": "Totalt Ø",
  "€/Dram": "kr/dram",
  "✏️ Bearbeiten": "✏️ Redigera",
  "➕ Exemplar hinzufügen": "➕ Lägg till flaska",
  "➕ Hinzufügen": "➕ Lägg till",
  "⭐ Notizen & Medien": "⭐ Anteckningar & media",
  "🌍 Herkunft": "🌍 Ursprung",
  "🏷️ Klassifikation": "🏷️ Klassificering",
  "👃 Eigene Notizen": "👃 Egna anteckningar",
  "👃 Verkostung": "👃 Provning",
  "💰 Persönliche Sammlung": "💰 Personlig samling",
  "📊 Sammlungs-Statistiken": "📊 Samlingsstatistik",
  "📊 Statistiken": "📊 Statistik",
  "📥 Beim Anlegen": "📥 Vid skapande",
  "📦 Abfüllung": "📦 Butelering",
  "📷 Aufnehmen": "📷 Spela in",
  "📷 Foto aufnehmen": "📷 Ta foto",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Sök marknadsvärde & etikett",
  "🔎 Foto wird analysiert…": "🔎 Fotot analyseras…",
  "🔎 Name, Destillerie, Region…": "🔎 Namn, destilleri, region…",
  "🔓 Offizielle Noten aufdecken": "🔓 Avslöja officiella noter",
  "🔗 Externe Referenzen": "🔗 Externa referenser",
  "🔬 Eigenschaften": "🔬 Egenskaper",
  "🖼️ Galerie": "🖼️ Galleri",
  "🗑️ Löschen": "🗑️ Ta bort",
  "🚫 Etikett verwerfen": "🚫 Kasta etikett",
  "🛢️ Fassreifung": "🛢️ Fatlagring",
  "🥂 Außerhalb der Sammlung": "🥂 Utanför samlingen",
  "🥂 Getrunkene": "🥂 Avslutade",
  "🥂 Verkostung": "🥂 Provning",
  "🥂 Verkostung bearbeiten": "🥂 Redigera provning",
  "🥂 Verkostung hinzufügen": "🥂 Lägg till provning",
  "🥂 Verkostungen": "🥂 Provningar",
  "🥃 Identität": "🥃 Identitet",
  "🥃 Sammlung": "🥃 Samling",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Samling",
},
"da": {
  "Nur für Administratoren.": "Kun administratorer.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "For mange anmodninger — vent et øjeblik og prøv igen.",
  "Bild zu groß (max. 8 MB).": "Billedet er for stort (maks. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Ikke-understøttet billedformat (kun PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Kassér ændringerne?",
  "Verwerfen": "Kassér",  "% verbleibend": "% tilbage",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Indstillinger → Apps → Home Assistant → Tilladelser → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Ingen brugbare felter.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-nøglen er ugyldig eller afvist af udbyderen.",
  "Abbrechen": "Annuller",
  "Abfülljahr": "Tapningsår",
  "Abgang": "Eftersmag",
  "Aktualisieren": "Opdater",
  "Aktueller geschätzter Wert": "Nuværende estimeret værdi",
  "Alkoholgehalt (% vol)": "Alkoholindhold (% vol)",
  "Alle Arten": "Alle typer",
  "Alle Status": "Alle statusser",
  "Alle Typen": "Alle typer",
  "Alle Verdicts": "Alle vurderinger",
  "Allgemeine Notizen": "Generelle noter",
  "Als leer markieren": "Markér som tom",
  "Alter (Jahre)": "Alder (år)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyserer etiketten med AI — tjek resultaterne, før du gemmer.",
  "Anfangsstatus": "Startstatus",
  "Anlass": "Anledning",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Svaret blev afbrudt — prøv igen med et skarpere foto.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI-svaret er ulæseligt — prøv igen.",
  "Anzahl": "Antal",
  "Art": "Type",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Ingen brugbar information kunne aflæses på fotoet — udfyld venligst manuelt.",
  "Aufmachung": "Præsentation",
  "Ausgewählte Felder übernehmen": "Anvend valgte felter",
  "Bar": "Bar",
  "Barcode": "Stregkode",
  "Basis: Kaufpreis": "Basis: købspris",
  "Basis: Marktwert": "Basis: markedsværdi",
  "Batch": "Batch",
  "Bei Freunden": "Hos venner",
  "Bereits gepflegt — nichts zu ergänzen.": "Allerede vedligeholdt — intet at tilføje.",
  "Beste zuerst": "Bedste først",
  "Bewertung": "Bedømmelse",
  "Bewertung (/5)": "Bedømmelse (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Indtil da virker vejen via galleriet.",
  "Datum": "Dato",
  "Datum unbekannt": "Dato ukendt",
  "Der Name des Whiskys ist erforderlich.": "Whiskyens navn er påkrævet.",
  "Destillationsjahr": "Destillationsår",
  "Destillerie": "Destilleri",
  "Destillerien": "Destillerier",
  "Diese Verkostung löschen": "Slet denne smagning",
  "Diese Verkostung löschen?": "Slet denne smagning?",
  "Dieses Exemplar entfernen?": "Fjern denne flaske?",
  "Differenz (Markt − Kauf)": "Delta (marknad − køb)",
  "Durchschnittsalter (Jahre)": "Gennemsnitsalder (år)",
  "Edition": "Udgave",
  "Eigene Flasche": "Egen flaske",
  "Einträge": "Poster",
  "Einträge,": "poster,",
  "Einträgen angezeigt (": "poster vist (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Delscores (0–5, 0,25-trin)",
  "Enddatum unbekannt": "Slutdato ukendt",
  "Entfernen": "Fjern",
  "Entscheidung vom": "Beslutning fra",
  "Ergebnisse der Erkennung": "Genkendelsesresultater",
  "Etikett": "Etiket",
  "Etikett verwerfen?": "Kassér etiketbilledet?",
  "Etikettenfoto (URL)": "Etiketfoto (URL)",
  "Expression / Cuvée": "Expression / cuvée",
  "Externe ID": "Eksternt ID",
  "Externer Link": "Eksternt link",
  "Fassnummer": "Fadnummer",
  "Fasstyp": "Fadtype",
  "Fehler:": "Fejl:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "felt(er) genkendt og automatisk anvendt — tjek og gem.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "felt(er) anvendt — tjek og gem.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Felter anvendes automatisk i formularen nedenfor (undtagen allerede manuelt udfyldte) — juster afkrydsningsfelterne, og klik derefter på ”Anvend”. Intet gemmes, før du indsender formularen.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (fadfinish)",
  "Flasche": "Flaske",
  "Flaschen": "Flasker",
  "Flaschen)": "flasker)",
  "Flaschennummer": "Flaskenummer",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto fra galleriet: Direkte kameraadgang er kun mulig over sikre ",
  "Foto konnte nicht gelesen werden.": "Fotoet kunne ikke læses.",
  "Foto leer oder unlesbar.": "Fotoet er tomt eller ulæseligt.",
  "Füllstand": "Fyldningsgrad",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "For en whisky, du kun har smagt (bar, hos venner, smagning) — uden at tilføje den til samlingen.",
  "Gaumen": "Smag",
  "Gesamtkonfidenz:": "Samlet konfidens:",
  "Gesamtzahl produzierter Flaschen": "Samlet antal producerede flasker",
  "Geschmack": "Smag",
  "Gesellschaft": "Selskab",
  "Geöffnet": "Åbnet",
  "Glas": "Glas",
  "Hinzufügen": "Tilføj",
  "Hoch": "Høj",
  "Ja": "Ja",
  "Jahre": "år",
  "KI-Dienst momentan nicht erreichbar.": "AI-tjenesten er i øjeblikket ikke tilgængelig.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Kameraadgang nægtet — tjek tilladelserne for Home Assistant-appen ",
  "Kaufdatum": "Købsdato",
  "Kaufort": "Købssted",
  "Kaufpreis": "Købspris",
  "Kaufwert (Bestand)": "Købsværdi (bestand)",
  "Kaufwert": "Købsværdi",
  "Voll": "Fuld",
  "Angebrochen": "Åbnet",
  "Bestand": "Lager",
  "Gesamt": "I alt",
  "mit Kaufpreis": "med købspris",
  "Kein Bild hinterlegt": "Intet billede gemt",
  "Kein Exemplar.": "Ingen flaske.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Ingen AI-API-nøgle konfigureret — angiv den i integrationens indstillinger, eller indtast dataene manuelt.",
  "Kein Modell mit diesem API-Key erreichbar.": "Ingen model tilgængelig med denne API-nøgle.",
  "Keine Einträge entsprechen diesen Filtern.": "Ingen poster matcher disse filtre.",
  "Keine Verknüpfung": "Ingen sammenkædning",
  "Kommentar": "Kommentar",
  "Komplexität": "Kompleksitet",
  "Kühlfiltration": "Kølfiltrering",
  "Laden": "Butik",
  "Lagerort": "Opbevaringssted",
  "Land": "Land",
  "Leer": "Tom",
  "Leer seit": "Tom siden",
  "Lieblinge": "Favoritter",
  "Lieblingsflasche": "Yndlingsflaske",
  "Limitierte Edition": "Begrænset udgave",
  "Marke": "Mærke",
  "Marktwert (Bestand)": "Markedsværdi (bestand)",
  "Marktwert (Fachhandelspreis)": "Markedsværdi (butikspris)",
  "Marktwert-Datum": "Markedsværdidato",
  "Marktwert-Quelle": "Markedsværdi-kilde",
  "Mittel": "Middel",
  "Nach Destillerie": "Efter destilleri",
  "Nach Land": "Efter land",
  "Nach Region": "Efter region",
  "Nach Typ": "Efter type",
  "Name *": "Navn *",
  "Nase": "Duft",
  "Natürliche Farbe": "Naturlig farve",
  "Nein": "Nej",
  "Neueste zuerst": "Nyeste først",
  "Nicht angegeben": "Ikke angivet",
  "Nicht einsortiert": "Ikke placeret i reol",
  "Nie wieder": "Aldrig igen",
  "Niedrig": "Lav",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Ingen whisky endnu — klik på ➕ Tilføj for at starte din samling.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Ingen smagninger endnu — opret en via \"🥂 Smagning\".",
  "Noch keine geleerten Flaschen oder Samples.": "Ingen tømte flasker eller samples endnu.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Ingen afsluttede whiskys endnu — markér en flaske som tom, eller tilføj en smagning uden for samlingen.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Kun ved pris X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Kun tomme felter udfyldes; købsprisen forbliver urørt.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Kun ordinære butikspriser som markedsværdi (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — ingen kampanje- eller portalpriser.",
  "Offizielle Bewertung (/5)": "Officiel bedømmelse (/5)",
  "Offizielle/externe Noten": "Officielle/eksterne noter",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Officielle/eksterne noter (blind — først synlige efter afsløring)",
  "Ort der Verkostung": "Smagningsted",
  "Persönliche Anmerkungen": "Personlige noter",
  "Persönliche Bewertung (/5)": "Personlig bedømmelse (/5)",
  "Phenole (ppm)": "Fenoler (ppm)",
  "Platz": "Plads",
  "Preislimit (€)": "Prisgrænse (€)",
  "Recherche fehlgeschlagen:": "Research mislykkedes:",
  "Recherche läuft…": "Research kører…",
  "Regal": "Reol",
  "Region": "Region",
  "Reifungsdauer (Jahre)": "Lagring (år)",
  "Reifungsübersicht": "Lagringsoversigt",
  "Sample": "Sample",
  "Schließen": "Luk",
  "Sonstiges": "Andet",
  "Speichern": "Gem",
  "Standort der Destillerie": "Destilleriets placering",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AI-udbyderens daglige grænse er overskredet — prøv igen i morgen, eller indtast dataene manuelt.",
  "Torfig": "Røget",
  "Torfigkeit": "Røgighed",
  "Typ": "Type",
  "Unabhängige Abfüllung": "Uafhængig tapning",
  "Unabhängiger Abfüller": "Uafhængig tapper",
  "Unbekannt": "Ukendt",
  "Unbekannter Fehler.": "Ukendt fejl.",
  "Ungültiger Füllstand (0 bis 100).": "Ugyldig fyldningsgrad (0 til 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "forbindelser (https). Det er ikke en WhiskyDB-fejl — ",
  "Verknüpft mit": "Sammenkædet med",
  "Verknüpfung zur Sammlung": "Sammenkæd med samlingen",
  "Verkostet am": "Smagt den",
  "Verkostung": "Smagning",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "En smagning som egen begivenhed — sammenkædet med en samlingsflaske eller fritstående (sample, bar, andens flaske).",
  "Verkostungen": "smagninger",
  "Versiegelt": "Forseglet",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Administrer din whiskysamling: detaljerede poster, AI-fotogenkendelse, statistik.",
  "Volumen (ml)": "Volumen (ml)",
  "Wasser dazu": "Tilsat vand",
  "Wert (aktueller Bestand)": "Værdi (aktuelt bestand)",
  "Wert pro Dram": "Værdi pr. dram",
  "Wert-Metaebene": "Værdimetaniveau",
  "Whisky bearbeiten": "Rediger whisky",
  "Whisky hinzufügen": "Tilføj whisky",
  "Whisky(s) getrunken": "whisky(er) drukket",
  "WhiskyDB — Sammlung": "WhiskyDB — Samling",
  "Whiskybase-ID (optional)": "Whiskybase-ID (valgfrit)",
  "Whiskybase-Link (optional)": "Whiskybase-link (valgfrit)",
  "Wie lange offen (Min.)": "Åben i (min)",
  "Wieder kaufen": "Køb igen",
  "Wiederkauf": "Genkøb",
  "Wishlist-Übersicht": "Indkøbslisteoversigt",
  "Währung": "Valuta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Tidsfrist overskredet — prøv igen.",
  "Zu kaufen": "At købe",
  "Zur Sammlung hinzufügen": "Tilføj til samlingen",
  "Zur Verkostung springen": "Spring til smagningen",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia er ikke tilgængelig:",
  "aus der Sammlung,": "fra samlingen,",
  "außerhalb)": "udenfor)",
  "davon mit Marktwert": "heraf med markedsværdi",
  "endgültig löschen — inklusive aller Exemplare?": "slet permanent — inklusive alle flasker?",
  "falls abweichend von der Destillerie": "hvis forskellig fra destilleriet",
  "geöffnet": "åbnet",
  "geöffnet am": "åbnet den",
  "keine Flasche": "ingen flaske",
  "leer": "tom",
  "leer seit": "tom siden",
  "nicht torfig": "ikke røget",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "tag fotoet med din kamera-app, og vælg det derefter i galleriet, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "eller forbind via https (ekstern URL / Nabu Casa) for direkte optagelse.",
  "torfig": "røget",
  "versiegelt": "forseglet",
  "von": "af",
  "z. B. 16 Year Old": "f.eks. 16 Year Old",
  "z. B. 16, leer bei NAS": "f.eks. 16, tom for NAS",
  "z. B. Bar Le Malt": "f.eks. Bar Le Malt",
  "z. B. Islay": "f.eks. Islay",
  "z. B. Lagavulin": "f.eks. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "f.eks. Lagavulin 16 Years Old",
  "z. B. Schottland": "f.eks. Skotland",
  "z. B. Talisker 18 Years Old": "f.eks. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "f.eks. stueskab",
  "z. B. leicht, mittel, stark": "f.eks. let, middel, kraftig",
  "z. B. whisky.de": "f.eks. whisky.de",
  "Öffnen": "Åbn",
  "Ø": "snit",
  "Ø gesamt": "Samlet Ø",
  "€/Dram": "kr/dram",
  "✏️ Bearbeiten": "✏️ Rediger",
  "➕ Exemplar hinzufügen": "➕ Tilføj flaske",
  "➕ Hinzufügen": "➕ Tilføj",
  "⭐ Notizen & Medien": "⭐ Noter & medier",
  "🌍 Herkunft": "🌍 Oprindelse",
  "🏷️ Klassifikation": "🏷️ Klassifikation",
  "👃 Eigene Notizen": "👃 Egne noter",
  "👃 Verkostung": "👃 Smagning",
  "💰 Persönliche Sammlung": "💰 Personlig samling",
  "📊 Sammlungs-Statistiken": "📊 Samlingsstatistik",
  "📊 Statistiken": "📊 Statistik",
  "📥 Beim Anlegen": "📥 Ved oprettelse",
  "📦 Abfüllung": "📦 Tapning",
  "📷 Aufnehmen": "📷 Optag",
  "📷 Foto aufnehmen": "📷 Tag foto",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Søg markedsværdi & etiket",
  "🔎 Foto wird analysiert…": "🔎 Fotoet analyseres…",
  "🔎 Name, Destillerie, Region…": "🔎 Navn, destilleri, region…",
  "🔓 Offizielle Noten aufdecken": "🔓 Afslør officielle noter",
  "🔗 Externe Referenzen": "🔗 Eksterne referencer",
  "🔬 Eigenschaften": "🔬 Egenskaber",
  "🖼️ Galerie": "🖼️ Galleri",
  "🗑️ Löschen": "🗑️ Slet",
  "🚫 Etikett verwerfen": "🚫 Kassér etiket",
  "🛢️ Fassreifung": "🛢️ Fadlagring",
  "🥂 Außerhalb der Sammlung": "🥂 Uden for samlingen",
  "🥂 Getrunkene": "🥂 Afsluttede",
  "🥂 Verkostung": "🥂 Smagning",
  "🥂 Verkostung bearbeiten": "🥂 Rediger smagning",
  "🥂 Verkostung hinzufügen": "🥂 Tilføj smagning",
  "🥂 Verkostungen": "🥂 Smagninger",
  "🥃 Identität": "🥃 Identitet",
  "🥃 Sammlung": "🥃 Samling",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Samling",
},
"nb": {
  "Nur für Administratoren.": "Kun administratorer.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "For mange forespørsler — vent et øyeblikk og prøv igjen.",
  "Bild zu groß (max. 8 MB).": "Bildet er for stort (maks. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Bildetformatet støttes ikke (kun PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Forkast endringene?",
  "Verwerfen": "Forkast",  "% verbleibend": "% igjen",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Innstillinger → Apper → Home Assistant → Tillatelser → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Ingen brukbare felter.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-nøkkelen er ugyldig eller avvist av leverandøren.",
  "Abbrechen": "Avbryt",
  "Abfülljahr": "Tappeår",
  "Abgang": "Ettersmak",
  "Aktualisieren": "Oppdater",
  "Aktueller geschätzter Wert": "Nåværende estimert verdi",
  "Alkoholgehalt (% vol)": "Alkoholstyrke (% vol)",
  "Alle Arten": "Alle typer",
  "Alle Status": "Alle statuser",
  "Alle Typen": "Alle typer",
  "Alle Verdicts": "Alle vurderinger",
  "Allgemeine Notizen": "Generelle notater",
  "Als leer markieren": "Marker som tom",
  "Alter (Jahre)": "Alder (år)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyserer etiketten med AI — kontroller resultatene før du lagrer.",
  "Anfangsstatus": "Startstatus",
  "Anlass": "Anledning",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Svaret ble avbrutt — prøv igjen med et skarpere bilde.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI-svaret er uleselig — prøv igjen.",
  "Anzahl": "Antall",
  "Art": "Type",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Ingen brukbar informasjon kunne leses fra bildet — fyll inn manuelt.",
  "Aufmachung": "Presentasjon",
  "Ausgewählte Felder übernehmen": "Bruk valgte felter",
  "Bar": "Bar",
  "Barcode": "Strekkode",
  "Basis: Kaufpreis": "Grunnlag: kjøpspris",
  "Basis: Marktwert": "Grunnlag: markedsverdi",
  "Batch": "Batch",
  "Bei Freunden": "Hos venner",
  "Bereits gepflegt — nichts zu ergänzen.": "Allerede vedlikeholdt — ingenting å legge til.",
  "Beste zuerst": "Beste først",
  "Bewertung": "Vurdering",
  "Bewertung (/5)": "Vurdering (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Til da fungerer veien via galleriet.",
  "Datum": "Dato",
  "Datum unbekannt": "Dato ukjent",
  "Der Name des Whiskys ist erforderlich.": "Whiskyens navn er påkrevd.",
  "Destillationsjahr": "Destillasjonsår",
  "Destillerie": "Destilleri",
  "Destillerien": "Destillerier",
  "Diese Verkostung löschen": "Slett denne smakingen",
  "Diese Verkostung löschen?": "Slett denne smakingen?",
  "Dieses Exemplar entfernen?": "Fjerne denne flasken?",
  "Differenz (Markt − Kauf)": "Delta (marknad − kjøp)",
  "Durchschnittsalter (Jahre)": "Gjennomsnittsalder (år)",
  "Edition": "Utgave",
  "Eigene Flasche": "Egen flaske",
  "Einträge": "Poster",
  "Einträge,": "poster,",
  "Einträgen angezeigt (": "poster vist (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Delscores (0–5, 0,25-trinn)",
  "Enddatum unbekannt": "Sluttdato ukjent",
  "Entfernen": "Fjern",
  "Entscheidung vom": "Avgjørelse fra",
  "Ergebnisse der Erkennung": "Gjenkjenningsresultater",
  "Etikett": "Etikett",
  "Etikett verwerfen?": "Kaste etikettbildet?",
  "Etikettenfoto (URL)": "Etikettfoto (URL)",
  "Expression / Cuvée": "Expression / cuvée",
  "Externe ID": "Eksternt ID",
  "Externer Link": "Ekstern lenke",
  "Fassnummer": "Fatnummer",
  "Fasstyp": "Fatstype",
  "Fehler:": "Feil:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "felt(er) gjenkjent og automatisk tatt i bruk — kontroller og lagre.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "felt(er) tatt i bruk — kontroller og lagre.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Felter tas automatisk i bruk i skjemaet nedenfor (unntatt allerede manuelt utfylte) — juster avkrysningsboksene, og klikk deretter på ”Bruk”. Ingenting lagres før du sender inn skjemaet.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (fatfinish)",
  "Flasche": "Flaske",
  "Flaschen": "Flasker",
  "Flaschen)": "flasker)",
  "Flaschennummer": "Flaskenummer",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto fra galleriet: Direkte kameratilgang er kun mulig over sikre ",
  "Foto konnte nicht gelesen werden.": "Bildet kunne ikke leses.",
  "Foto leer oder unlesbar.": "Bildet er tomt eller uleselig.",
  "Füllstand": "Fyllingsgrad",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "For en whisky du bare har smakt (bar, hos venner, smaking) — uten å legge den til i samlingen.",
  "Gaumen": "Gane",
  "Gesamtkonfidenz:": "Samlet konfidens:",
  "Gesamtzahl produzierter Flaschen": "Totalt antall produserte flasker",
  "Geschmack": "Smak",
  "Gesellschaft": "Selskap",
  "Geöffnet": "Åpnet",
  "Glas": "Glass",
  "Hinzufügen": "Legg til",
  "Hoch": "Høy",
  "Ja": "Ja",
  "Jahre": "år",
  "KI-Dienst momentan nicht erreichbar.": "AI-tjenesten er for øyeblikket ikke tilgjengelig.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Kameratilgang nektet — sjekk tillatelsene for Home Assistant-appen ",
  "Kaufdatum": "Kjøpsdato",
  "Kaufort": "Kjøpssted",
  "Kaufpreis": "Kjøpspris",
  "Kaufwert (Bestand)": "Kjøpsverdi (bestand)",
  "Kaufwert": "Kjøpsverdi",
  "Voll": "Full",
  "Angebrochen": "Åpnet",
  "Bestand": "Lager",
  "Gesamt": "Totalt",
  "mit Kaufpreis": "med kjøpspris",
  "Kein Bild hinterlegt": "Ingen bilde lagret",
  "Kein Exemplar.": "Ingen flaske.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Ingen AI-API-nøkkel konfigurert — angi den i integrasjonens innstillinger, eller skriv inn dataene manuelt.",
  "Kein Modell mit diesem API-Key erreichbar.": "Ingen modell tilgjengelig med denne API-nøkkelen.",
  "Keine Einträge entsprechen diesen Filtern.": "Ingen poster samsvarer med disse filtrene.",
  "Keine Verknüpfung": "Ingen kobling",
  "Kommentar": "Kommentar",
  "Komplexität": "Kompleksitet",
  "Kühlfiltration": "Kjølfiltrering",
  "Laden": "Butikk",
  "Lagerort": "Oppbevaringssted",
  "Land": "Land",
  "Leer": "Tom",
  "Leer seit": "Tom siden",
  "Lieblinge": "Favoritter",
  "Lieblingsflasche": "Yndlingsflaske",
  "Limitierte Edition": "Begrenset utgave",
  "Marke": "Merke",
  "Marktwert (Bestand)": "Markedsverdi (bestand)",
  "Marktwert (Fachhandelspreis)": "Markedsverdi (butikkpris)",
  "Marktwert-Datum": "Markedsverdi-dato",
  "Marktwert-Quelle": "Markedsverdi-kilde",
  "Mittel": "Middels",
  "Nach Destillerie": "Etter destilleri",
  "Nach Land": "Etter land",
  "Nach Region": "Etter region",
  "Nach Typ": "Etter type",
  "Name *": "Navn *",
  "Nase": "Nese",
  "Natürliche Farbe": "Naturlig farge",
  "Nein": "Nei",
  "Neueste zuerst": "Nyeste først",
  "Nicht angegeben": "Ikke angitt",
  "Nicht einsortiert": "Ikke plassert i hylle",
  "Nie wieder": "Aldri igjen",
  "Niedrig": "Lav",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Ingen whisky ennå — klikk på ➕ Legg til for å starte samlingen din.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Ingen smakinger ennå — opprett en via \"🥂 Smaking\".",
  "Noch keine geleerten Flaschen oder Samples.": "Ingen tømte flasker eller smakeprøver ennå.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Ingen fullførte whiskyer ennå — merk en flaske som tom, eller legg til en smaking utenfor samlingen.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Kun ved pris X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Kun tomme felter fylles; kjøpsprisen forblir urørt.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Kun ordinære butikkpriser som markedsverdi (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — ingen kampanje- eller portalpriser.",
  "Offizielle Bewertung (/5)": "Offisiell vurdering (/5)",
  "Offizielle/externe Noten": "Offisielle/eksterne notater",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Offisielle/eksterne notater (blind — først synlige etter avsløring)",
  "Ort der Verkostung": "Smakested",
  "Persönliche Anmerkungen": "Personlige notater",
  "Persönliche Bewertung (/5)": "Personlig vurdering (/5)",
  "Phenole (ppm)": "Fenoler (ppm)",
  "Platz": "Plass",
  "Preislimit (€)": "Prisgrense (€)",
  "Recherche fehlgeschlagen:": "Research mislyktes:",
  "Recherche läuft…": "Research pågår…",
  "Regal": "Hylle",
  "Region": "Region",
  "Reifungsdauer (Jahre)": "Lagring (år)",
  "Reifungsübersicht": "Lagringsoversikt",
  "Sample": "Smakeprøve",
  "Schließen": "Lukk",
  "Sonstiges": "Annet",
  "Speichern": "Lagre",
  "Standort der Destillerie": "Destilleriets plassering",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AI-leverandørens daglige grense er overskredet — prøv igjen i morgen, eller skriv inn dataene manuelt.",
  "Torfig": "Røykt",
  "Torfigkeit": "Røykighet",
  "Typ": "Type",
  "Unabhängige Abfüllung": "Uavhengig tapning",
  "Unabhängiger Abfüller": "Uavhengig tapper",
  "Unbekannt": "Ukjent",
  "Unbekannter Fehler.": "Ukjent feil.",
  "Ungültiger Füllstand (0 bis 100).": "Ugyldig fyllingsgrad (0 til 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "tilkoblinger (https). Dette er ikke en WhiskyDB-feil — ",
  "Verknüpft mit": "Koblet til",
  "Verknüpfung zur Sammlung": "Koble til samlingen",
  "Verkostet am": "Smakt den",
  "Verkostung": "Smaking",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "En smaking som egen hendelse — koblet til en samlingsflaske eller frittstående (smakeprøve, bar, annens flaske).",
  "Verkostungen": "smakinger",
  "Versiegelt": "Forseglet",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Administrer whiskysamlingen din: detaljerte poster, AI-bildegjenkjenning, statistikk.",
  "Volumen (ml)": "Volum (ml)",
  "Wasser dazu": "Tilsatt vann",
  "Wert (aktueller Bestand)": "Verdi (aktuelt bestand)",
  "Wert pro Dram": "Verdi per dram",
  "Wert-Metaebene": "Verdimetanivå",
  "Whisky bearbeiten": "Rediger whisky",
  "Whisky hinzufügen": "Legg til whisky",
  "Whisky(s) getrunken": "whisky(er) drukket",
  "WhiskyDB — Sammlung": "WhiskyDB — Samling",
  "Whiskybase-ID (optional)": "Whiskybase-ID (valgfritt)",
  "Whiskybase-Link (optional)": "Whiskybase-lenke (valgfritt)",
  "Wie lange offen (Min.)": "Åpen i (min)",
  "Wieder kaufen": "Kjøp igjen",
  "Wiederkauf": "Gjenkjøp",
  "Wishlist-Übersicht": "Handlelisteoversikt",
  "Währung": "Valuta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Tidsavbrudd — prøv igjen.",
  "Zu kaufen": "Å kjøpe",
  "Zur Sammlung hinzufügen": "Legg til i samlingen",
  "Zur Verkostung springen": "Hopp til smakingen",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia er ikke tilgjengelig:",
  "aus der Sammlung,": "fra samlingen,",
  "außerhalb)": "utenfor)",
  "davon mit Marktwert": "hvorav med markedsverdi",
  "endgültig löschen — inklusive aller Exemplare?": "slett permanent — inkludert alle flasker?",
  "falls abweichend von der Destillerie": "hvis ulik destilleriet",
  "geöffnet": "åpnet",
  "geöffnet am": "åpnet den",
  "keine Flasche": "ingen flaske",
  "leer": "tom",
  "leer seit": "tom siden",
  "nicht torfig": "ikke røykt",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "ta bildet med kamera-appen din, og velg det deretter i galleriet, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "eller koble til via https (ekstern URL / Nabu Casa) for direkte opptak.",
  "torfig": "røykt",
  "versiegelt": "forseglet",
  "von": "av",
  "z. B. 16 Year Old": "f.eks. 16 Year Old",
  "z. B. 16, leer bei NAS": "f.eks. 16, tom for NAS",
  "z. B. Bar Le Malt": "f.eks. Bar Le Malt",
  "z. B. Islay": "f.eks. Islay",
  "z. B. Lagavulin": "f.eks. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "f.eks. Lagavulin 16 Years Old",
  "z. B. Schottland": "f.eks. Skottland",
  "z. B. Talisker 18 Years Old": "f.eks. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "f.eks. stueskap",
  "z. B. leicht, mittel, stark": "f.eks. lett, middels, kraftig",
  "z. B. whisky.de": "f.eks. whisky.de",
  "Öffnen": "Åpne",
  "Ø": "snitt",
  "Ø gesamt": "Samlet Ø",
  "€/Dram": "kr/dram",
  "✏️ Bearbeiten": "✏️ Rediger",
  "➕ Exemplar hinzufügen": "➕ Legg til flaske",
  "➕ Hinzufügen": "➕ Legg til",
  "⭐ Notizen & Medien": "⭐ Notater & medier",
  "🌍 Herkunft": "🌍 Opphav",
  "🏷️ Klassifikation": "🏷️ Klassifisering",
  "👃 Eigene Notizen": "👃 Egne notater",
  "👃 Verkostung": "👃 Smaking",
  "💰 Persönliche Sammlung": "💰 Personlig samling",
  "📊 Sammlungs-Statistiken": "📊 Samlingsstatistikk",
  "📊 Statistiken": "📊 Statistikk",
  "📥 Beim Anlegen": "📥 Ved opprettelse",
  "📦 Abfüllung": "📦 Tapning",
  "📷 Aufnehmen": "📷 Ta opp",
  "📷 Foto aufnehmen": "📷 Ta bilde",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Søk markedsverdi & etikett",
  "🔎 Foto wird analysiert…": "🔎 Bildet analyseres…",
  "🔎 Name, Destillerie, Region…": "🔎 Navn, destilleri, region…",
  "🔓 Offizielle Noten aufdecken": "🔓 Avslør offisielle notater",
  "🔗 Externe Referenzen": "🔗 Eksterne referanser",
  "🔬 Eigenschaften": "🔬 Egenskaper",
  "🖼️ Galerie": "🖼️ Galleri",
  "🗑️ Löschen": "🗑️ Slett",
  "🚫 Etikett verwerfen": "🚫 Kast etikett",
  "🛢️ Fassreifung": "🛢️ Fatlagring",
  "🥂 Außerhalb der Sammlung": "🥂 Utenfor samlingen",
  "🥂 Getrunkene": "🥂 Avsluttede",
  "🥂 Verkostung": "🥂 Smaking",
  "🥂 Verkostung bearbeiten": "🥂 Rediger smaking",
  "🥂 Verkostung hinzufügen": "🥂 Legg til smaking",
  "🥂 Verkostungen": "🥂 Smakinger",
  "🥃 Identität": "🥃 Identitet",
  "🥃 Sammlung": "🥃 Samling",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Samling",
},
"nn": {
  "Nur für Administratoren.": "Berre administratorar.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "For mange førespurnader — vent eit augneblink og prøv igjen.",
  "Bild zu groß (max. 8 MB).": "Biletet er for stort (maks. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Biletformatet støttast ikkje (berre PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Kasta endringane?",
  "Verwerfen": "Kasta",  "% verbleibend": "% igjen",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Innstillinger → Apper → Home Assistant → Tillatelser → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Ingen brukberre felt.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-nøkkelen er ugyldig eller avvist av leverandøren.",
  "Abbrechen": "Avbryt",
  "Abfülljahr": "Tappeår",
  "Abgang": "Ettersmak",
  "Aktualisieren": "Oppdater",
  "Aktueller geschätzter Wert": "Nåværende estimert verdi",
  "Alkoholgehalt (% vol)": "Alkoholstyrke (% vol)",
  "Alle Arten": "Alle typer",
  "Alle Status": "Alle statuser",
  "Alle Typen": "Alle typer",
  "Alle Verdicts": "Alle vurderinger",
  "Allgemeine Notizen": "Generelle notat",
  "Als leer markieren": "Marker som tom",
  "Alter (Jahre)": "Alder (år)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyserer etiketten med AI — kontroller resultatene før du lagrer.",
  "Anfangsstatus": "Startstatus",
  "Anlass": "Anledning",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Svaret blei avbrutt — prøv igjen med et skarpere bilde.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI-svaret er ulesleg — prøv igjen.",
  "Anzahl": "Tal",
  "Art": "Type",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Ingen brukbar informasjon kunne lesast frå bildet — fyll inn manuelt.",
  "Aufmachung": "Presentasjon",
  "Ausgewählte Felder übernehmen": "Bruk valgte felt",
  "Bar": "Bar",
  "Barcode": "Strekkode",
  "Basis: Kaufpreis": "Grunnlag: kjøpspris",
  "Basis: Marktwert": "Grunnlag: marknadsverdi",
  "Batch": "Batch",
  "Bei Freunden": "Hos venner",
  "Bereits gepflegt — nichts zu ergänzen.": "Allerede vedlikehaldne — ingenting å legge til.",
  "Beste zuerst": "Beste først",
  "Bewertung": "Vurdering",
  "Bewertung (/5)": "Vurdering (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Til da fungerer veien via galleriet.",
  "Datum": "Dato",
  "Datum unbekannt": "Dato ukjend",
  "Der Name des Whiskys ist erforderlich.": "Whiskyens navn er påkravd.",
  "Destillationsjahr": "Destillasjonsår",
  "Destillerie": "Destilleri",
  "Destillerien": "Destillerier",
  "Diese Verkostung löschen": "Slett denne smakingen",
  "Diese Verkostung löschen?": "Slett denne smakingen?",
  "Dieses Exemplar entfernen?": "Fjerne denne flasken?",
  "Differenz (Markt − Kauf)": "Delta (marknad − kjøp)",
  "Durchschnittsalter (Jahre)": "Gjennomsnittsalder (år)",
  "Edition": "Utgave",
  "Eigene Flasche": "Egen flaske",
  "Einträge": "Poster",
  "Einträge,": "poster,",
  "Einträgen angezeigt (": "poster vist (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Delscores (0–5, 0,25-trinn)",
  "Enddatum unbekannt": "Sluttdato ukjend",
  "Entfernen": "Fjern",
  "Entscheidung vom": "Avgjørelse fra",
  "Ergebnisse der Erkennung": "Gjenkjenningsresultater",
  "Etikett": "Etikett",
  "Etikett verwerfen?": "Kaste etikettbildet?",
  "Etikettenfoto (URL)": "Etikettfoto (URL)",
  "Expression / Cuvée": "Expression / cuvée",
  "Externe ID": "Eksternt ID",
  "Externer Link": "Ekstern lenkje",
  "Fassnummer": "Fatnummer",
  "Fasstyp": "Fatstype",
  "Fehler:": "Feil:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "felt(er) attkjend og automatisk tatt i bruk — kontroller og lagre.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "felt(er) tatt i bruk — kontroller og lagre.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Felter tas automatisk i bruk i skjemaet nedanfor (unntatt allereie manuelt utfylte) — juster avkryssingsboksane, og klikk deretter på ”Bruk”. Ingenting lagres før du sender inn skjemaet.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (fatfinish)",
  "Flasche": "Flaske",
  "Flaschen": "Flasker",
  "Flaschen)": "flasker)",
  "Flaschennummer": "Flaskenummer",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto frå galleriet: Direkte kameratilgang er kun mulig over sikre ",
  "Foto konnte nicht gelesen werden.": "Bildet kunne ikkje lesast.",
  "Foto leer oder unlesbar.": "Bildet er tomt eller ulesleg.",
  "Füllstand": "Fyllingsgrad",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "For en whisky du berre har smakt (bar, hos venner, smaking) — utan å legge den til i samlingen.",
  "Gaumen": "Gane",
  "Gesamtkonfidenz:": "Samlet konfidens:",
  "Gesamtzahl produzierter Flaschen": "Totalt tal produserte flasker",
  "Geschmack": "Smak",
  "Gesellschaft": "Selskap",
  "Geöffnet": "Opna",
  "Glas": "Glass",
  "Hinzufügen": "Legg til",
  "Hoch": "Høy",
  "Ja": "Ja",
  "Jahre": "år",
  "KI-Dienst momentan nicht erreichbar.": "AI-tjenesten er for øyeblikkjet ikkje tilgjengelig.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Kameratilgang nektet — sjekk tillatelsene for Home Assistant-appen ",
  "Kaufdatum": "Kjøpsdato",
  "Kaufort": "Kjøpssted",
  "Kaufpreis": "Kjøpspris",
  "Kaufwert (Bestand)": "Kjøpsverdi (bestand)",
  "Kaufwert": "Kjøpsverdi",
  "Voll": "Full",
  "Angebrochen": "Opna",
  "Bestand": "Lager",
  "Gesamt": "Totalt",
  "mit Kaufpreis": "med kjøpspris",
  "Kein Bild hinterlegt": "Ingen bilde lagret",
  "Kein Exemplar.": "Ingen flaske.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Ingen AI-API-nøkkel konfigurert — angi den i integrasjonens innstillingar, eller skriv inn dataa manuelt.",
  "Kein Modell mit diesem API-Key erreichbar.": "Ingen modell tilgjengelig med denne API-nøkkelen.",
  "Keine Einträge entsprechen diesen Filtern.": "Ingen poster samsvarer med disse filtrene.",
  "Keine Verknüpfung": "Ingen kobling",
  "Kommentar": "Kommentar",
  "Komplexität": "Kompleksitet",
  "Kühlfiltration": "Kjølfiltrering",
  "Laden": "Butikk",
  "Lagerort": "Oppbevaringssted",
  "Land": "Land",
  "Leer": "Tom",
  "Leer seit": "Tom siden",
  "Lieblinge": "Favoritter",
  "Lieblingsflasche": "Yndlingsflaske",
  "Limitierte Edition": "Begrenset utgave",
  "Marke": "Merke",
  "Marktwert (Bestand)": "Markedsverdi (bestand)",
  "Marktwert (Fachhandelspreis)": "Markedsverdi (butikkpris)",
  "Marktwert-Datum": "Markedsverdi-dato",
  "Marktwert-Quelle": "Markedsverdi-kjelde",
  "Mittel": "Middels",
  "Nach Destillerie": "Etter destilleri",
  "Nach Land": "Etter land",
  "Nach Region": "Etter region",
  "Nach Typ": "Etter type",
  "Name *": "Navn *",
  "Nase": "Nese",
  "Natürliche Farbe": "Naturlig farge",
  "Nein": "Nei",
  "Neueste zuerst": "Nyeste først",
  "Nicht angegeben": "Ikkje angitt",
  "Nicht einsortiert": "Ikkje plassert i hylle",
  "Nie wieder": "Aldri igjen",
  "Niedrig": "Lav",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Ingen whisky ennå — klikk på ➕ Legg til for å starte samlingen din.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Ingen smakinger ennå — opprett en via \"🥂 Smaking\".",
  "Noch keine geleerten Flaschen oder Samples.": "Ingen tømte flasker eller smakeprøver ennå.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Ingen fullførte whiskyer ennå — merk en flaske som tom, eller legg til en smaking utanfor samlingen.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Kun ved pris X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Kun tomme felt fyllast; kjøpsprisen blir verande urørt.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Kun ordinære butikkprisar som marknadsverdi (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — ingen kampanje- eller portalprisar.",
  "Offizielle Bewertung (/5)": "Offisiell vurdering (/5)",
  "Offizielle/externe Noten": "Offisielle/eksternte notat",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Offisielle/eksternte notat (blind — først synlege etter avsløring)",
  "Ort der Verkostung": "Smakested",
  "Persönliche Anmerkungen": "Personlige notat",
  "Persönliche Bewertung (/5)": "Personlig vurdering (/5)",
  "Phenole (ppm)": "Fenoler (ppm)",
  "Platz": "Plass",
  "Preislimit (€)": "Prisgrense (€)",
  "Recherche fehlgeschlagen:": "Research mislyktes:",
  "Recherche läuft…": "Research pågår…",
  "Regal": "Hylle",
  "Region": "Region",
  "Reifungsdauer (Jahre)": "Lagring (år)",
  "Reifungsübersicht": "Lagringsoversikt",
  "Sample": "Smakeprøve",
  "Schließen": "Lukk",
  "Sonstiges": "Annet",
  "Speichern": "Lagre",
  "Standort der Destillerie": "Destilleriets plassering",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AI-leverandørens daglege grense er overskride — prøv igjen i morgen, eller skriv inn dataa manuelt.",
  "Torfig": "Røykt",
  "Torfigkeit": "Røykighet",
  "Typ": "Type",
  "Unabhängige Abfüllung": "Uavhengig tapning",
  "Unabhängiger Abfüller": "Uavhengig tapper",
  "Unbekannt": "Ukjend",
  "Unbekannter Fehler.": "Ukjend feil.",
  "Ungültiger Füllstand (0 bis 100).": "Ugyldig fyllingsgrad (0 til 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "tilkoblinger (https). Dette er ikkje en WhiskyDB-feil — ",
  "Verknüpft mit": "Koblet til",
  "Verknüpfung zur Sammlung": "Koblei til samlingen",
  "Verkostet am": "Smakt den",
  "Verkostung": "Smaking",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "En smaking som egen hendelse — koblet til en samlingsflaske eller frittståande (smakeprøve, bar, annens flaske).",
  "Verkostungen": "smakinger",
  "Versiegelt": "Forsegla",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Administrer whiskysamlingen din: detaljerte poster, AI-bildeattkjenning, statistikk.",
  "Volumen (ml)": "Volum (ml)",
  "Wasser dazu": "Tilsatt vatn",
  "Wert (aktueller Bestand)": "Verdi (aktuelt bestand)",
  "Wert pro Dram": "Verdi per dram",
  "Wert-Metaebene": "Verdimetanivå",
  "Whisky bearbeiten": "Rediger whisky",
  "Whisky hinzufügen": "Legg til whisky",
  "Whisky(s) getrunken": "whisky(er) drukket",
  "WhiskyDB — Sammlung": "WhiskyDB — Samling",
  "Whiskybase-ID (optional)": "Whiskybase-ID (valgfritt)",
  "Whiskybase-Link (optional)": "Whiskybase-lenkje (valgfritt)",
  "Wie lange offen (Min.)": "Open i (min)",
  "Wieder kaufen": "Kjøp igjen",
  "Wiederkauf": "Gjenkjøp",
  "Wishlist-Übersicht": "Handlelisteoversikt",
  "Währung": "Valuta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Tidsavbrudd — prøv igjen.",
  "Zu kaufen": "Å kjøpe",
  "Zur Sammlung hinzufügen": "Legg til i samlingen",
  "Zur Verkostung springen": "Hopp til smakingen",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia er ikkje tilgjengelig:",
  "aus der Sammlung,": "frå samlingen,",
  "außerhalb)": "utanfor)",
  "davon mit Marktwert": "kvarav med marknadsverdi",
  "endgültig löschen — inklusive aller Exemplare?": "slett permanent — inkludert alle flasker?",
  "falls abweichend von der Destillerie": "viss ulik destilleriet",
  "geöffnet": "opna",
  "geöffnet am": "opna den",
  "keine Flasche": "ingen flaske",
  "leer": "tom",
  "leer seit": "tom siden",
  "nicht torfig": "ikkje røykt",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "ta bildet med kamera-appen din, og velg det deretter i galleriet, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "eller koblei til via https (eksternt URL / Nabu Casa) for direkte opptak.",
  "torfig": "røykt",
  "versiegelt": "forsegla",
  "von": "av",
  "z. B. 16 Year Old": "f.eks. 16 Year Old",
  "z. B. 16, leer bei NAS": "f.eks. 16, tom for NAS",
  "z. B. Bar Le Malt": "f.eks. Bar Le Malt",
  "z. B. Islay": "f.eks. Islay",
  "z. B. Lagavulin": "f.eks. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "f.eks. Lagavulin 16 Years Old",
  "z. B. Schottland": "f.eks. Skottland",
  "z. B. Talisker 18 Years Old": "f.eks. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "f.eks. stueskap",
  "z. B. leicht, mittel, stark": "f.eks. lett, middels, kraftig",
  "z. B. whisky.de": "f.eks. whisky.de",
  "Öffnen": "Opne",
  "Ø": "snitt",
  "Ø gesamt": "Samlet Ø",
  "€/Dram": "kr/dram",
  "✏️ Bearbeiten": "✏️ Rediger",
  "➕ Exemplar hinzufügen": "➕ Legg til flaske",
  "➕ Hinzufügen": "➕ Legg til",
  "⭐ Notizen & Medien": "⭐ Notat & medium",
  "🌍 Herkunft": "🌍 Opphav",
  "🏷️ Klassifikation": "🏷️ Klassifisering",
  "👃 Eigene Notizen": "👃 Egne notat",
  "👃 Verkostung": "👃 Smaking",
  "💰 Persönliche Sammlung": "💰 Personlig samling",
  "📊 Sammlungs-Statistiken": "📊 Samlingsstatistikk",
  "📊 Statistiken": "📊 Statistikk",
  "📥 Beim Anlegen": "📥 Ved opprettelse",
  "📦 Abfüllung": "📦 Tapning",
  "📷 Aufnehmen": "📷 Ta opp",
  "📷 Foto aufnehmen": "📷 Ta bilde",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Søk marknadsverdi & etikett",
  "🔎 Foto wird analysiert…": "🔎 Bildet analyseres…",
  "🔎 Name, Destillerie, Region…": "🔎 Navn, destilleri, region…",
  "🔓 Offizielle Noten aufdecken": "🔓 Avslør offisielle notat",
  "🔗 Externe Referenzen": "🔗 Eksterne referansar",
  "🔬 Eigenschaften": "🔬 Egenskaper",
  "🖼️ Galerie": "🖼️ Galleri",
  "🗑️ Löschen": "🗑️ Slett",
  "🚫 Etikett verwerfen": "🚫 Kast etikett",
  "🛢️ Fassreifung": "🛢️ Fatlagring",
  "🥂 Außerhalb der Sammlung": "🥂 Utenfor samlingen",
  "🥂 Getrunkene": "🥂 Avsluttede",
  "🥂 Verkostung": "🥂 Smaking",
  "🥂 Verkostung bearbeiten": "🥂 Rediger smaking",
  "🥂 Verkostung hinzufügen": "🥂 Legg til smaking",
  "🥂 Verkostungen": "🥂 Smakinger",
  "🥃 Identität": "🥃 Identitet",
  "🥃 Sammlung": "🥃 Samling",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Samling",
},
"fi": {
  "Nur für Administratoren.": "Vain ylläpitäjät.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Liikaa pyyntöjä — odota hetki ja yritä uudelleen.",
  "Bild zu groß (max. 8 MB).": "Kuva on liian suuri (enint. 8 Mt).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Kuvanmuotoa ei tueta (vain PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Hylätäänkö muutokset?",
  "Verwerfen": "Hylkää",  "% verbleibend": "% jäljellä",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Asetukset → Sovellukset → Home Assistant → Käyttöoikeudet → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Käyttökelpoisia kenttiä ei löytynyt.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-avain on virheellinen tai palveluntarjoaja hylkäsi sen.",
  "Abbrechen": "Peruuta",
  "Abfülljahr": "Pullotusvuosi",
  "Abgang": "Jälkimaku",
  "Aktualisieren": "Päivitä",
  "Aktueller geschätzter Wert": "Nykyinen arvioitu arvo",
  "Alkoholgehalt (% vol)": "Alkoholipitoisuus (% vol)",
  "Alle Arten": "Kaikki tyypit",
  "Alle Status": "Kaikki tilat",
  "Alle Typen": "Kaikki tyypit",
  "Alle Verdicts": "Kaikki arviot",
  "Allgemeine Notizen": "Yleiset muistiinpanot",
  "Als leer markieren": "Merkitse tyhjäksi",
  "Alter (Jahre)": "Ikä (vuotta)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analysoi etiketin tekoälyn avulla — tarkista tulokset ennen tallentamista.",
  "Anfangsstatus": "Alkutila",
  "Anlass": "Tilaisuus",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Vastaus katkesi — yritä uudelleen terävämmällä kuvalla.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Tekoälyn vastaus on lukukelvoton — yritä uudelleen.",
  "Anzahl": "Määrä",
  "Art": "Tyyppi",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Kuvasta ei tunnistettu käyttökelpoisia tietoja — täytä käsin.",
  "Aufmachung": "Esillepano",
  "Ausgewählte Felder übernehmen": "Käytä valittuja kenttiä",
  "Bar": "Baari",
  "Barcode": "Viivakoodi",
  "Basis: Kaufpreis": "Peruste: ostohinta",
  "Basis: Marktwert": "Peruste: markkina-arvo",
  "Batch": "Erä",
  "Bei Freunden": "Ystävien luona",
  "Bereits gepflegt — nichts zu ergänzen.": "Jo ylläpidetty — ei lisättävää.",
  "Beste zuerst": "Parhaat ensin",
  "Bewertung": "Arvio",
  "Bewertung (/5)": "Arvio (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Siihen asti gallerian kautta kulkeva tapa toimii.",
  "Datum": "Päivämäärä",
  "Datum unbekannt": "Päivämäärä tuntematon",
  "Der Name des Whiskys ist erforderlich.": "Viskin nimi on pakollinen.",
  "Destillationsjahr": "Tislausvuosi",
  "Destillerie": "Tislaamo",
  "Destillerien": "Tislaamot",
  "Diese Verkostung löschen": "Poista tämä maistelu",
  "Diese Verkostung löschen?": "Poista tämä maistelu?",
  "Dieses Exemplar entfernen?": "Poista tämä pullo?",
  "Differenz (Markt − Kauf)": " Erotus (markkina − osto)",
  "Durchschnittsalter (Jahre)": "Keskimääräinen ikä (vuotta)",
  "Edition": "Edition",
  "Eigene Flasche": "Oma pullo",
  "Einträge": "Merkinnät",
  "Einträge,": "merkintää,",
  "Einträgen angezeigt (": "merkintää näytetään (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Osapisteet (0–5, 0,25 välein)",
  "Enddatum unbekannt": "Päättymispäivä tuntematon",
  "Entfernen": "Poista",
  "Entscheidung vom": "Päätös, päiväys",
  "Ergebnisse der Erkennung": "Tunnistuksen tulokset",
  "Etikett": "Etiketti",
  "Etikett verwerfen?": "Hylätäänkö etikettikuva?",
  "Etikettenfoto (URL)": "Etikettikuva (URL)",
  "Expression / Cuvée": "Edustus / cuvée",
  "Externe ID": "Ulkoinen tunniste",
  "Externer Link": "Ulkoinen linkki",
  "Fassnummer": "Tynnyrinumero",
  "Fasstyp": "Tynnyrityyppi",
  "Fehler:": "Virhe:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "kenttä(t) tunnistettu ja otettu automaattisesti käyttöön — tarkista ja tallenna.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "kenttä(t) otettu käyttöön — tarkista ja tallenna.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Kentät siirtyvät automaattisesti alla olevaan lomakkeeseen (paitsi jo käsin täytetyt) — säädä valintaruudut ja napsauta sitten ”Käytä”. Mitään ei tallenneta, ennen kuin lähetät lomakkeen.",
  "Festival": "Festivaali",
  "Finish (Cask Finish)": "Viimeistely (tynnyri finish)",
  "Flasche": "Pullo",
  "Flaschen": "Pullot",
  "Flaschen)": "pulloa)",
  "Flaschennummer": "Pullonumero",
  "Foto (URL)": "Kuva (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Kuva galleriasta: Suora kameran käyttö on mahdollista vain suojattujen ",
  "Foto konnte nicht gelesen werden.": "Kuvaa ei voitu lukea.",
  "Foto leer oder unlesbar.": "Kuva on tyhjä tai lukukelvoton.",
  "Füllstand": "Täyttöaste",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Vain maistetulle viskille (baari, ystävien luona, maistelu) — lisäämättä sitä kokoelmaan.",
  "Gaumen": "Maku",
  "Gesamtkonfidenz:": "Kokonaisvarmuus:",
  "Gesamtzahl produzierter Flaschen": "Tuotettujen pullojen kokonaismäärä",
  "Geschmack": "Maku",
  "Gesellschaft": "Seura",
  "Geöffnet": "Avattu",
  "Glas": "Lasi",
  "Hinzufügen": "Lisää",
  "Hoch": "Korkea",
  "Ja": "Kyllä",
  "Jahre": "vuotta",
  "KI-Dienst momentan nicht erreichbar.": "Tekoälypalvelu ei ole tällä hetkellä käytettävissä.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Kameran käyttö evätty — tarkista Home Assistant -sovelluksen käyttöoikeudet ",
  "Kaufdatum": "Ostopäivä",
  "Kaufort": "Ostopaikka",
  "Kaufpreis": "Ostohinta",
  "Kaufwert (Bestand)": "Ostoarvo (varasto)",
  "Kaufwert": "Ostosarvo",
  "Voll": "Täysi",
  "Angebrochen": "Avattu",
  "Bestand": "Varasto",
  "Gesamt": "Yhteensä",
  "mit Kaufpreis": "ostohinnalla",
  "Kein Bild hinterlegt": "Kuvaa ei tallennettu",
  "Kein Exemplar.": "Ei pulloa.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Tekoälyn API-avainta ei ole määritetty — aseta se integraation asetuksissa tai syötä tiedot käsin.",
  "Kein Modell mit diesem API-Key erreichbar.": "Mikään malli ei ole tavoitettavissa tällä API-avaimella.",
  "Keine Einträge entsprechen diesen Filtern.": "Mikään merkintä ei vastaa näitä suodattimia.",
  "Keine Verknüpfung": "Ei yhteyttä",
  "Kommentar": "Kommentti",
  "Komplexität": "Monimutkaisuus",
  "Kühlfiltration": "Kylmäsuodatus",
  "Laden": "Kauppa",
  "Lagerort": "Säilytyspaikka",
  "Land": "Maa",
  "Leer": "Tyhjä",
  "Leer seit": "Tyhjä alkaen",
  "Lieblinge": "Suosikit",
  "Lieblingsflasche": "Lempipullo",
  "Limitierte Edition": "Rajoitettu edition",
  "Marke": "Merkki",
  "Marktwert (Bestand)": "Markkina-arvo (varasto)",
  "Marktwert (Fachhandelspreis)": "Markkina-arvo (kauppahinta)",
  "Marktwert-Datum": "Markkina-arvon päiväys",
  "Marktwert-Quelle": "Markkina-arvon lähde",
  "Mittel": "Keski",
  "Nach Destillerie": "Tislaamoittain",
  "Nach Land": "Maittain",
  "Nach Region": "Alueittain",
  "Nach Typ": "Tyypeittäin",
  "Name *": "Nimi *",
  "Nase": "Tuoksu",
  "Natürliche Farbe": "Luonnollinen väri",
  "Nein": "Ei",
  "Neueste zuerst": "Uusimmat ensin",
  "Nicht angegeben": "Ei määritetty",
  "Nicht einsortiert": "Ei sijoitettu hyllyyn",
  "Nie wieder": "Ei koskaan",
  "Niedrig": "Matala",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Ei viskiä vielä — napsauta ➕ Lisää aloittaaksesi kokoelmasi.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Ei maisteluja vielä — lisää sellainen kohdasta \"🥂 Maistelu\".",
  "Noch keine geleerten Flaschen oder Samples.": "Ei tyhjentyneitä pulloja tai näytteitä vielä.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Ei loppuun juotuja viskejä vielä — merkitse pullo tyhjäksi tai lisää maistelu kokoelman ulkopuolelle.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Vain hinnalla X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Vain tyhjät kentät täytetään; ostohinta pysyy koskemattomana.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Vain tavalliset kauppahinnat markkina-arvoksi (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — ei tarjous- tai portaalialennushintoja.",
  "Offizielle Bewertung (/5)": "Virallinen arvio (/5)",
  "Offizielle/externe Noten": "Viralliset/ulkoiset merkinnät",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Viralliset/ulkoiset merkinnät (sokko — näkyvissä vasta paljastuksen jälkeen)",
  "Ort der Verkostung": "Maistelupaikka",
  "Persönliche Anmerkungen": "Henkilökohtaiset muistiinpanot",
  "Persönliche Bewertung (/5)": "Henkilökohtainen arvio (/5)",
  "Phenole (ppm)": "Fenolit (ppm)",
  "Platz": "Paikka",
  "Preislimit (€)": "Hintaraja (€)",
  "Recherche fehlgeschlagen:": "Tutkimus epäonnistui:",
  "Recherche läuft…": "Tutkimus käynnissä…",
  "Regal": "Hylly",
  "Region": "Alue",
  "Reifungsdauer (Jahre)": "Kypsytys (vuotta)",
  "Reifungsübersicht": "Kypsytyksen yhteenveto",
  "Sample": "Näyte",
  "Schließen": "Sulje",
  "Sonstiges": "Muu",
  "Speichern": "Tallenna",
  "Standort der Destillerie": "Tislaamon sijainti",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Tekoälypalvelun päiväraja ylitetty — yritä huomenna uudelleen tai syötä tiedot käsin.",
  "Torfig": "Turveistettu",
  "Torfigkeit": "Turpeisuus",
  "Typ": "Tyyppi",
  "Unabhängige Abfüllung": "Itsenäinen pullotus",
  "Unabhängiger Abfüller": "Itsenäinen pullottaja",
  "Unbekannt": "Tuntematon",
  "Unbekannter Fehler.": "Tuntematon virhe.",
  "Ungültiger Füllstand (0 bis 100).": "Virheellinen täyttöaste (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "yhteydet (https). Tämä ei ole WhiskyDB:n virhe — ",
  "Verknüpft mit": "Yhdistetty kohteeseen",
  "Verknüpfung zur Sammlung": "Yhdistä kokoelmaan",
  "Verkostet am": "Maisteltu",
  "Verkostung": "Maistelu",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Maistelu omana tapahtumanaan — yhdistettynä kokoelman pulloon tai vapaana (näyte, baari, toisen pullo).",
  "Verkostungen": "maistelut",
  "Versiegelt": "Sinetöity",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Hallinnoi viskikokoelmaasi: yksityiskohtaiset tietueet, tekoälykuvantunnistus, tilastot.",
  "Volumen (ml)": "Tilavuus (ml)",
  "Wasser dazu": "Lisätty vesi",
  "Wert (aktueller Bestand)": "Arvo (nykyinen varasto)",
  "Wert pro Dram": "Arvo / dram",
  "Wert-Metaebene": "Arvon metataso",
  "Whisky bearbeiten": "Muokkaa viskiä",
  "Whisky hinzufügen": "Lisää viski",
  "Whisky(s) getrunken": "viskiä juotu",
  "WhiskyDB — Sammlung": "WhiskyDB — Kokoelma",
  "Whiskybase-ID (optional)": "Whiskybase-tunniste (valinnainen)",
  "Whiskybase-Link (optional)": "Whiskybase-linkki (valinnainen)",
  "Wie lange offen (Min.)": "Auki (min)",
  "Wieder kaufen": "Osta uudelleen",
  "Wiederkauf": "Uudelleenosto",
  "Wishlist-Übersicht": "Haluamani-lista",
  "Währung": "Valuutta",
  "Zeitüberschreitung — bitte erneut versuchen.": "Aikakatkaisu — yritä uudelleen.",
  "Zu kaufen": "Ostettavat",
  "Zur Sammlung hinzufügen": "Lisää kokoelmaan",
  "Zur Verkostung springen": "Siirry maisteluun",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia ei käytettävissä:",
  "aus der Sammlung,": "kokoelmasta,",
  "außerhalb)": "ulkopuolella)",
  "davon mit Marktwert": "joista markkina-arvo",
  "endgültig löschen — inklusive aller Exemplare?": "poista lopullisesti — kaikki pullot mukaan lukien?",
  "falls abweichend von der Destillerie": "jos eri kuin tislaamo",
  "geöffnet": "avattu",
  "geöffnet am": "avattu",
  "keine Flasche": "ei pulloa",
  "leer": "tyhjä",
  "leer seit": "tyhjä alkaen",
  "nicht torfig": "ei turveistettu",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "ota kuva kamerasovelluksellasi ja valitse se sitten galleriassa, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "tai yhdistä https:n kautta (ulkoinen URL / Nabu Casa) suoraan kuvaukseen.",
  "torfig": "turveistettu",
  "versiegelt": "sinetöity",
  "von": "/",
  "z. B. 16 Year Old": "esim. 16 Year Old",
  "z. B. 16, leer bei NAS": "esim. 16, tyhjä NAS:lle",
  "z. B. Bar Le Malt": "esim. Bar Le Malt",
  "z. B. Islay": "esim. Islay",
  "z. B. Lagavulin": "esim. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "esim. Lagavulin 16 Years Old",
  "z. B. Schottland": "esim. Skotlanti",
  "z. B. Talisker 18 Years Old": "esim. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "esim. olohuoneen kaappi",
  "z. B. leicht, mittel, stark": "esim. kevyt, keski, voimakas",
  "z. B. whisky.de": "esim. whisky.de",
  "Öffnen": "Avaa",
  "Ø": "ka.",
  "Ø gesamt": "Kokonaiskeskiarvo",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Muokkaa",
  "➕ Exemplar hinzufügen": "➕ Lisää pullo",
  "➕ Hinzufügen": "➕ Lisää",
  "⭐ Notizen & Medien": "⭐ Muistiinpanot & media",
  "🌍 Herkunft": "🌍 Alkuperä",
  "🏷️ Klassifikation": "🏷️ Luokittelu",
  "👃 Eigene Notizen": "👃 Omat muistiinpanot",
  "👃 Verkostung": "👃 Maistelu",
  "💰 Persönliche Sammlung": "💰 Henkilökohtainen kokoelma",
  "📊 Sammlungs-Statistiken": "📊 Kokoelman tilastot",
  "📊 Statistiken": "📊 Tilastot",
  "📥 Beim Anlegen": "📥 Luonnin yhteydessä",
  "📦 Abfüllung": "📦 Pullotus",
  "📷 Aufnehmen": "📷 Tallenna",
  "📷 Foto aufnehmen": "📷 Ota kuva",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Tutki markkina-arvo & etiketti",
  "🔎 Foto wird analysiert…": "🔎 Kuvaa analysoidaan…",
  "🔎 Name, Destillerie, Region…": "🔎 Nimi, tislaamo, alue…",
  "🔓 Offizielle Noten aufdecken": "🔓 Paljasta viralliset merkinnät",
  "🔗 Externe Referenzen": "🔗 Ulkoiset viittaukset",
  "🔬 Eigenschaften": "🔬 Ominaisuudet",
  "🖼️ Galerie": "🖼️ Galleria",
  "🗑️ Löschen": "🗑️ Poista",
  "🚫 Etikett verwerfen": "🚫 Hylkää etiketti",
  "🛢️ Fassreifung": "🛢️ Tynnyrikypsytys",
  "🥂 Außerhalb der Sammlung": "🥂 Kokoelman ulkopuolella",
  "🥂 Getrunkene": "🥂 Loppuneet",
  "🥂 Verkostung": "🥂 Maistelu",
  "🥂 Verkostung bearbeiten": "🥂 Muokkaa maistelua",
  "🥂 Verkostung hinzufügen": "🥂 Lisää maistelu",
  "🥂 Verkostungen": "🥂 Maistelut",
  "🥃 Identität": "🥃 Identiteetti",
  "🥃 Sammlung": "🥃 Kokoelma",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Kokoelma",
},
"tr": {
  "Nur für Administratoren.": "Yalnızca yöneticiler.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Çok fazla istek — lütfen kısa bir süre bekleyip tekrar deneyin.",
  "Bild zu groß (max. 8 MB).": "Görsel çok büyük (maks. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Desteklenmeyen görsel formatı (yalnızca PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Değişiklikler yok sayılsın mı?",
  "Verwerfen": "Yok say",  "% verbleibend": "% kaldı",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Ayarlar → Uygulamalar → Home Assistant → İzinler → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Kullanılabilir alan yok.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API anahtarı geçersiz veya sağlayıcı tarafından reddedildi.",
  "Abbrechen": "İptal",
  "Abfülljahr": "Şişeleme yılı",
  "Abgang": "Finish",
  "Aktualisieren": "Güncelle",
  "Aktueller geschätzter Wert": "Güncel tahmini değer",
  "Alkoholgehalt (% vol)": "Alkol oranı (% hacmen)",
  "Alle Arten": "Tüm türler",
  "Alle Status": "Tüm durumlar",
  "Alle Typen": "Tüm türler",
  "Alle Verdicts": "Tüm kararlar",
  "Allgemeine Notizen": "Genel notlar",
  "Als leer markieren": "Boş olarak işaretle",
  "Alter (Jahre)": "Yaş (yıl)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Etiketi AI ile analiz eder — kaydetmeden önce sonuçları kontrol edin.",
  "Anfangsstatus": "Başlangıç durumu",
  "Anlass": "Durum",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Yanıt kesildi — lütfen daha keskin bir fotoğrafla tekrar deneyin.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "AI yanıtı okunamıyor — lütfen tekrar deneyin.",
  "Anzahl": "Adet",
  "Art": "Tür",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Fotoğrafta kullanılabilir bilgi algılanamadı — lütfen elle girin.",
  "Aufmachung": "Sunum",
  "Ausgewählte Felder übernehmen": "Seçili alanları uygula",
  "Bar": "Bar",
  "Barcode": "Barkod",
  "Basis: Kaufpreis": "Temel: satın alma fiyatı",
  "Basis: Marktwert": "Temel: piyasa değeri",
  "Batch": "Parti",
  "Bei Freunden": "Arkadaşlarda",
  "Bereits gepflegt — nichts zu ergänzen.": "Zaten bakımı yapılmış — eklenecek bir şey yok.",
  "Beste zuerst": "En iyiler önce",
  "Bewertung": "Değerlendirme",
  "Bewertung (/5)": "Değerlendirme (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "O zamana kadar galeri üzerinden giden yol çalışır.",
  "Datum": "Tarih",
  "Datum unbekannt": "Tarih bilinmiyor",
  "Der Name des Whiskys ist erforderlich.": "Viski adı zorunludur.",
  "Destillationsjahr": "Damıtım yılı",
  "Destillerie": "Damıtım evi",
  "Destillerien": "Damıtım evleri",
  "Diese Verkostung löschen": "Bu tadımı sil",
  "Diese Verkostung löschen?": "Bu tadım silinsin mi?",
  "Dieses Exemplar entfernen?": "Bu şişe kaldırılsın mı?",
  "Differenz (Markt − Kauf)": "Fark (piyasa − alım)",
  "Durchschnittsalter (Jahre)": "Ortalama yaş (yıl)",
  "Edition": "Edisyon",
  "Eigene Flasche": "Kendi şişem",
  "Einträge": "Kayıtlar",
  "Einträge,": "kayıt,",
  "Einträgen angezeigt (": "kayıt gösteriliyor (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Alt puanlar (0–5, 0,25 adım)",
  "Enddatum unbekannt": "Bitiş tarihi bilinmiyor",
  "Entfernen": "Kaldır",
  "Entscheidung vom": "Karar tarihi",
  "Ergebnisse der Erkennung": "Tanıma sonuçları",
  "Etikett": "Etiket",
  "Etikett verwerfen?": "Etiket görseli ıskartaya çıkarılsın mı?",
  "Etikettenfoto (URL)": "Etiket fotoğrafı (URL)",
  "Expression / Cuvée": "İfade / cuvée",
  "Externe ID": "Harici kimlik",
  "Externer Link": "Harici bağlantı",
  "Fassnummer": "Fıçı numarası",
  "Fasstyp": "Fıçı türü",
  "Fehler:": "Hata:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "alan(lar) tanındı ve otomatik uygulandı — lütfen kontrol edip kaydedin.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "alan(lar) uygulandı — lütfen kontrol edip kaydedin.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Alanlar otomatik olarak aşağıdaki forma aktarılır (zaten elle doldurulanlar hariç) — onay kutularını ayarlayın, sonra \"Uygula\"ya tıklayın. Formu gönderene kadar hiçbir şey kaydedilmez.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (fıçı finish)",
  "Flasche": "Şişe",
  "Flaschen": "Şişeler",
  "Flaschen)": "şişe)",
  "Flaschennummer": "Şişe numarası",
  "Foto (URL)": "Fotoğraf (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Galeriden fotoğraf: Doğrudan kamera erişimi yalnızca güvenli ",
  "Foto konnte nicht gelesen werden.": "Fotoğraf okunamadı.",
  "Foto leer oder unlesbar.": "Fotoğraf boş veya okunamıyor.",
  "Füllstand": "Doluluk seviyesi",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Yalnızca tadına baktığınız bir viski için (bar, arkadaşlar, tadım) — koleksiyona eklemeden.",
  "Gaumen": "Damak",
  "Gesamtkonfidenz:": "Toplam güven:",
  "Gesamtzahl produzierter Flaschen": "Üretilen toplam şişe sayısı",
  "Geschmack": "Tat",
  "Gesellschaft": "Şirket",
  "Geöffnet": "Açık",
  "Glas": "Bardak",
  "Hinzufügen": "Ekle",
  "Hoch": "Yüksek",
  "Ja": "Evet",
  "Jahre": "yıl",
  "KI-Dienst momentan nicht erreichbar.": "AI servisi şu anda kullanılamıyor.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Kamera erişimi reddedildi — Home Assistant uygulamasının izinlerini kontrol edin ",
  "Kaufdatum": "Satın alma tarihi",
  "Kaufort": "Satın alma yeri",
  "Kaufpreis": "Satın alma fiyatı",
  "Kaufwert (Bestand)": "Alım değeri (stok)",
  "Kaufwert": "Alış değeri",
  "Voll": "Dolu",
  "Angebrochen": "Açılmış",
  "Bestand": "Stok",
  "Gesamt": "Toplam",
  "mit Kaufpreis": "alış fiyatıyla",
  "Kein Bild hinterlegt": "Görsel saklanmadı",
  "Kein Exemplar.": "Şişe yok.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "AI API anahtarı yapılandırılmamış — entegrasyon ayarlarında tanımlayın veya verileri elle girin.",
  "Kein Modell mit diesem API-Key erreichbar.": "Bu API anahtarıyla erişilebilen model yok.",
  "Keine Einträge entsprechen diesen Filtern.": "Bu filtrelere uyan kayıt yok.",
  "Keine Verknüpfung": "Bağlantı yok",
  "Kommentar": "Yorum",
  "Komplexität": "Karmaşıklık",
  "Kühlfiltration": "Soğuk filtreleme",
  "Laden": "Mağaza",
  "Lagerort": "Depolama konumu",
  "Land": "Ülke",
  "Leer": "Boş",
  "Leer seit": "Boş:",
  "Lieblinge": "Favoriler",
  "Lieblingsflasche": "Favori şişe",
  "Limitierte Edition": "Sınırlı edisyon",
  "Marke": "Marka",
  "Marktwert (Bestand)": "Piyasa değeri (stok)",
  "Marktwert (Fachhandelspreis)": "Piyasa değeri (perakende fiyat)",
  "Marktwert-Datum": "Piyasa değeri tarihi",
  "Marktwert-Quelle": "Piyasa değeri kaynağı",
  "Mittel": "Orta",
  "Nach Destillerie": "Damıtım evine göre",
  "Nach Land": "Ülkeye göre",
  "Nach Region": "Bölgeye göre",
  "Nach Typ": "Türe göre",
  "Name *": "Ad *",
  "Nase": "Burun",
  "Natürliche Farbe": "Doğal renk",
  "Nein": "Hayır",
  "Neueste zuerst": "En yeniler önce",
  "Nicht angegeben": "Belirtilmemiş",
  "Nicht einsortiert": "Rafa yerleştirilmemiş",
  "Nie wieder": "Asla tekrar",
  "Niedrig": "Düşük",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Henüz viski yok — koleksiyonunuza başlamak için ➕ Ekle'ye tıklayın.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Henüz tadım yok — \"🥂 Tadım\" üzerinden bir tane oluşturun.",
  "Noch keine geleerten Flaschen oder Samples.": "Henüz boşalmış şişe veya numune yok.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Henüz bitmiş viski yok — bir şişeyi boş olarak işaretleyin veya koleksiyon dışı bir tadım ekleyin.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Yalnızca X fiyatında",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Yalnızca boş alanlar doldurulur; satın alma fiyatına dokunulmaz.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Piyasa değeri olarak yalnızca normal perakende fiyatları (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — kampanya veya portal dip fiyatları yok.",
  "Offizielle Bewertung (/5)": "Resmi değerlendirme (/5)",
  "Offizielle/externe Noten": "Resmi/harici notlar",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Resmi/harici notlar (kör — yalnızca açığa çıkarıldıktan sonra görünür)",
  "Ort der Verkostung": "Tadım yeri",
  "Persönliche Anmerkungen": "Kişisel notlar",
  "Persönliche Bewertung (/5)": "Kişisel değerlendirme (/5)",
  "Phenole (ppm)": "Fenoller (ppm)",
  "Platz": "Yuva",
  "Preislimit (€)": "Fiyat limiti (€)",
  "Recherche fehlgeschlagen:": "Araştırma başarısız:",
  "Recherche läuft…": "Araştırma devam ediyor…",
  "Regal": "Raf",
  "Region": "Bölge",
  "Reifungsdauer (Jahre)": "Olgunlaşma (yıl)",
  "Reifungsübersicht": "Olgunlaşma özeti",
  "Sample": "Numune",
  "Schließen": "Kapat",
  "Sonstiges": "Diğer",
  "Speichern": "Kaydet",
  "Standort der Destillerie": "Damıtım evinin konumu",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "AI sağlayıcısının günlük limiti aşıldı — yarın tekrar deneyin veya verileri elle girin.",
  "Torfig": "Turbalı",
  "Torfigkeit": "Turbalık",
  "Typ": "Tür",
  "Unabhängige Abfüllung": "Bağımsız şişeleme",
  "Unabhängiger Abfüller": "Bağımsız şişeleyicisi",
  "Unbekannt": "Bilinmiyor",
  "Unbekannter Fehler.": "Bilinmeyen hata.",
  "Ungültiger Füllstand (0 bis 100).": "Geçersiz doluluk seviyesi (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "bağlantılar (https) üzerinden. Bu bir WhiskyDB hatası değil — ",
  "Verknüpft mit": "Bağlı olduğu",
  "Verknüpfung zur Sammlung": "Koleksiyona bağla",
  "Verkostet am": "Tadım tarihi",
  "Verkostung": "Tadım",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Kendi başına bir olay olarak tadım — bir koleksiyon şişesine bağlı veya serbest (numune, bar, başkasının şişesi).",
  "Verkostungen": "tadımlar",
  "Versiegelt": "Mühürlü",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Viski koleksiyonunuzu yönetin: ayrıntılı kayıtlar, AI ile fotoğraf tanıma, istatistikler.",
  "Volumen (ml)": "Hacim (ml)",
  "Wasser dazu": "Eklenen su",
  "Wert (aktueller Bestand)": "Değer (mevcut stok)",
  "Wert pro Dram": "Dram başına değer",
  "Wert-Metaebene": "Değer meta düzeyi",
  "Whisky bearbeiten": "Viskiyi düzenle",
  "Whisky hinzufügen": "Viski ekle",
  "Whisky(s) getrunken": "içilen viski",
  "WhiskyDB — Sammlung": "WhiskyDB — Koleksiyon",
  "Whiskybase-ID (optional)": "Whiskybase kimliği (isteğe bağlı)",
  "Whiskybase-Link (optional)": "Whiskybase bağlantısı (isteğe bağlı)",
  "Wie lange offen (Min.)": "Açık kalma süresi (dk)",
  "Wieder kaufen": "Tekrar al",
  "Wiederkauf": "Yeniden alım",
  "Wishlist-Übersicht": "Alım listesi özeti",
  "Währung": "Para birimi",
  "Zeitüberschreitung — bitte erneut versuchen.": "Zaman aşımı — lütfen tekrar deneyin.",
  "Zu kaufen": "Alınacaklar",
  "Zur Sammlung hinzufügen": "Koleksiyona ekle",
  "Zur Verkostung springen": "Tadıma atla",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia kullanılamıyor:",
  "aus der Sammlung,": "koleksiyondan,",
  "außerhalb)": "dışında)",
  "davon mit Marktwert": "piyasa değerli olan",
  "endgültig löschen — inklusive aller Exemplare?": "kalıcı olarak sil — tüm şişeler dahil mi?",
  "falls abweichend von der Destillerie": "damıtım evinden farklıysa",
  "geöffnet": "açık",
  "geöffnet am": "açılış tarihi",
  "keine Flasche": "şişe yok",
  "leer": "boş",
  "leer seit": "boş:",
  "nicht torfig": "turbasız",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "fotoğrafı kamera uygulamanızla çekin ve ardından galeriden seçin, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "veya doğrudan çekim için https üzerinden bağlanın (harici URL / Nabu Casa).",
  "torfig": "turbalı",
  "versiegelt": "mühürlü",
  "von": "/",
  "z. B. 16 Year Old": "örn. 16 Year Old",
  "z. B. 16, leer bei NAS": "örn. 16, NAS için boş",
  "z. B. Bar Le Malt": "örn. Bar Le Malt",
  "z. B. Islay": "örn. Islay",
  "z. B. Lagavulin": "örn. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "örn. Lagavulin 16 Years Old",
  "z. B. Schottland": "örn. İskoçya",
  "z. B. Talisker 18 Years Old": "örn. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "örn. salon dolabı",
  "z. B. leicht, mittel, stark": "örn. hafif, orta, güçlü",
  "z. B. whisky.de": "örn. whisky.de",
  "Öffnen": "Aç",
  "Ø": "ort.",
  "Ø gesamt": "Genel ort.",
  "€/Dram": "₺/dram",
  "✏️ Bearbeiten": "✏️ Düzenle",
  "➕ Exemplar hinzufügen": "➕ Şişe ekle",
  "➕ Hinzufügen": "➕ Ekle",
  "⭐ Notizen & Medien": "⭐ Notlar & medya",
  "🌍 Herkunft": "🌍 Köken",
  "🏷️ Klassifikation": "🏷️ Sınıflandırma",
  "👃 Eigene Notizen": "👃 Kendi notlarınız",
  "👃 Verkostung": "👃 Tadım",
  "💰 Persönliche Sammlung": "💰 Kişisel koleksiyon",
  "📊 Sammlungs-Statistiken": "📊 Koleksiyon istatistikleri",
  "📊 Statistiken": "📊 İstatistikler",
  "📥 Beim Anlegen": "📥 Oluştururken",
  "📦 Abfüllung": "📦 Şişeleme",
  "📷 Aufnehmen": "📷 Çek",
  "📷 Foto aufnehmen": "📷 Fotoğraf çek",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Piyasa değerini ve etiketi araştır",
  "🔎 Foto wird analysiert…": "🔎 Fotoğraf analiz ediliyor…",
  "🔎 Name, Destillerie, Region…": "🔎 Ad, damıtım evi, bölge…",
  "🔓 Offizielle Noten aufdecken": "🔓 Resmi notları açığa çıkar",
  "🔗 Externe Referenzen": "🔗 Harici referanslar",
  "🔬 Eigenschaften": "🔬 Özellikler",
  "🖼️ Galerie": "🖼️ Galeri",
  "🗑️ Löschen": "🗑️ Sil",
  "🚫 Etikett verwerfen": "🚫 Etiketi ıskartaya çıkar",
  "🛢️ Fassreifung": "🛢️ Fıçı olgunlaşması",
  "🥂 Außerhalb der Sammlung": "🥂 Koleksiyon dışı",
  "🥂 Getrunkene": "🥂 Bitmiş",
  "🥂 Verkostung": "🥂 Tadım",
  "🥂 Verkostung bearbeiten": "🥂 Tadımı düzenle",
  "🥂 Verkostung hinzufügen": "🥂 Tadım ekle",
  "🥂 Verkostungen": "🥂 Tadımlar",
  "🥃 Identität": "🥃 Kimlik",
  "🥃 Sammlung": "🥃 Koleksiyon",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Koleksiyon",
},
"cs": {
  "Nur für Administratoren.": "Pouze administrátoři.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Příliš mnoho požadavků — chvíli počkejte a zkuste to znovu.",
  "Bild zu groß (max. 8 MB).": "Obrázek je příliš velký (max. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Nepodporovaný formát obrázku (pouze PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Zahodit změny?",
  "Verwerfen": "Zahodit",  "% verbleibend": "% zbývá",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Nastavení → Aplikace → Home Assistant → Oprávnění → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Žádná použitelná pole.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API klíč je neplatný nebo byl poskytovatelem odmítnut.",
  "Abbrechen": "Zrušit",
  "Abfülljahr": "Rok lahvování",
  "Abgang": "Finish",
  "Aktualisieren": "Aktualizovat",
  "Aktueller geschätzter Wert": "Aktuální odhadovaná hodnota",
  "Alkoholgehalt (% vol)": "Obsah alkoholu (% obj.)",
  "Alle Arten": "Všechny typy",
  "Alle Status": "Všechny stavy",
  "Alle Typen": "Všechny typy",
  "Alle Verdicts": "Všechny verdikty",
  "Allgemeine Notizen": "Obecné poznámky",
  "Als leer markieren": "Označit jako prázdné",
  "Alter (Jahre)": "Stáří (roky)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyzuje štítek pomocí AI — před uložením zkontrolujte výsledky.",
  "Anfangsstatus": "Počáteční stav",
  "Anlass": "Příležitost",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Odpověď byla ukončena — zkuste to znovu s ostřejší fotografií.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Odpověď AI je nečitelná — zkuste to znovu.",
  "Anzahl": "Počet",
  "Art": "Typ",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Na fotografii nebyly rozpoznány žádné použitelné informace — doplňte ručně.",
  "Aufmachung": "Prezentace",
  "Ausgewählte Felder übernehmen": "Použít vybraná pole",
  "Bar": "Bar",
  "Barcode": "Čárový kód",
  "Basis: Kaufpreis": "Základ: kupní cena",
  "Basis: Marktwert": "Základ: tržní hodnota",
  "Batch": "Šarže",
  "Bei Freunden": "U přátel",
  "Bereits gepflegt — nichts zu ergänzen.": "Již udržováno — není co doplnit.",
  "Beste zuerst": "Nejlepší první",
  "Bewertung": "Hodnocení",
  "Bewertung (/5)": "Hodnocení (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Do té doby funguje cesta přes galerii.",
  "Datum": "Datum",
  "Datum unbekannt": "Datum neznámé",
  "Der Name des Whiskys ist erforderlich.": "Název whisky je povinný.",
  "Destillationsjahr": "Rok destilace",
  "Destillerie": "Palírna",
  "Destillerien": "Palírny",
  "Diese Verkostung löschen": "Smazat tuto degustaci",
  "Diese Verkostung löschen?": "Smazat tuto degustaci?",
  "Dieses Exemplar entfernen?": "Odebrat tuto lahev?",
  "Differenz (Markt − Kauf)": "Rozdíl (trh − nákup)",
  "Durchschnittsalter (Jahre)": "Průměrné stáří (roky)",
  "Edition": "Edice",
  "Eigene Flasche": "Vlastní lahev",
  "Einträge": "Záznamy",
  "Einträge,": "záznamy,",
  "Einträgen angezeigt (": "zobrazeno záznamů (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Dílčí skóre (0–5, po 0,25)",
  "Enddatum unbekannt": "Datum ukončení neznámé",
  "Entfernen": "Odebrat",
  "Entscheidung vom": "Rozhodnutí ze dne",
  "Ergebnisse der Erkennung": "Výsledky rozpoznání",
  "Etikett": "Štítek",
  "Etikett verwerfen?": "Zahodit obrázek štítku?",
  "Etikettenfoto (URL)": "Foto štítku (URL)",
  "Expression / Cuvée": "Edice / cuvée",
  "Externe ID": "Externí ID",
  "Externer Link": "Externí odkaz",
  "Fassnummer": "Číslo sudu",
  "Fasstyp": "Typ sudu",
  "Fehler:": "Chyba:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "pole rozpoznána a automaticky převzata — zkontrolujte a uložte.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "pole převzata — zkontrolujte a uložte.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Pole se automaticky přenesou do formuláře níže (kromě již ručně vyplněných) — upravte zaškrtávací pole, pak klikněte na „Použít“. Nic se neuloží, dokud formulář neodešlete.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (dřevěný finish)",
  "Flasche": "Lahev",
  "Flaschen": "Lahve",
  "Flaschen)": "lahví)",
  "Flaschennummer": "Číslo lahve",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto z galerie: Přímý přístup k fotoaparátu je možný pouze přes zabezpečené ",
  "Foto konnte nicht gelesen werden.": "Foto nebylo možné přečíst.",
  "Foto leer oder unlesbar.": "Foto je prázdné nebo nečitelné.",
  "Füllstand": "Úroveň naplnění",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Pro whisky, kterou jste pouze ochutnali (bar, u přátel, degustace) — bez přidání do sbírky.",
  "Gaumen": "Chuť",
  "Gesamtkonfidenz:": "Celková spolehlivost:",
  "Gesamtzahl produzierter Flaschen": "Celkový počet vyrobených lahví",
  "Geschmack": "Chuť",
  "Gesellschaft": "Společnost",
  "Geöffnet": "Otevřeno",
  "Glas": "Sklenice",
  "Hinzufügen": "Přidat",
  "Hoch": "Vysoká",
  "Ja": "Ano",
  "Jahre": "roky",
  "KI-Dienst momentan nicht erreichbar.": "Služba AI je momentálně nedostupná.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Přístup k fotoaparátu odepřen — zkontrolujte oprávnění aplikace Home Assistant ",
  "Kaufdatum": "Datum nákupu",
  "Kaufort": "Místo nákupu",
  "Kaufpreis": "Kupní cena",
  "Kaufwert (Bestand)": "Kupní hodnota (zásoba)",
  "Kaufwert": "Pořizovací hodnota",
  "Voll": "Plná",
  "Angebrochen": "Otevřená",
  "Bestand": "Zásoba",
  "Gesamt": "Celkem",
  "mit Kaufpreis": "s kupní cenou",
  "Kein Bild hinterlegt": "Žádný obrázek uložen",
  "Kein Exemplar.": "Žádná lahev.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Není nakonfigurován API klíč AI — nastavte ho v nastavení integrace nebo zadejte data ručně.",
  "Kein Modell mit diesem API-Key erreichbar.": "Žádný model není s tímto API klíčem dostupný.",
  "Keine Einträge entsprechen diesen Filtern.": "Žádné záznamy neodpovídají těmto filtrům.",
  "Keine Verknüpfung": "Žádné propojení",
  "Kommentar": "Komentář",
  "Komplexität": "Komplexita",
  "Kühlfiltration": "Chlazená filtrace",
  "Laden": "Obchod",
  "Lagerort": "Místo uložení",
  "Land": "Země",
  "Leer": "Prázdné",
  "Leer seit": "Prázdné od",
  "Lieblinge": "Oblíbené",
  "Lieblingsflasche": "Oblíbená lahev",
  "Limitierte Edition": "Limitovaná edice",
  "Marke": "Značka",
  "Marktwert (Bestand)": "Tržní hodnota (zásoba)",
  "Marktwert (Fachhandelspreis)": "Tržní hodnota (maloobchodní cena)",
  "Marktwert-Datum": "Datum tržní hodnoty",
  "Marktwert-Quelle": "Zdroj tržní hodnoty",
  "Mittel": "Střední",
  "Nach Destillerie": "Podle palírny",
  "Nach Land": "Podle země",
  "Nach Region": "Podle regionu",
  "Nach Typ": "Podle typu",
  "Name *": "Název *",
  "Nase": "Vůně",
  "Natürliche Farbe": "Přírodní barva",
  "Nein": "Ne",
  "Neueste zuerst": "Nejnovější první",
  "Nicht angegeben": "Neuvedeno",
  "Nicht einsortiert": "Nezařazeno do regálu",
  "Nie wieder": "Už nikdy",
  "Niedrig": "Nízká",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Zatím žádná whisky — klikněte na ➕ Přidat a začněte svou sbírku.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Zatím žádné degustace — vytvořte ji přes „🥂 Degustace“.",
  "Noch keine geleerten Flaschen oder Samples.": "Zatím žádné vyprázdněné lahve ani vzorky.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Zatím žádné dopité whisky — označte lahev jako prázdnou nebo přidejte degustaci mimo sbírku.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Pouze při ceně X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Vyplňují se pouze prázdná pole; kupní cena zůstává nedotčena.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Jako tržní hodnota pouze běžné maloobchodní ceny (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — žádné akční ani portálové dumpingové ceny.",
  "Offizielle Bewertung (/5)": "Oficiální hodnocení (/5)",
  "Offizielle/externe Noten": "Oficiální/externí poznámky",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Oficiální/externí poznámky (slepé — viditelné až po odhalení)",
  "Ort der Verkostung": "Místo degustace",
  "Persönliche Anmerkungen": "Osobní poznámky",
  "Persönliche Bewertung (/5)": "Osobní hodnocení (/5)",
  "Phenole (ppm)": "Fenoly (ppm)",
  "Platz": "Pozice",
  "Preislimit (€)": "Cenový limit (€)",
  "Recherche fehlgeschlagen:": "Vyhledávání selhalo:",
  "Recherche läuft…": "Vyhledávání probíhá…",
  "Regal": "Regál",
  "Region": "Region",
  "Reifungsdauer (Jahre)": "Zrání (roky)",
  "Reifungsübersicht": "Přehled zrání",
  "Sample": "Vzorek",
  "Schließen": "Zavřít",
  "Sonstiges": "Jiné",
  "Speichern": "Uložit",
  "Standort der Destillerie": "Poloha palírny",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Denní limit poskytovatele AI byl překročen — zkuste to zítra nebo zadejte data ručně.",
  "Torfig": "Rašelinový",
  "Torfigkeit": "Rašelinovost",
  "Typ": "Typ",
  "Unabhängige Abfüllung": "Nezávislé lahvování",
  "Unabhängiger Abfüller": "Nezávislý lahvovač",
  "Unbekannt": "Neznámé",
  "Unbekannter Fehler.": "Neznámá chyba.",
  "Ungültiger Füllstand (0 bis 100).": "Neplatná úroveň naplnění (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "připojení (https). Toto není chyba WhiskyDB — ",
  "Verknüpft mit": "Propojeno s",
  "Verknüpfung zur Sammlung": "Propojit se sbírkou",
  "Verkostet am": "Degustováno dne",
  "Verkostung": "Degustace",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Degustace jako samostatná událost — propojená s lahví ze sbírky nebo volná (vzorek, bar, cizí lahev).",
  "Verkostungen": "degustace",
  "Versiegelt": "Zapečetěno",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Spravujte svou sbírku whisky: podrobné záznamy, rozpoznávání fotek pomocí AI, statistiky.",
  "Volumen (ml)": "Objem (ml)",
  "Wasser dazu": "Přidaná voda",
  "Wert (aktueller Bestand)": "Hodnota (aktuální zásoba)",
  "Wert pro Dram": "Hodnota za dram",
  "Wert-Metaebene": "Metaúroveň hodnoty",
  "Whisky bearbeiten": "Upravit whisky",
  "Whisky hinzufügen": "Přidat whisky",
  "Whisky(s) getrunken": "whisky vypito",
  "WhiskyDB — Sammlung": "WhiskyDB — Sbírka",
  "Whiskybase-ID (optional)": "Whiskybase ID (volitelné)",
  "Whiskybase-Link (optional)": "Whiskybase odkaz (volitelný)",
  "Wie lange offen (Min.)": "Otevřeno (min)",
  "Wieder kaufen": "Koupit znovu",
  "Wiederkauf": "Opětovný nákup",
  "Wishlist-Übersicht": "Přehled přání",
  "Währung": "Měna",
  "Zeitüberschreitung — bitte erneut versuchen.": "Časový limit vypršel — zkuste to znovu.",
  "Zu kaufen": "Ke koupi",
  "Zur Sammlung hinzufügen": "Přidat do sbírky",
  "Zur Verkostung springen": "Přejít na degustaci",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia není k dispozici:",
  "aus der Sammlung,": "ze sbírky,",
  "außerhalb)": "mimo)",
  "davon mit Marktwert": "z toho s tržní hodnotou",
  "endgültig löschen — inklusive aller Exemplare?": "trvale smazat — včetně všech lahví?",
  "falls abweichend von der Destillerie": "pokud se liší od palírny",
  "geöffnet": "otevřeno",
  "geöffnet am": "otevřeno dne",
  "keine Flasche": "žádná lahev",
  "leer": "prázdné",
  "leer seit": "prázdné od",
  "nicht torfig": "nerašelinový",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "vyfoťte fotoaparátem telefonu a pak ho vyberte v galerii, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "nebo se připojte přes https (externí URL / Nabu Casa) pro přímé focení.",
  "torfig": "rašelinový",
  "versiegelt": "zapečetěno",
  "von": "z",
  "z. B. 16 Year Old": "např. 16 Year Old",
  "z. B. 16, leer bei NAS": "např. 16, prázdné pro NAS",
  "z. B. Bar Le Malt": "např. Bar Le Malt",
  "z. B. Islay": "např. Islay",
  "z. B. Lagavulin": "např. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "např. Lagavulin 16 Years Old",
  "z. B. Schottland": "např. Skotsko",
  "z. B. Talisker 18 Years Old": "např. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "např. obývací skříň",
  "z. B. leicht, mittel, stark": "např. lehká, střední, silná",
  "z. B. whisky.de": "např. whisky.de",
  "Öffnen": "Otevřít",
  "Ø": "prům.",
  "Ø gesamt": "Celkový prům.",
  "€/Dram": "Kč/dram",
  "✏️ Bearbeiten": "✏️ Upravit",
  "➕ Exemplar hinzufügen": "➕ Přidat lahev",
  "➕ Hinzufügen": "➕ Přidat",
  "⭐ Notizen & Medien": "⭐ Poznámky & média",
  "🌍 Herkunft": "🌍 Původ",
  "🏷️ Klassifikation": "🏷️ Klasifikace",
  "👃 Eigene Notizen": "👃 Vlastní poznámky",
  "👃 Verkostung": "👃 Degustace",
  "💰 Persönliche Sammlung": "💰 Osobní sbírka",
  "📊 Sammlungs-Statistiken": "📊 Statistiky sbírky",
  "📊 Statistiken": "📊 Statistiky",
  "📥 Beim Anlegen": "📥 Při vytváření",
  "📦 Abfüllung": "📦 Lahvování",
  "📷 Aufnehmen": "📷 Pořídit",
  "📷 Foto aufnehmen": "📷 Vyfotit",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Vyhledat tržní hodnotu & štítek",
  "🔎 Foto wird analysiert…": "🔎 Foto se analyzuje…",
  "🔎 Name, Destillerie, Region…": "🔎 Název, palírna, region…",
  "🔓 Offizielle Noten aufdecken": "🔓 Odhalit oficiální poznámky",
  "🔗 Externe Referenzen": "🔗 Externí odkazy",
  "🔬 Eigenschaften": "🔬 Vlastnosti",
  "🖼️ Galerie": "🖼️ Galerie",
  "🗑️ Löschen": "🗑️ Smazat",
  "🚫 Etikett verwerfen": "🚫 Zahodit štítek",
  "🛢️ Fassreifung": "🛢️ Zrání v sudu",
  "🥂 Außerhalb der Sammlung": "🥂 Mimo sbírku",
  "🥂 Getrunkene": "🥂 Dopité",
  "🥂 Verkostung": "🥂 Degustace",
  "🥂 Verkostung bearbeiten": "🥂 Upravit degustaci",
  "🥂 Verkostung hinzufügen": "🥂 Přidat degustaci",
  "🥂 Verkostungen": "🥂 Degustace",
  "🥃 Identität": "🥃 Identita",
  "🥃 Sammlung": "🥃 Sbírka",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Sbírka",
},
"ru": {
  "Nur für Administratoren.": "Только для администраторов.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Слишком много запросов — подождите немного и попробуйте снова.",
  "Bild zu groß (max. 8 MB).": "Изображение слишком большое (макс. 8 МБ).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Неподдерживаемый формат изображения (только PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Отменить изменения?",
  "Verwerfen": "Отменить",  "% verbleibend": "% осталось",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Настройки → Приложения → Home Assistant → Разрешения → Камера). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Нет подходящих полей.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-ключ недействителен или отклонён провайдером.",
  "Abbrechen": "Отмена",
  "Abfülljahr": "Год розлива",
  "Abgang": "Финиш",
  "Aktualisieren": "Обновить",
  "Aktueller geschätzter Wert": "Текущая оценочная стоимость",
  "Alkoholgehalt (% vol)": "Крепость (% об.)",
  "Alle Arten": "Все типы",
  "Alle Status": "Все статусы",
  "Alle Typen": "Все типы",
  "Alle Verdicts": "Все решения",
  "Allgemeine Notizen": "Общие заметки",
  "Als leer markieren": "Отметить пустым",
  "Alter (Jahre)": "Возраст (лет)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Анализирует этикетку с помощью ИИ — проверьте результаты перед сохранением.",
  "Anfangsstatus": "Начальный статус",
  "Anlass": "Повод",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Ответ оборван — попробуйте снова с более чётким фото.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Ответ ИИ нечитаем — попробуйте ещё раз.",
  "Anzahl": "Количество",
  "Art": "Тип",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "На фото не распознано полезной информации — заполните вручную.",
  "Aufmachung": "Оформление",
  "Ausgewählte Felder übernehmen": "Применить выбранные поля",
  "Bar": "Бар",
  "Barcode": "Штрихкод",
  "Basis: Kaufpreis": "Основа: цена покупки",
  "Basis: Marktwert": "Основа: рыночная цена",
  "Batch": "Партия",
  "Bei Freunden": "У друзей",
  "Bereits gepflegt — nichts zu ergänzen.": "Уже поддерживается — нечего добавлять.",
  "Beste zuerst": "Сначала лучшие",
  "Bewertung": "Оценка",
  "Bewertung (/5)": "Оценка (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "До тех пор работает путь через галерею.",
  "Datum": "Дата",
  "Datum unbekannt": "Дата неизвестна",
  "Der Name des Whiskys ist erforderlich.": "Название виски обязательно.",
  "Destillationsjahr": "Год дистилляции",
  "Destillerie": "Винокурня",
  "Destillerien": "Винокурни",
  "Diese Verkostung löschen": "Удалить эту дегустацию",
  "Diese Verkostung löschen?": "Удалить эту дегустацию?",
  "Dieses Exemplar entfernen?": "Удалить эту бутылку?",
  "Differenz (Markt − Kauf)": "Разница (рынок − покупка)",
  "Durchschnittsalter (Jahre)": "Средний возраст (лет)",
  "Edition": "Издание",
  "Eigene Flasche": "Своя бутылка",
  "Einträge": "Записи",
  "Einträge,": "записей,",
  "Einträgen angezeigt (": "показано записей (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Субоценки (0–5, шаг 0,25)",
  "Enddatum unbekannt": "Дата окончания неизвестна",
  "Entfernen": "Удалить",
  "Entscheidung vom": "Решение от",
  "Ergebnisse der Erkennung": "Результаты распознавания",
  "Etikett": "Этикетка",
  "Etikett verwerfen?": "Отклонить изображение этикетки?",
  "Etikettenfoto (URL)": "Фото этикетки (URL)",
  "Expression / Cuvée": "Выражение / кюве",
  "Externe ID": "Внешний ID",
  "Externer Link": "Внешняя ссылка",
  "Fassnummer": "Номер бочки",
  "Fasstyp": "Тип бочки",
  "Fehler:": "Ошибка:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "поле(я) распознаны и применены автоматически — проверьте и сохраните.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "поле(я) применены — проверьте и сохраните.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Поля автоматически подставляются в форму ниже (кроме уже заполненных вручную) — настройте галочки, затем нажмите «Применить». Ничего не сохраняется, пока вы не отправите форму.",
  "Festival": "Фестиваль",
  "Finish (Cask Finish)": "Финиш (бочковой финиш)",
  "Flasche": "Бутылка",
  "Flaschen": "Бутылки",
  "Flaschen)": "бутылок)",
  "Flaschennummer": "Номер бутылки",
  "Foto (URL)": "Фото (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Фото из галереи: прямой доступ к камере возможен только через защищённые ",
  "Foto konnte nicht gelesen werden.": "Не удалось прочитать фото.",
  "Foto leer oder unlesbar.": "Фото пустое или нечитаемое.",
  "Füllstand": "Уровень наполнения",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Для виски, который вы только продегустировали (бар, у друзей, дегустация) — без добавления в коллекцию.",
  "Gaumen": "Вкус",
  "Gesamtkonfidenz:": "Общая уверенность:",
  "Gesamtzahl produzierter Flaschen": "Общее количество выпущенных бутылок",
  "Geschmack": "Вкус",
  "Gesellschaft": "Компания",
  "Geöffnet": "Открыто",
  "Glas": "Бокал",
  "Hinzufügen": "Добавить",
  "Hoch": "Высокая",
  "Ja": "Да",
  "Jahre": "лет",
  "KI-Dienst momentan nicht erreichbar.": "Сервис ИИ сейчас недоступен.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Доступ к камере запрещён — проверьте разрешения приложения Home Assistant ",
  "Kaufdatum": "Дата покупки",
  "Kaufort": "Место покупки",
  "Kaufpreis": "Цена покупки",
  "Kaufwert (Bestand)": "Стоимость покупки (запас)",
  "Kaufwert": "Стоимость покупки",
  "Voll": "Полная",
  "Angebrochen": "Открытая",
  "Bestand": "Запас",
  "Gesamt": "Итого",
  "mit Kaufpreis": "с ценой покупки",
  "Kein Bild hinterlegt": "Нет сохранённого изображения",
  "Kein Exemplar.": "Нет бутылки.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "API-ключ ИИ не настроен — укажите его в настройках интеграции или введите данные вручную.",
  "Kein Modell mit diesem API-Key erreichbar.": "Ни одна модель недоступна с этим API-ключом.",
  "Keine Einträge entsprechen diesen Filtern.": "Нет записей, соответствующих этим фильтрам.",
  "Keine Verknüpfung": "Нет связи",
  "Kommentar": "Комментарий",
  "Komplexität": "Сложность",
  "Kühlfiltration": "Холодная фильтрация",
  "Laden": "Магазин",
  "Lagerort": "Место хранения",
  "Land": "Страна",
  "Leer": "Пусто",
  "Leer seit": "Пусто с",
  "Lieblinge": "Избранное",
  "Lieblingsflasche": "Любимая бутылка",
  "Limitierte Edition": "Лимитированное издание",
  "Marke": "Бренд",
  "Marktwert (Bestand)": "Рыночная стоимость (запас)",
  "Marktwert (Fachhandelspreis)": "Рыночная цена (розница)",
  "Marktwert-Datum": "Дата рыночной цены",
  "Marktwert-Quelle": "Источник рыночной цены",
  "Mittel": "Средняя",
  "Nach Destillerie": "По винокурням",
  "Nach Land": "По странам",
  "Nach Region": "По регионам",
  "Nach Typ": "По типам",
  "Name *": "Название *",
  "Nase": "Аромат",
  "Natürliche Farbe": "Натуральный цвет",
  "Nein": "Нет",
  "Neueste zuerst": "Сначала новые",
  "Nicht angegeben": "Не указано",
  "Nicht einsortiert": "Не размещено на стеллаже",
  "Nie wieder": "Никогда",
  "Niedrig": "Низкий",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Виски пока нет — нажмите ➕ Добавить, чтобы начать коллекцию.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Дегустаций пока нет — создайте через «🥂 Дегустация».",
  "Noch keine geleerten Flaschen oder Samples.": "Пустых бутылок или образцов пока нет.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Выпитых виски пока нет — отметьте бутылку пустой или добавьте дегустацию вне коллекции.",
  "Nosing": "Носинг",
  "Nur bei Preis X": "Только по цене X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Заполняются только пустые поля; цена покупки остаётся нетронутой.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "В качестве рыночной цены только обычные розничные цены (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — без акционных или демпинговых цен порталов.",
  "Offizielle Bewertung (/5)": "Официальная оценка (/5)",
  "Offizielle/externe Noten": "Официальные/внешние заметки",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Официальные/внешние заметки (вслепую — видны только после раскрытия)",
  "Ort der Verkostung": "Место дегустации",
  "Persönliche Anmerkungen": "Личные заметки",
  "Persönliche Bewertung (/5)": "Личная оценка (/5)",
  "Phenole (ppm)": "Фенолы (ppm)",
  "Platz": "Слот",
  "Preislimit (€)": "Лимит цены (€)",
  "Recherche fehlgeschlagen:": "Поиск не удался:",
  "Recherche läuft…": "Идёт поиск…",
  "Regal": "Стеллаж",
  "Region": "Регион",
  "Reifungsdauer (Jahre)": "Созревание (лет)",
  "Reifungsübersicht": "Обзор созревания",
  "Sample": "Образец",
  "Schließen": "Закрыть",
  "Sonstiges": "Другое",
  "Speichern": "Сохранить",
  "Standort der Destillerie": "Расположение винокурни",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Дневной лимит AI-провайдера исчерпан — попробуйте завтра или введите данные вручную.",
  "Torfig": "Торфяной",
  "Torfigkeit": "Торфянистость",
  "Typ": "Тип",
  "Unabhängige Abfüllung": "Независимый розлив",
  "Unabhängiger Abfüller": "Независимый розливщик",
  "Unbekannt": "Неизвестно",
  "Unbekannter Fehler.": "Неизвестная ошибка.",
  "Ungültiger Füllstand (0 bis 100).": "Недопустимый уровень наполнения (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "соединения (https). Это не ошибка WhiskyDB — ",
  "Verknüpft mit": "Связано с",
  "Verknüpfung zur Sammlung": "Связать с коллекцией",
  "Verkostet am": "Дегустация от",
  "Verkostung": "Дегустация",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Дегустация как отдельное событие — связана с бутылкой из коллекции или свободная (образец, бар, чужая бутылка).",
  "Verkostungen": "дегустации",
  "Versiegelt": "Запечатано",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Управление коллекцией виски: подробные записи, распознавание фото с помощью ИИ, статистика.",
  "Volumen (ml)": "Объём (мл)",
  "Wasser dazu": "Добавлена вода",
  "Wert (aktueller Bestand)": "Стоимость (текущий запас)",
  "Wert pro Dram": "Стоимость за dram",
  "Wert-Metaebene": "Метауровень стоимости",
  "Whisky bearbeiten": "Редактировать виски",
  "Whisky hinzufügen": "Добавить виски",
  "Whisky(s) getrunken": "виски выпито",
  "WhiskyDB — Sammlung": "WhiskyDB — Коллекция",
  "Whiskybase-ID (optional)": "Whiskybase ID (необязательно)",
  "Whiskybase-Link (optional)": "Ссылка Whiskybase (необязательно)",
  "Wie lange offen (Min.)": "Открыта (мин)",
  "Wieder kaufen": "Купить снова",
  "Wiederkauf": "Повторная покупка",
  "Wishlist-Übersicht": "Список желаний",
  "Währung": "Валюта",
  "Zeitüberschreitung — bitte erneut versuchen.": "Тайм-аут — попробуйте ещё раз.",
  "Zu kaufen": "К покупке",
  "Zur Sammlung hinzufügen": "Добавить в коллекцию",
  "Zur Verkostung springen": "Перейти к дегустации",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia недоступен:",
  "aus der Sammlung,": "из коллекции,",
  "außerhalb)": "вне)",
  "davon mit Marktwert": "из них с рыночной ценой",
  "endgültig löschen — inklusive aller Exemplare?": "удалить навсегда — включая все бутылки?",
  "falls abweichend von der Destillerie": "если отличается от винокурни",
  "geöffnet": "открыто",
  "geöffnet am": "открыто",
  "keine Flasche": "нет бутылки",
  "leer": "пусто",
  "leer seit": "пусто с",
  "nicht torfig": "неторфяной",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "сделайте фото приложением камеры, а затем выберите его в галерее, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "или подключитесь по https (внешний URL / Nabu Casa) для прямой съёмки.",
  "torfig": "торфяной",
  "versiegelt": "запечатано",
  "von": "из",
  "z. B. 16 Year Old": "напр. 16 Year Old",
  "z. B. 16, leer bei NAS": "напр. 16, пусто для NAS",
  "z. B. Bar Le Malt": "напр. Bar Le Malt",
  "z. B. Islay": "напр. Islay",
  "z. B. Lagavulin": "напр. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "напр. Lagavulin 16 Years Old",
  "z. B. Schottland": "напр. Шотландия",
  "z. B. Talisker 18 Years Old": "напр. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "напр. шкаф в гостиной",
  "z. B. leicht, mittel, stark": "напр. лёгкий, средний, сильный",
  "z. B. whisky.de": "напр. whisky.de",
  "Öffnen": "Открыть",
  "Ø": "средн.",
  "Ø gesamt": "Общая ср.",
  "€/Dram": "₽/dram",
  "✏️ Bearbeiten": "✏️ Редактировать",
  "➕ Exemplar hinzufügen": "➕ Добавить бутылку",
  "➕ Hinzufügen": "➕ Добавить",
  "⭐ Notizen & Medien": "⭐ Заметки и медиа",
  "🌍 Herkunft": "🌍 Происхождение",
  "🏷️ Klassifikation": "🏷️ Классификация",
  "👃 Eigene Notizen": "👃 Свои заметки",
  "👃 Verkostung": "👃 Дегустация",
  "💰 Persönliche Sammlung": "💰 Личная коллекция",
  "📊 Sammlungs-Statistiken": "📊 Статистика коллекции",
  "📊 Statistiken": "📊 Статистика",
  "📥 Beim Anlegen": "📥 При создании",
  "📦 Abfüllung": "📦 Розлив",
  "📷 Aufnehmen": "📷 Снять",
  "📷 Foto aufnehmen": "📷 Сфотографировать",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Найти рыночную цену и этикетку",
  "🔎 Foto wird analysiert…": "🔎 Фото анализируется…",
  "🔎 Name, Destillerie, Region…": "🔎 Название, винокурня, регион…",
  "🔓 Offizielle Noten aufdecken": "🔓 Раскрыть официальные заметки",
  "🔗 Externe Referenzen": "🔗 Внешние ссылки",
  "🔬 Eigenschaften": "🔬 Свойства",
  "🖼️ Galerie": "🖼️ Галерея",
  "🗑️ Löschen": "🗑️ Удалить",
  "🚫 Etikett verwerfen": "🚫 Отклонить этикетку",
  "🛢️ Fassreifung": "🛢️ Созревание в бочке",
  "🥂 Außerhalb der Sammlung": "🥂 Вне коллекции",
  "🥂 Getrunkene": "🥂 Выпитые",
  "🥂 Verkostung": "🥂 Дегустация",
  "🥂 Verkostung bearbeiten": "🥂 Редактировать дегустацию",
  "🥂 Verkostung hinzufügen": "🥂 Добавить дегустацию",
  "🥂 Verkostungen": "🥂 Дегустации",
  "🥃 Identität": "🥃 Идентичность",
  "🥃 Sammlung": "🥃 Коллекция",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Коллекция",
},
"uk": {
  "Nur für Administratoren.": "Лише для адміністраторів.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Забагато запитів — зачекайте трохи і спробуйте ще раз.",
  "Bild zu groß (max. 8 MB).": "Зображення завелике (макс. 8 МБ).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Непідтримуваний формат зображення (лише PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Скасувати зміни?",
  "Verwerfen": "Скасувати",  "% verbleibend": "% залишилось",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Налаштування → Програми → Home Assistant → Дозволи → Камера). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Немає придатних полів.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API-ключ недійсний або відхилений провайдером.",
  "Abbrechen": "Скасувати",
  "Abfülljahr": "Рік розливу",
  "Abgang": "Фініш",
  "Aktualisieren": "Оновити",
  "Aktueller geschätzter Wert": "Поточна оціночна вартість",
  "Alkoholgehalt (% vol)": "Міцність (% об.)",
  "Alle Arten": "Усі типи",
  "Alle Status": "Усі статуси",
  "Alle Typen": "Усі типи",
  "Alle Verdicts": "Усі рішення",
  "Allgemeine Notizen": "Загальні нотатки",
  "Als leer markieren": "Позначити порожнім",
  "Alter (Jahre)": "Вік (років)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Аналізує етикетку за допомогою ШІ — перевірте результати перед збереженням.",
  "Anfangsstatus": "Початковий статус",
  "Anlass": "Привід",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Відповідь обірвано — спробуйте знову з чіткішим фото.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Відповідь ШІ нечитабельна — спробуйте ще раз.",
  "Anzahl": "Кількість",
  "Art": "Тип",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "На фото не розпізнано корисної інформації — заповніть вручну.",
  "Aufmachung": "Оформлення",
  "Ausgewählte Felder übernehmen": "Застосувати вибрані поля",
  "Bar": "Бар",
  "Barcode": "Штрихкод",
  "Basis: Kaufpreis": "Основа: ціна покупки",
  "Basis: Marktwert": "Основа: ринкова ціна",
  "Batch": "Партія",
  "Bei Freunden": "У друзів",
  "Bereits gepflegt — nichts zu ergänzen.": "Вже підтримується — немає чого додавати.",
  "Beste zuerst": "Спочатку найкращі",
  "Bewertung": "Оцінка",
  "Bewertung (/5)": "Оцінка (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "До того працює шлях через галерею.",
  "Datum": "Дата",
  "Datum unbekannt": "Дата невідома",
  "Der Name des Whiskys ist erforderlich.": "Назва віскі обов'язкова.",
  "Destillationsjahr": "Рік дистиляції",
  "Destillerie": "Винокурня",
  "Destillerien": "Винокурні",
  "Diese Verkostung löschen": "Видалити цю дегустацію",
  "Diese Verkostung löschen?": "Видалити цю дегустацію?",
  "Dieses Exemplar entfernen?": "Видалити цю пляшку?",
  "Differenz (Markt − Kauf)": "Різниця (ринок − покупка)",
  "Durchschnittsalter (Jahre)": "Середній вік (років)",
  "Edition": "Видання",
  "Eigene Flasche": "Власна пляшка",
  "Einträge": "Записи",
  "Einträge,": "записів,",
  "Einträgen angezeigt (": "показано записів (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Субоцінки (0–5, крок 0,25)",
  "Enddatum unbekannt": "Дата завершення невідома",
  "Entfernen": "Видалити",
  "Entscheidung vom": "Рішення від",
  "Ergebnisse der Erkennung": "Результати розпізнавання",
  "Etikett": "Етикетка",
  "Etikett verwerfen?": "Відхилити зображення етикетки?",
  "Etikettenfoto (URL)": "Фото етикетки (URL)",
  "Expression / Cuvée": "Вираз / кюве",
  "Externe ID": "Зовнішній ID",
  "Externer Link": "Зовнішнє посилання",
  "Fassnummer": "Номер бочки",
  "Fasstyp": "Тип бочки",
  "Fehler:": "Помилка:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "поле(я) розпізнано та застосовано автоматично — перевірте та збережіть.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "поле(я) застосовано — перевірте та збережіть.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Поля автоматично підставляються у форму нижче (крім уже заповнених вручну) — налаштуйте прапорці, потім натисніть «Застосувати». Нічого не зберігається, доки ви не надішлете форму.",
  "Festival": "Фестиваль",
  "Finish (Cask Finish)": "Фініш (бочковий фініш)",
  "Flasche": "Пляшка",
  "Flaschen": "Пляшки",
  "Flaschen)": "пляшок)",
  "Flaschennummer": "Номер пляшки",
  "Foto (URL)": "Фото (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Фото з галереї: прямий доступ до камери можливий лише через захищені ",
  "Foto konnte nicht gelesen werden.": "Не вдалося прочитати фото.",
  "Foto leer oder unlesbar.": "Фото порожнє або нечитаєме.",
  "Füllstand": "Рівень наповнення",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Для віскі, яке ви лише продегустували (бар, у друзів, дегустація) — без додавання до колекції.",
  "Gaumen": "Смак",
  "Gesamtkonfidenz:": "Загальна впевненість:",
  "Gesamtzahl produzierter Flaschen": "Загальна кількість випущених пляшок",
  "Geschmack": "Смак",
  "Gesellschaft": "Компанія",
  "Geöffnet": "Відкрито",
  "Glas": "Келих",
  "Hinzufügen": "Додати",
  "Hoch": "Висока",
  "Ja": "Так",
  "Jahre": "років",
  "KI-Dienst momentan nicht erreichbar.": "Сервіс ШІ наразі недоступний.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Доступ до камери заборонено — перевірте дозволи застосунку Home Assistant ",
  "Kaufdatum": "Дата покупки",
  "Kaufort": "Місце покупки",
  "Kaufpreis": "Ціна покупки",
  "Kaufwert (Bestand)": "Вартість покупки (запас)",
  "Kaufwert": "Вартість покупки",
  "Voll": "Повна",
  "Angebrochen": "Відкрита",
  "Bestand": "Запас",
  "Gesamt": "Разом",
  "mit Kaufpreis": "з ціною покупки",
  "Kein Bild hinterlegt": "Немає збереженого зображення",
  "Kein Exemplar.": "Немає пляшки.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "API-ключ ШІ не налаштовано — вкажіть його в налаштуваннях інтеграції або введіть дані вручну.",
  "Kein Modell mit diesem API-Key erreichbar.": "Жодна модель недоступна з цим API-ключем.",
  "Keine Einträge entsprechen diesen Filtern.": "Немає записів, що відповідають цим фільтрам.",
  "Keine Verknüpfung": "Немає зв'язку",
  "Kommentar": "Коментар",
  "Komplexität": "Складність",
  "Kühlfiltration": "Холодна фільтрація",
  "Laden": "Крамниця",
  "Lagerort": "Місце зберігання",
  "Land": "Країна",
  "Leer": "Порожньо",
  "Leer seit": "Порожньо з",
  "Lieblinge": "Обране",
  "Lieblingsflasche": "Улюблена пляшка",
  "Limitierte Edition": "Лімітоване видання",
  "Marke": "Бренд",
  "Marktwert (Bestand)": "Ринкова вартість (запас)",
  "Marktwert (Fachhandelspreis)": "Ринкова ціна (роздріб)",
  "Marktwert-Datum": "Дата ринкової ціни",
  "Marktwert-Quelle": "Джерело ринкової ціни",
  "Mittel": "Середня",
  "Nach Destillerie": "За винокурнями",
  "Nach Land": "За країнами",
  "Nach Region": "За регіонами",
  "Nach Typ": "За типами",
  "Name *": "Назва *",
  "Nase": "Аромат",
  "Natürliche Farbe": "Натуральний колір",
  "Nein": "Ні",
  "Neueste zuerst": "Спочатку нові",
  "Nicht angegeben": "Не вказано",
  "Nicht einsortiert": "Не розміщено на стелажі",
  "Nie wieder": "Ніколи",
  "Niedrig": "Низький",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Віскі поки немає — натисніть ➕ Додати, щоб почати колекцію.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Дегустацій поки немає — створіть через «🥂 Дегустація».",
  "Noch keine geleerten Flaschen oder Samples.": "Порожніх пляшок або зразків поки немає.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Випитого віскі поки немає — позначте пляшку порожньою або додайте дегустацію поза колекцією.",
  "Nosing": "Носінг",
  "Nur bei Preis X": "Лише за ціною X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Заповнюються лише порожні поля; ціна покупки залишається недоторканою.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Як ринкова ціна лише звичайні роздрібні ціни (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — без акційних чи демпінгових цін порталів.",
  "Offizielle Bewertung (/5)": "Офіційна оцінка (/5)",
  "Offizielle/externe Noten": "Офіційні/зовнішні нотатки",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Офіційні/зовнішні нотатки (наосліп — видно лише після розкриття)",
  "Ort der Verkostung": "Місце дегустації",
  "Persönliche Anmerkungen": "Особисті нотатки",
  "Persönliche Bewertung (/5)": "Особиста оцінка (/5)",
  "Phenole (ppm)": "Феноли (ppm)",
  "Platz": "Слот",
  "Preislimit (€)": "Ліміт ціни (€)",
  "Recherche fehlgeschlagen:": "Пошук не вдався:",
  "Recherche läuft…": "Триває пошук…",
  "Regal": "Стелаж",
  "Region": "Регіон",
  "Reifungsdauer (Jahre)": "Дозрівання (років)",
  "Reifungsübersicht": "Огляд дозрівання",
  "Sample": "Зразок",
  "Schließen": "Закрити",
  "Sonstiges": "Інше",
  "Speichern": "Зберегти",
  "Standort der Destillerie": "Розташування винокурні",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Денний ліміт AI-провайдера вичерпано — спробуйте завтра або введіть дані вручну.",
  "Torfig": "Торф'яний",
  "Torfigkeit": "Торф'янистість",
  "Typ": "Тип",
  "Unabhängige Abfüllung": "Незалежний розлив",
  "Unabhängiger Abfüller": "Незалежний розливник",
  "Unbekannt": "Невідомо",
  "Unbekannter Fehler.": "Невідома помилка.",
  "Ungültiger Füllstand (0 bis 100).": "Недійсний рівень наповнення (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "з'єднання (https). Це не помилка WhiskyDB — ",
  "Verknüpft mit": "Пов'язано з",
  "Verknüpfung zur Sammlung": "Пов'язати з колекцією",
  "Verkostet am": "Дегустація від",
  "Verkostung": "Дегустація",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Дегустація як окрема подія — пов'язана з пляшкою з колекції або вільна (зразок, бар, чужа пляшка).",
  "Verkostungen": "дегустації",
  "Versiegelt": "Запечатано",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Керування колекцією віскі: детальні записи, розпізнавання фото за допомогою ШІ, статистика.",
  "Volumen (ml)": "Об'єм (мл)",
  "Wasser dazu": "Додано воду",
  "Wert (aktueller Bestand)": "Вартість (поточний запас)",
  "Wert pro Dram": "Вартість за dram",
  "Wert-Metaebene": "Мета-рівень вартості",
  "Whisky bearbeiten": "Редагувати віскі",
  "Whisky hinzufügen": "Додати віскі",
  "Whisky(s) getrunken": "віскі випито",
  "WhiskyDB — Sammlung": "WhiskyDB — Колекція",
  "Whiskybase-ID (optional)": "Whiskybase ID (необов'язково)",
  "Whiskybase-Link (optional)": "Посилання Whiskybase (необов'язково)",
  "Wie lange offen (Min.)": "Відкрита (хв)",
  "Wieder kaufen": "Купити знову",
  "Wiederkauf": "Повторна покупка",
  "Wishlist-Übersicht": "Список бажань",
  "Währung": "Валюта",
  "Zeitüberschreitung — bitte erneut versuchen.": "Час вийшов — спробуйте ще раз.",
  "Zu kaufen": "До покупки",
  "Zur Sammlung hinzufügen": "Додати до колекції",
  "Zur Verkostung springen": "Перейти до дегустації",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia недоступний:",
  "aus der Sammlung,": "з колекції,",
  "außerhalb)": "поза)",
  "davon mit Marktwert": "з них із ринковою ціною",
  "endgültig löschen — inklusive aller Exemplare?": "видалити назавжди — включно з усіма пляшками?",
  "falls abweichend von der Destillerie": "якщо відрізняється від винокурні",
  "geöffnet": "відкрито",
  "geöffnet am": "відкрито",
  "keine Flasche": "немає пляшки",
  "leer": "порожньо",
  "leer seit": "порожньо з",
  "nicht torfig": "неторф'яний",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "зробіть фото застосунком камери, а потім виберіть його в галереї, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "або підключіться через https (зовнішній URL / Nabu Casa) для прямого знімання.",
  "torfig": "торф'яний",
  "versiegelt": "запечатано",
  "von": "з",
  "z. B. 16 Year Old": "напр. 16 Year Old",
  "z. B. 16, leer bei NAS": "напр. 16, порожньо для NAS",
  "z. B. Bar Le Malt": "напр. Bar Le Malt",
  "z. B. Islay": "напр. Islay",
  "z. B. Lagavulin": "напр. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "напр. Lagavulin 16 Years Old",
  "z. B. Schottland": "напр. Шотландія",
  "z. B. Talisker 18 Years Old": "напр. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "напр. шафа у вітальні",
  "z. B. leicht, mittel, stark": "напр. легкий, середній, сильний",
  "z. B. whisky.de": "напр. whisky.de",
  "Öffnen": "Відкрити",
  "Ø": "сер.",
  "Ø gesamt": "Загальна сер.",
  "€/Dram": "₴/dram",
  "✏️ Bearbeiten": "✏️ Редагувати",
  "➕ Exemplar hinzufügen": "➕ Додати пляшку",
  "➕ Hinzufügen": "➕ Додати",
  "⭐ Notizen & Medien": "⭐ Нотатки та медіа",
  "🌍 Herkunft": "🌍 Походження",
  "🏷️ Klassifikation": "🏷️ Класифікація",
  "👃 Eigene Notizen": "👃 Власні нотатки",
  "👃 Verkostung": "👃 Дегустація",
  "💰 Persönliche Sammlung": "💰 Особиста колекція",
  "📊 Sammlungs-Statistiken": "📊 Статистика колекції",
  "📊 Statistiken": "📊 Статистика",
  "📥 Beim Anlegen": "📥 При створенні",
  "📦 Abfüllung": "📦 Розлив",
  "📷 Aufnehmen": "📷 Зняти",
  "📷 Foto aufnehmen": "📷 Сфотографувати",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Знайти ринкову ціну та етикетку",
  "🔎 Foto wird analysiert…": "🔎 Фото аналізується…",
  "🔎 Name, Destillerie, Region…": "🔎 Назва, винокурня, регіон…",
  "🔓 Offizielle Noten aufdecken": "🔓 Розкрити офіційні нотатки",
  "🔗 Externe Referenzen": "🔗 Зовнішні посилання",
  "🔬 Eigenschaften": "🔬 Властивості",
  "🖼️ Galerie": "🖼️ Галерея",
  "🗑️ Löschen": "🗑️ Видалити",
  "🚫 Etikett verwerfen": "🚫 Відхилити етикетку",
  "🛢️ Fassreifung": "🛢️ Дозрівання в бочці",
  "🥂 Außerhalb der Sammlung": "🥂 Поза колекцією",
  "🥂 Getrunkene": "🥂 Випиті",
  "🥂 Verkostung": "🥂 Дегустація",
  "🥂 Verkostung bearbeiten": "🥂 Редагувати дегустацію",
  "🥂 Verkostung hinzufügen": "🥂 Додати дегустацію",
  "🥂 Verkostungen": "🥂 Дегустації",
  "🥃 Identität": "🥃 Ідентичність",
  "🥃 Sammlung": "🥃 Колекція",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Колекція",
},
"hu": {
  "Nur für Administratoren.": "Csak adminisztrátorok.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Túl sok kérés — kérjük, várjon egy pillanatot, majd próbálja újra.",
  "Bild zu groß (max. 8 MB).": "A kép túl nagy (max. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Nem támogatott képformátum (csak PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Elveted a módosításokat?",
  "Verwerfen": "Elvetés",  "% verbleibend": "% maradt",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Beállítások → Alkalmazások → Home Assistant → Engedélyek → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Nincs használható mező.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Az API-kulcs érvénytelen vagy a szolgáltató elutasította.",
  "Abbrechen": "Mégse",
  "Abfülljahr": "Palackozás éve",
  "Abgang": "Finish",
  "Aktualisieren": "Frissítés",
  "Aktueller geschätzter Wert": "Jelenlegi becsült érték",
  "Alkoholgehalt (% vol)": "Alkoholtartalom (% térf.)",
  "Alle Arten": "Összes típus",
  "Alle Status": "Összes állapot",
  "Alle Typen": "Összes típus",
  "Alle Verdicts": "Összes döntés",
  "Allgemeine Notizen": "Általános jegyzetek",
  "Als leer markieren": "Üresnek jelölés",
  "Alter (Jahre)": "Kor (év)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "AI elemzi a címkét — mentés előtt ellenőrizze az eredményeket.",
  "Anfangsstatus": "Kezdőállapot",
  "Anlass": "Alkalom",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "A válasz megszakadt — próbálja újra élesebb fotóval.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Az AI válasza olvashatatlan — próbálja újra.",
  "Anzahl": "Mennyiség",
  "Art": "Típus",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "A fotón nem ismert fel használható információ — kérjük, töltse ki kézzel.",
  "Aufmachung": "Megjelenés",
  "Ausgewählte Felder übernehmen": "Kiválasztott mezők átvétele",
  "Bar": "Bár",
  "Barcode": "Vonalkód",
  "Basis: Kaufpreis": "Alap: vételár",
  "Basis: Marktwert": "Alap: piaci érték",
  "Batch": "Tétel",
  "Bei Freunden": "Barátoknál",
  "Bereits gepflegt — nichts zu ergänzen.": "Már karbantartott — nincs mit hozzáadni.",
  "Beste zuerst": "Legjobbak elöl",
  "Bewertung": "Értékelés",
  "Bewertung (/5)": "Értékelés (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Addig a galérián keresztüli út működik.",
  "Datum": "Dátum",
  "Datum unbekannt": "Dátum ismeretlen",
  "Der Name des Whiskys ist erforderlich.": "A whisky neve kötelező.",
  "Destillationsjahr": "Lepárlás éve",
  "Destillerie": "Lepárló",
  "Destillerien": "Lepárlók",
  "Diese Verkostung löschen": "Kóstoló törlése",
  "Diese Verkostung löschen?": "Törli ezt a kóstolót?",
  "Dieses Exemplar entfernen?": "Eltávolítja ezt a palackot?",
  "Differenz (Markt − Kauf)": "Különbség (piac − vétel)",
  "Durchschnittsalter (Jahre)": "Átlagos kor (év)",
  "Edition": "Kiadás",
  "Eigene Flasche": "Saját palack",
  "Einträge": "Bejegyzések",
  "Einträge,": "bejegyzés,",
  "Einträgen angezeigt (": "bejegyzés látható (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Alpontszámok (0–5, 0,25-ös lépések)",
  "Enddatum unbekannt": "Befejezés dátuma ismeretlen",
  "Entfernen": "Eltávolítás",
  "Entscheidung vom": "Döntés dátuma",
  "Ergebnisse der Erkennung": "Felismerés eredményei",
  "Etikett": "Címke",
  "Etikett verwerfen?": "Elveti a címkeképet?",
  "Etikettenfoto (URL)": "Címkefotó (URL)",
  "Expression / Cuvée": "Kifejezés / cuvée",
  "Externe ID": "Külső azonosító",
  "Externer Link": "Külső hivatkozás",
  "Fassnummer": "Hordó száma",
  "Fasstyp": "Hordó típusa",
  "Fehler:": "Hiba:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "mező(k) felismerve és automatikusan átvéve — kérjük, ellenőrizze és mentse.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "mező(k) átvéve — kérjük, ellenőrizze és mentse.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "A mezők automatikusan átkerülnek az alábbi űrlapra (kivéve a már kézzel kitöltötteket) — állítsa be a jelölőnégyzeteket, majd kattintson az „Átvétel” gombra. Semmi sem mentődik, amíg el nem küldi az űrlapot.",
  "Festival": "Fesztivál",
  "Finish (Cask Finish)": "Finish (hordós finish)",
  "Flasche": "Palack",
  "Flaschen": "Palackok",
  "Flaschen)": "palack)",
  "Flaschennummer": "Palack száma",
  "Foto (URL)": "Fotó (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Fotó a galériából: közvetlen kamerahozzáférés csak biztonságos ",
  "Foto konnte nicht gelesen werden.": "A fotó nem volt olvasható.",
  "Foto leer oder unlesbar.": "A fotó üres vagy olvashatatlan.",
  "Füllstand": "Töltöttségi szint",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Csak megkóstolt whiskyhez (bár, barátoknál, kóstoló) — gyűjteményhez adás nélkül.",
  "Gaumen": "Íz",
  "Gesamtkonfidenz:": "Teljes megbízhatóság:",
  "Gesamtzahl produzierter Flaschen": "Előállított palackok teljes száma",
  "Geschmack": "Íz",
  "Gesellschaft": "Társaság",
  "Geöffnet": "Kinyitott",
  "Glas": "Pohár",
  "Hinzufügen": "Hozzáadás",
  "Hoch": "Magas",
  "Ja": "Igen",
  "Jahre": "év",
  "KI-Dienst momentan nicht erreichbar.": "Az AI szolgáltatás jelenleg nem érhető el.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Kamerahozzáférés megtagadva — ellenőrizze a Home Assistant alkalmazás engedélyeit ",
  "Kaufdatum": "Vásárlás dátuma",
  "Kaufort": "Vásárlás helye",
  "Kaufpreis": "Vételár",
  "Kaufwert (Bestand)": "Vételi érték (készlet)",
  "Kaufwert": "Vételi érték",
  "Voll": "Teli",
  "Angebrochen": "Felbontott",
  "Bestand": "Készlet",
  "Gesamt": "Összesen",
  "mit Kaufpreis": "vételi árral",
  "Kein Bild hinterlegt": "Nincs mentett kép",
  "Kein Exemplar.": "Nincs palack.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Nincs konfigurálva AI API-kulcs — állítsa be az integráció beállításaiban, vagy adja meg kézzel az adatokat.",
  "Kein Modell mit diesem API-Key erreichbar.": "Ezzel az API-kulccsal nem érhető el modell.",
  "Keine Einträge entsprechen diesen Filtern.": "Nincs a szűrőknek megfelelő bejegyzés.",
  "Keine Verknüpfung": "Nincs kapcsolat",
  "Kommentar": "Megjegyzés",
  "Komplexität": "Komplexitás",
  "Kühlfiltration": "Hidegen szűrés",
  "Laden": "Bolt",
  "Lagerort": "Tárolási hely",
  "Land": "Ország",
  "Leer": "Üres",
  "Leer seit": "Üres óta",
  "Lieblinge": "Kedvencek",
  "Lieblingsflasche": "Kedvenc palack",
  "Limitierte Edition": "Limitált kiadás",
  "Marke": "Márka",
  "Marktwert (Bestand)": "Piaci érték (készlet)",
  "Marktwert (Fachhandelspreis)": "Piaci érték (kiskereskedelmi ár)",
  "Marktwert-Datum": "Piaci érték dátuma",
  "Marktwert-Quelle": "Piaci érték forrása",
  "Mittel": "Közepes",
  "Nach Destillerie": "Lepárló szerint",
  "Nach Land": "Ország szerint",
  "Nach Region": "Régió szerint",
  "Nach Typ": "Típus szerint",
  "Name *": "Név *",
  "Nase": "Illat",
  "Natürliche Farbe": "Természetes szín",
  "Nein": "Nem",
  "Neueste zuerst": "Legújabb elöl",
  "Nicht angegeben": "Nincs megadva",
  "Nicht einsortiert": "Nincs polcra helyezve",
  "Nie wieder": "Soha többé",
  "Niedrig": "Alacsony",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Még nincs whisky — kattintson a ➕ Hozzáadás gombra a gyűjtemény indításához.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Még nincs kóstoló — hozzon létre egyet a „🥂 Kóstoló” menüben.",
  "Noch keine geleerten Flaschen oder Samples.": "Még nincs kiürült palack vagy minta.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Még nincs elfogyott whisky — jelöljön meg egy palackot üresnek, vagy adjon hozzá kóstolót a gyűjteményen kívül.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Csak X áron",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Csak az üres mezők töltődnek ki; a vételár érintetlen marad.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Piaci értékként csak szokásos kiskereskedelmi árak (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — akciós vagy portálmélyárak nélkül.",
  "Offizielle Bewertung (/5)": "Hivatalos értékelés (/5)",
  "Offizielle/externe Noten": "Hivatalos/külső jegyzetek",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Hivatalos/külső jegyzetek (vak — csak fel fedés után látható)",
  "Ort der Verkostung": "Kóstolás helye",
  "Persönliche Anmerkungen": "Személyes jegyzetek",
  "Persönliche Bewertung (/5)": "Személyes értékelés (/5)",
  "Phenole (ppm)": "Fenolok (ppm)",
  "Platz": "Hely",
  "Preislimit (€)": "Árkorlát (€)",
  "Recherche fehlgeschlagen:": "A kutatás sikertelen:",
  "Recherche läuft…": "Kutatás folyamatban…",
  "Regal": "Polc",
  "Region": "Régió",
  "Reifungsdauer (Jahre)": "Érlelés (év)",
  "Reifungsübersicht": "Érlelés áttekintése",
  "Sample": "Minta",
  "Schließen": "Bezárás",
  "Sonstiges": "Egyéb",
  "Speichern": "Mentés",
  "Standort der Destillerie": "A lepárló helye",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Az AI-szolgáltató napi limitje túllépve — próbálja holnap újra, vagy adja meg kézzel az adatokat.",
  "Torfig": "Tőzeges",
  "Torfigkeit": "Tőzegesség",
  "Typ": "Típus",
  "Unabhängige Abfüllung": "Független palackozás",
  "Unabhängiger Abfüller": "Független palackozó",
  "Unbekannt": "Ismeretlen",
  "Unbekannter Fehler.": "Ismeretlen hiba.",
  "Ungültiger Füllstand (0 bis 100).": "Érvénytelen töltöttségi szint (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "kapcsolatok (https) lehetségesek. Ez nem WhiskyDB hiba — ",
  "Verknüpft mit": "Kapcsolva ehhez:",
  "Verknüpfung zur Sammlung": "Kapcsolás a gyűjteményhez",
  "Verkostet am": "Kóstolva ekkor:",
  "Verkostung": "Kóstoló",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Kóstoló önálló eseményként — gyűjteményi palackhoz kapcsolva vagy szabadon (minta, bár, más palackja).",
  "Verkostungen": "kóstolók",
  "Versiegelt": "Lezárt",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Kezelje whisky-gyűjteményét: részletes bejegyzések, AI fotófelismerés, statisztikák.",
  "Volumen (ml)": "Térfogat (ml)",
  "Wasser dazu": "Hozzáadott víz",
  "Wert (aktueller Bestand)": "Érték (jelenlegi készlet)",
  "Wert pro Dram": "Érték per dram",
  "Wert-Metaebene": "Érték metaszint",
  "Whisky bearbeiten": "Whisky szerkesztése",
  "Whisky hinzufügen": "Whisky hozzáadása",
  "Whisky(s) getrunken": "whisky elfogyott",
  "WhiskyDB — Sammlung": "WhiskyDB — Gyűjtemény",
  "Whiskybase-ID (optional)": "Whiskybase azonosító (opcionális)",
  "Whiskybase-Link (optional)": "Whiskybase hivatkozás (opcionális)",
  "Wie lange offen (Min.)": "Nyitva (perc)",
  "Wieder kaufen": "Újra venni",
  "Wiederkauf": "Újravásárlás",
  "Wishlist-Übersicht": "Kívánságlista áttekintés",
  "Währung": "Pénznem",
  "Zeitüberschreitung — bitte erneut versuchen.": "Időtúllépés — próbálja újra.",
  "Zu kaufen": "Megvásárolandó",
  "Zur Sammlung hinzufügen": "Hozzáadás a gyűjteményhez",
  "Zur Verkostung springen": "Ugrás a kóstolóhoz",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia nem érhető el:",
  "aus der Sammlung,": "a gyűjteményből,",
  "außerhalb)": "kívül)",
  "davon mit Marktwert": "ebből piaci értékkel",
  "endgültig löschen — inklusive aller Exemplare?": "végleges törlés — minden palackkal együtt?",
  "falls abweichend von der Destillerie": "ha eltér a lepárlótól",
  "geöffnet": "kinyitott",
  "geöffnet am": "kinyitva ekkor:",
  "keine Flasche": "nincs palack",
  "leer": "üres",
  "leer seit": "üres óta",
  "nicht torfig": "nem tőzeges",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "készítsen fotót a kameraalkalmazással, majd válassza ki a galériában, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "vagy csatlakozzon https-en (külső URL / Nabu Casa) a közvetlen felvételhez.",
  "torfig": "tőzeges",
  "versiegelt": "lezárt",
  "von": "-ból/-ből",
  "z. B. 16 Year Old": "pl. 16 Year Old",
  "z. B. 16, leer bei NAS": "pl. 16, üres NAS esetén",
  "z. B. Bar Le Malt": "pl. Le Malt bár",
  "z. B. Islay": "pl. Islay",
  "z. B. Lagavulin": "pl. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "pl. Lagavulin 16 Years Old",
  "z. B. Schottland": "pl. Skócia",
  "z. B. Talisker 18 Years Old": "pl. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "pl. nappali szekrény",
  "z. B. leicht, mittel, stark": "pl. enyhe, közepes, erős",
  "z. B. whisky.de": "pl. whisky.de",
  "Öffnen": "Kinyitás",
  "Ø": "átl.",
  "Ø gesamt": "Teljes átl.",
  "€/Dram": "Ft/dram",
  "✏️ Bearbeiten": "✏️ Szerkesztés",
  "➕ Exemplar hinzufügen": "➕ Palack hozzáadása",
  "➕ Hinzufügen": "➕ Hozzáadás",
  "⭐ Notizen & Medien": "⭐ Jegyzetek és média",
  "🌍 Herkunft": "🌍 Eredet",
  "🏷️ Klassifikation": "🏷️ Osztályozás",
  "👃 Eigene Notizen": "👃 Saját jegyzetek",
  "👃 Verkostung": "👃 Kóstoló",
  "💰 Persönliche Sammlung": "💰 Személyes gyűjtemény",
  "📊 Sammlungs-Statistiken": "📊 Gyűjtemény statisztikák",
  "📊 Statistiken": "📊 Statisztikák",
  "📥 Beim Anlegen": "📥 Létrehozáskor",
  "📦 Abfüllung": "📦 Palackozás",
  "📷 Aufnehmen": "📷 Felvétel",
  "📷 Foto aufnehmen": "📷 Fotó készítése",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Piaci érték és címke keresése",
  "🔎 Foto wird analysiert…": "🔎 A fotó elemzése folyamatban…",
  "🔎 Name, Destillerie, Region…": "🔎 Név, lepárló, régió…",
  "🔓 Offizielle Noten aufdecken": "🔓 Hivatalos jegyzetek felfedése",
  "🔗 Externe Referenzen": "🔗 Külső hivatkozások",
  "🔬 Eigenschaften": "🔬 Tulajdonságok",
  "🖼️ Galerie": "🖼️ Galéria",
  "🗑️ Löschen": "🗑️ Törlés",
  "🚫 Etikett verwerfen": "🚫 Címke elvetése",
  "🛢️ Fassreifung": "🛢️ Hordós érlelés",
  "🥂 Außerhalb der Sammlung": "🥂 Gyűjteményen kívül",
  "🥂 Getrunkene": "🥂 Elfogyott",
  "🥂 Verkostung": "🥂 Kóstoló",
  "🥂 Verkostung bearbeiten": "🥂 Kóstoló szerkesztése",
  "🥂 Verkostung hinzufügen": "🥂 Kóstoló hozzáadása",
  "🥂 Verkostungen": "🥂 Kóstolók",
  "🥃 Identität": "🥃 azonosság",
  "🥃 Sammlung": "🥃 Gyűjtemény",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Gyűjtemény",
},
"ca": {
  "Nur für Administratoren.": "Només administradors.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Massa sol·licituds: espereu un moment i torneu-ho a provar.",
  "Bild zu groß (max. 8 MB).": "La imatge és massa gran (màx. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Format d'imatge no compatible (només PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Descartar els canvis?",
  "Verwerfen": "Descarta",  "% verbleibend": "% restant",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Configuració → Aplicacions → Home Assistant → Permisos → Càmera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>No hi ha camps utilitzables.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "La clau API no és vàlida o el proveïdor l'ha rebutjada.",
  "Abbrechen": "Cancel·la",
  "Abfülljahr": "Any d'embotellament",
  "Abgang": "Acabat",
  "Aktualisieren": "Actualitza",
  "Aktueller geschätzter Wert": "Valor estimat actual",
  "Alkoholgehalt (% vol)": "Grau alcohòlic (% vol)",
  "Alle Arten": "Tots els tipus",
  "Alle Status": "Tots els estats",
  "Alle Typen": "Tots els tipus",
  "Alle Verdicts": "Tots els veredictes",
  "Allgemeine Notizen": "Notes generals",
  "Als leer markieren": "Marca com a buit",
  "Alter (Jahre)": "Edat (anys)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analitza l'etiqueta amb IA — revisa els resultats abans de desar.",
  "Anfangsstatus": "Estat inicial",
  "Anlass": "Occasió",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "La resposta s'ha tallat — torna a provar amb una foto més nítida.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "La resposta de la IA no es pot llegir — torna a provar.",
  "Anzahl": "Quantitat",
  "Art": "Tipus",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "No s'ha reconegut cap informació utilitzable a la foto — omple-la manualment.",
  "Aufmachung": "Presentació",
  "Ausgewählte Felder übernehmen": "Aplica els camps seleccionats",
  "Bar": "Bar",
  "Barcode": "Codi de barres",
  "Basis: Kaufpreis": "Base: preu de compra",
  "Basis: Marktwert": "Base: valor de mercat",
  "Batch": "Lot",
  "Bei Freunden": "A casa d'amics",
  "Bereits gepflegt — nichts zu ergänzen.": "Ja està mantingut — no hi ha res a afegir.",
  "Beste zuerst": "Els millors primer",
  "Bewertung": "Valoració",
  "Bewertung (/5)": "Valoració (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Fins llavors, el camí a través de la galeria funciona.",
  "Datum": "Data",
  "Datum unbekannt": "Data desconeguda",
  "Der Name des Whiskys ist erforderlich.": "El nom del whisky és obligatori.",
  "Destillationsjahr": "Any de destil·lació",
  "Destillerie": "Destil·leria",
  "Destillerien": "Destil·leries",
  "Diese Verkostung löschen": "Suprimeix aquest tast",
  "Diese Verkostung löschen?": "Suprimir aquest tast?",
  "Dieses Exemplar entfernen?": "Eliminar aquesta ampolla?",
  "Differenz (Markt − Kauf)": "Diferència (mercat − compra)",
  "Durchschnittsalter (Jahre)": "Edat mitjana (anys)",
  "Edition": "Edició",
  "Eigene Flasche": "Ampolla pròpia",
  "Einträge": "Entrades",
  "Einträge,": "entrades,",
  "Einträgen angezeigt (": "entrades mostrades (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Subpuntuacions (0–5, passos de 0,25)",
  "Enddatum unbekannt": "Data de fi desconeguda",
  "Entfernen": "Elimina",
  "Entscheidung vom": "Decisió del",
  "Ergebnisse der Erkennung": "Resultats del reconeixement",
  "Etikett": "Etiqueta",
  "Etikett verwerfen?": "Descartar la imatge de l'etiqueta?",
  "Etikettenfoto (URL)": "Foto de l'etiqueta (URL)",
  "Expression / Cuvée": "Expressió / cuvée",
  "Externe ID": "ID extern",
  "Externer Link": "Enllaç extern",
  "Fassnummer": "Número de bota",
  "Fasstyp": "Tipus de bota",
  "Fehler:": "Error:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "camp(s) reconegut(s) i aplicat(s) automàticament — revisa i desa.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "camp(s) aplicat(s) — revisa i desa.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Els camps s'apliquen automàticament al formulari de sota (llevat els ja omplerts manualment) — ajusta les caselles i fes clic a «Aplica». No es desa res fins que enviïs el formulari.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Acabat (finish en bota)",
  "Flasche": "Ampolla",
  "Flaschen": "Ampolles",
  "Flaschen)": "ampolles)",
  "Flaschennummer": "Número d'ampolla",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto de la galeria: l'accés directe a la càmera només és possible a través de ",
  "Foto konnte nicht gelesen werden.": "No s'ha pogut llegir la foto.",
  "Foto leer oder unlesbar.": "La foto està buida o és il·legible.",
  "Füllstand": "Nivell d'ompliment",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Per a un whisky que només has tastat (bar, a casa d'amics, tast) — sense afegir-lo a la col·lecció.",
  "Gaumen": "Paladar",
  "Gesamtkonfidenz:": "Confiança total:",
  "Gesamtzahl produzierter Flaschen": "Nombre total d'ampolles produïdes",
  "Geschmack": "Sabor",
  "Gesellschaft": "Companyia",
  "Geöffnet": "Oberta",
  "Glas": "Copa",
  "Hinzufügen": "Afegeix",
  "Hoch": "Alt",
  "Ja": "Sí",
  "Jahre": "anys",
  "KI-Dienst momentan nicht erreichbar.": "El servei d'IA no està disponible en aquest moment.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Accés a la càmera denegat — comprova els permisos de l'aplicació de Home Assistant ",
  "Kaufdatum": "Data de compra",
  "Kaufort": "Lloc de compra",
  "Kaufpreis": "Preu de compra",
  "Kaufwert (Bestand)": "Valor de compra (estoc)",
  "Kaufwert": "Valor de compra",
  "Voll": "Plena",
  "Angebrochen": "Oberta",
  "Bestand": "Estoc",
  "Gesamt": "Total",
  "mit Kaufpreis": "amb preu de compra",
  "Kein Bild hinterlegt": "No hi ha cap imatge desada",
  "Kein Exemplar.": "Cap ampolla.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "No hi ha cap clau API d'IA configurada — configura-la a la configuració de la integració o introdueix les dades manualment.",
  "Kein Modell mit diesem API-Key erreichbar.": "No hi ha cap model accessible amb aquesta clau API.",
  "Keine Einträge entsprechen diesen Filtern.": "Cap entrada coincideix amb aquests filtres.",
  "Keine Verknüpfung": "Sense vinculació",
  "Kommentar": "Comentari",
  "Komplexität": "Complexitat",
  "Kühlfiltration": "Filtratge en fred",
  "Laden": "Botiga",
  "Lagerort": "Ubicació d'emmagatzematge",
  "Land": "País",
  "Leer": "Buit",
  "Leer seit": "Buit des de",
  "Lieblinge": "Favorits",
  "Lieblingsflasche": "Ampolla preferida",
  "Limitierte Edition": "Edició limitada",
  "Marke": "Marca",
  "Marktwert (Bestand)": "Valor de mercat (estoc)",
  "Marktwert (Fachhandelspreis)": "Valor de mercat (preu de botiga)",
  "Marktwert-Datum": "Data del valor de mercat",
  "Marktwert-Quelle": "Font del valor de mercat",
  "Mittel": "Mitjà",
  "Nach Destillerie": "Per destil·leria",
  "Nach Land": "Per país",
  "Nach Region": "Per regió",
  "Nach Typ": "Per tipus",
  "Name *": "Nom *",
  "Nase": "Nas",
  "Natürliche Farbe": "Color natural",
  "Nein": "No",
  "Neueste zuerst": "Més recents primer",
  "Nicht angegeben": "No especificat",
  "Nicht einsortiert": "No col·locat al prestatge",
  "Nie wieder": "Mai més",
  "Niedrig": "Baix",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Encara no hi ha whisky — fes clic a ➕ Afegeix per començar la teva col·lecció.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Encara no hi ha tastos — crea'n un a través de «🥂 Tast».",
  "Noch keine geleerten Flaschen oder Samples.": "Encara no hi ha ampolles buides ni mostres.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Encara no hi ha whiskys acabats — marca una ampolla com a buida o afegeix un tast fora de la col·lecció.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Només a preu X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Només s'omplen els camps buits; el preu de compra queda intacte.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Com a valor de mercat, només preus habituals de botiga (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — sense preus d'oferta ni de portal.",
  "Offizielle Bewertung (/5)": "Valoració oficial (/5)",
  "Offizielle/externe Noten": "Notes oficials/externes",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Notes oficials/externes (a cegues — només visibles després de revelar-les)",
  "Ort der Verkostung": "Lloc del tast",
  "Persönliche Anmerkungen": "Notes personals",
  "Persönliche Bewertung (/5)": "Valoració personal (/5)",
  "Phenole (ppm)": "Fenols (ppm)",
  "Platz": "Ranura",
  "Preislimit (€)": "Límit de preu (€)",
  "Recherche fehlgeschlagen:": "La cerca ha fallat:",
  "Recherche läuft…": "Cerca en curs…",
  "Regal": "Prestatge",
  "Region": "Regió",
  "Reifungsdauer (Jahre)": "Maduració (anys)",
  "Reifungsübersicht": "Resum de la maduració",
  "Sample": "Mostra",
  "Schließen": "Tanca",
  "Sonstiges": "Altres",
  "Speichern": "Desa",
  "Standort der Destillerie": "Ubicació de la destil·leria",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "S'ha superat el límit diari del proveïdor d'IA — torna a provar demà o introdueix les dades manualment.",
  "Torfig": "De torba",
  "Torfigkeit": "Nivell de torba",
  "Typ": "Tipus",
  "Unabhängige Abfüllung": "Embotellament independent",
  "Unabhängiger Abfüller": "Embotellador independent",
  "Unbekannt": "Desconegut",
  "Unbekannter Fehler.": "Error desconegut.",
  "Ungültiger Füllstand (0 bis 100).": "Nivell d'ompliment no vàlid (0 a 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "connexions (https) possibles. Això no és un error de WhiskyDB — ",
  "Verknüpft mit": "Vinculat a",
  "Verknüpfung zur Sammlung": "Vincula amb la col·lecció",
  "Verkostet am": "Tastat el",
  "Verkostung": "Tast",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Un tast com a esdeveniment propi — vinculat a una ampolla de la col·lecció o lliure (mostra, bar, ampolla d'un tercer).",
  "Verkostungen": "tastos",
  "Versiegelt": "Segellada",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Gestiona la teva col·lecció de whisky: entrades detallades, reconeixement de fotos amb IA, estadístiques.",
  "Volumen (ml)": "Volum (ml)",
  "Wasser dazu": "Aigua afegida",
  "Wert (aktueller Bestand)": "Valor (estoc actual)",
  "Wert pro Dram": "Valor per dram",
  "Wert-Metaebene": "Meta nivell de valor",
  "Whisky bearbeiten": "Edita el whisky",
  "Whisky hinzufügen": "Afegeix whisky",
  "Whisky(s) getrunken": "whisky(s) begut(s)",
  "WhiskyDB — Sammlung": "WhiskyDB — Col·lecció",
  "Whiskybase-ID (optional)": "ID de Whiskybase (opcional)",
  "Whiskybase-Link (optional)": "Enllaç de Whiskybase (opcional)",
  "Wie lange offen (Min.)": "Oberta (min)",
  "Wieder kaufen": "Torna a comprar",
  "Wiederkauf": "Recompra",
  "Wishlist-Übersicht": "Resum de la llista de desitjos",
  "Währung": "Moneda",
  "Zeitüberschreitung — bitte erneut versuchen.": "Temps d'espera esgotat — torna a provar.",
  "Zu kaufen": "Per comprar",
  "Zur Sammlung hinzufügen": "Afegeix a la col·lecció",
  "Zur Verkostung springen": "Salta al tast",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia no disponible:",
  "aus der Sammlung,": "de la col·lecció,",
  "außerhalb)": "fora)",
  "davon mit Marktwert": "dels quals amb valor de mercat",
  "endgültig löschen — inklusive aller Exemplare?": "suprimeix definitivament — incloent-hi totes les ampolles?",
  "falls abweichend von der Destillerie": "si és diferent de la destil·leria",
  "geöffnet": "oberta",
  "geöffnet am": "oberta el",
  "keine Flasche": "cap ampolla",
  "leer": "buida",
  "leer seit": "buida des de",
  "nicht torfig": "no de torba",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "fes la foto amb l'aplicació de càmera i després selecciona-la a la galeria, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "o connecta't via https (URL externa / Nabu Casa) per a la captura directa.",
  "torfig": "de torba",
  "versiegelt": "segellada",
  "von": "de",
  "z. B. 16 Year Old": "p. ex. 16 Year Old",
  "z. B. 16, leer bei NAS": "p. ex. 16, buit per a NAS",
  "z. B. Bar Le Malt": "p. ex. Le Malt bar",
  "z. B. Islay": "p. ex. Islay",
  "z. B. Lagavulin": "p. ex. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "p. ex. Lagavulin 16 Years Old",
  "z. B. Schottland": "p. ex. Escòcia",
  "z. B. Talisker 18 Years Old": "p. ex. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "p. ex. armari del saló",
  "z. B. leicht, mittel, stark": "p. ex. lleuger, mitjà, intens",
  "z. B. whisky.de": "p. ex. whisky.de",
  "Öffnen": "Obre",
  "Ø": "mitj.",
  "Ø gesamt": "Mitjana total",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Edita",
  "➕ Exemplar hinzufügen": "➕ Afegeix ampolla",
  "➕ Hinzufügen": "➕ Afegeix",
  "⭐ Notizen & Medien": "⭐ Notes i mitjans",
  "🌍 Herkunft": "🌍 Origen",
  "🏷️ Klassifikation": "🏷️ Classificació",
  "👃 Eigene Notizen": "👃 Notes pròpies",
  "👃 Verkostung": "👃 Tast",
  "💰 Persönliche Sammlung": "💰 Col·lecció personal",
  "📊 Sammlungs-Statistiken": "📊 Estadístiques de la col·lecció",
  "📊 Statistiken": "📊 Estadístiques",
  "📥 Beim Anlegen": "📥 En crear",
  "📦 Abfüllung": "📦 Embotellament",
  "📷 Aufnehmen": "📷 Captura",
  "📷 Foto aufnehmen": "📷 Fes una foto",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Cerca valor de mercat i etiqueta",
  "🔎 Foto wird analysiert…": "🔎 S'està analitzant la foto…",
  "🔎 Name, Destillerie, Region…": "🔎 Nom, destil·leria, regió…",
  "🔓 Offizielle Noten aufdecken": "🔓 Revela les notes oficials",
  "🔗 Externe Referenzen": "🔗 Referències externes",
  "🔬 Eigenschaften": "🔬 Propietats",
  "🖼️ Galerie": "🖼️ Galeria",
  "🗑️ Löschen": "🗑️ Suprimeix",
  "🚫 Etikett verwerfen": "🚫 Descarta l'etiqueta",
  "🛢️ Fassreifung": "🛢️ Maduració en bota",
  "🥂 Außerhalb der Sammlung": "🥂 Fora de la col·lecció",
  "🥂 Getrunkene": "🥂 Acabats",
  "🥂 Verkostung": "🥂 Tast",
  "🥂 Verkostung bearbeiten": "🥂 Edita el tast",
  "🥂 Verkostung hinzufügen": "🥂 Afegeix un tast",
  "🥂 Verkostungen": "🥂 Tastos",
  "🥃 Identität": "🥃 Identitat",
  "🥃 Sammlung": "🥃 Col·lecció",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Col·lecció",
},
"el": {
  "Nur für Administratoren.": "Μόνο για διαχειριστές.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Πάρα πολλά αιτήματα — περιμένετε λίγο και δοκιμάστε ξανά.",
  "Bild zu groß (max. 8 MB).": "Η εικόνα είναι πολύ μεγάλη (μέγ. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Μη υποστηριζόμενη μορφή εικόνας (μόνο PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Απόρριψη αλλαγών;",
  "Verwerfen": "Απόρριψη",  "% verbleibend": "% απομένει",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Ρυθμίσεις → Εφαρμογές → Home Assistant → Άδειες → Κάμερα). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Χωρίς χρησιμοποιήσιμα πεδία.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Το κλειδί API δεν είναι έγκυρο ή απορρίφθηκε από τον πάροχο.",
  "Abbrechen": "Άκυρο",
  "Abfülljahr": "Έτος εμφιάλωσης",
  "Abgang": "Επίλογος",
  "Aktualisieren": "Ενημέρωση",
  "Aktueller geschätzter Wert": "Τρέχουσα εκτιμώμενη αξία",
  "Alkoholgehalt (% vol)": "Αλκοολικός βαθμός (% vol)",
  "Alle Arten": "Όλοι οι τύποι",
  "Alle Status": "Όλες οι καταστάσεις",
  "Alle Typen": "Όλοι οι τύποι",
  "Alle Verdicts": "Όλες οι κρίσεις",
  "Allgemeine Notizen": "Γενικές σημειώσεις",
  "Als leer markieren": "Σήμανση ως κενό",
  "Alter (Jahre)": "Ηλικία (έτη)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Αναλύει την ετικέτα με AI — έλεγξε τα αποτελέσματα πριν την αποθήκευση.",
  "Anfangsstatus": "Αρχική κατάσταση",
  "Anlass": "Αφορμή",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Η απάντηση διακόπηκε — δοκίμασε ξανά με πιο ευκρινή φωτογραφία.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Η απάντηση του AI δεν είναι αναγνώσιμη — δοκίμασε ξανά.",
  "Anzahl": "Ποσότητα",
  "Art": "Τύπος",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Δεν αναγνωρίστηκε χρήσιμη πληροφορία στη φωτογραφία — συμπλήρωσέ τη χειροκίνητα.",
  "Aufmachung": "Παρουσίαση",
  "Ausgewählte Felder übernehmen": "Εφαρμογή επιλεγμένων πεδίων",
  "Bar": "Μπαρ",
  "Barcode": "Barcode",
  "Basis: Kaufpreis": "Βάση: τιμή αγοράς",
  "Basis: Marktwert": "Βάση: αξία αγοράς",
  "Batch": "Παρτίδα",
  "Bei Freunden": "Σε φίλους",
  "Bereits gepflegt — nichts zu ergänzen.": "Ήδη τηρείται — τίποτα προς προσθήκη.",
  "Beste zuerst": "Καλύτερα πρώτα",
  "Bewertung": "Βαθμολογία",
  "Bewertung (/5)": "Βαθμολογία (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Μέχρι τότε, η διαδρομή μέσω της γκαλερί λειτουργεί.",
  "Datum": "Ημερομηνία",
  "Datum unbekannt": "Άγνωστη ημερομηνία",
  "Der Name des Whiskys ist erforderlich.": "Το όνομα του ουίσκι είναι υποχρεωτικό.",
  "Destillationsjahr": "Έτος απόσταξης",
  "Destillerie": "Αποστακτήριο",
  "Destillerien": "Αποστακτήρια",
  "Diese Verkostung löschen": "Διαγραφή αυτής της γευσιγνωσίας",
  "Diese Verkostung löschen?": "Διαγραφή αυτής της γευσιγνωσίας;",
  "Dieses Exemplar entfernen?": "Αφαίρεση αυτού του μπουκαλιού;",
  "Differenz (Markt − Kauf)": "Διαφορά (αγορά − αγορά)",
  "Durchschnittsalter (Jahre)": "Μέση ηλικία (έτη)",
  "Edition": "Έκδοση",
  "Eigene Flasche": "Δικό μου μπουκάλι",
  "Einträge": "Εγγραφές",
  "Einträge,": "εγγραφές,",
  "Einträgen angezeigt (": "εμφανίζονται εγγραφές (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Υποβαθμολογίες (0–5, βήματα 0,25)",
  "Enddatum unbekannt": "Άγνωστη ημερομηνία λήξης",
  "Entfernen": "Αφαίρεση",
  "Entscheidung vom": "Απόφαση της",
  "Ergebnisse der Erkennung": "Αποτελέσματα αναγνώρισης",
  "Etikett": "Ετικέτα",
  "Etikett verwerfen?": "Απόρριψη της εικόνας ετικέτας;",
  "Etikettenfoto (URL)": "Φωτογραφία ετικέτας (URL)",
  "Expression / Cuvée": "Έκφραση / cuvée",
  "Externe ID": "Εξωτερικό ID",
  "Externer Link": "Εξωτερικός σύνδεσμος",
  "Fassnummer": "Αριθμός βαρελιού",
  "Fasstyp": "Τύπος βαρελιού",
  "Fehler:": "Σφάλμα:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "πεδίο(α) αναγνωρίστηκε(αν) και εφαρμόστηκε(αν) αυτόματα — έλεγξε και αποθήκευσε.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "πεδίο(α) εφαρμόστηκε(αν) — έλεγξε και αποθήκευσε.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Τα πεδία εφαρμόζονται αυτόματα στη φόρμα παρακάτω (εκτός όσων έχουν ήδη συμπληρωθεί χειροκίνητα) — προσαρμόστε τα κουτάκια και κάντε κλικ στο «Εφαρμογή». Τίποτα δεν αποθηκεύεται μέχρι να υποβάλετε τη φόρμα.",
  "Festival": "Φεστιβάλ",
  "Finish (Cask Finish)": "Επίλογος (finish σε βαρέλι)",
  "Flasche": "Μπουκάλι",
  "Flaschen": "Μπουκάλια",
  "Flaschen)": "μπουκάλια)",
  "Flaschennummer": "Αριθμός μπουκαλιού",
  "Foto (URL)": "Φωτογραφία (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Φωτογραφία από τη γκαλερί: η άμεση πρόσβαση στην κάμερα είναι δυνατή μόνο μέσω ασφαλών ",
  "Foto konnte nicht gelesen werden.": "Η φωτογραφία δεν μπόρεσε να διαβαστεί.",
  "Foto leer oder unlesbar.": "Η φωτογραφία είναι κενή ή δυσανάγνωστη.",
  "Füllstand": "Επίπεδο πλήρωσης",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Για ουίσκι που απλώς δοκίμασες (μπαρ, σε φίλους, γευσιγνωσία) — χωρίς προσθήκη στη συλλογή.",
  "Gaumen": "Ουρανίσκος",
  "Gesamtkonfidenz:": "Συνολική εμπιστοσύνη:",
  "Gesamtzahl produzierter Flaschen": "Συνολικός αριθμός παραχθέντων μπουκαλιών",
  "Geschmack": "Γεύση",
  "Gesellschaft": "Παρέα",
  "Geöffnet": "Ανοιχτό",
  "Glas": "Ποτήρι",
  "Hinzufügen": "Προσθήκη",
  "Hoch": "Υψηλή",
  "Ja": "Ναι",
  "Jahre": "έτη",
  "KI-Dienst momentan nicht erreichbar.": "Η υπηρεσία AI δεν είναι διαθέσιμη αυτή τη στιγμή.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Πρόσβαση στην κάμερα απορρίφθηκε — έλεγξε τα δικαιώματα της εφαρμογής Home Assistant ",
  "Kaufdatum": "Ημερομηνία αγοράς",
  "Kaufort": "Τόπος αγοράς",
  "Kaufpreis": "Τιμή αγοράς",
  "Kaufwert (Bestand)": "Αξία αγοράς (απόθεμα)",
  "Kaufwert": "Αξία αγοράς",
  "Voll": "Γεμάτη",
  "Angebrochen": "Ανοιγμένη",
  "Bestand": "Απόθεμα",
  "Gesamt": "Σύνολο",
  "mit Kaufpreis": "με τιμή αγοράς",
  "Kein Bild hinterlegt": "Δεν έχει αποθηκευτεί εικόνα",
  "Kein Exemplar.": "Κανένα μπουκάλι.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Δεν έχει ρυθμιστεί κλειδί API AI — ορίστε το στις ρυθμίσεις της ενσωμάτωσης ή εισαγάγετε τα δεδομένα χειροκίνητα.",
  "Kein Modell mit diesem API-Key erreichbar.": "Κανένα μοντέλο δεν είναι προσβάσιμο με αυτό το κλειδί API.",
  "Keine Einträge entsprechen diesen Filtern.": "Καμία εγγραφή δεν αντιστοιχεί σε αυτά τα φίλτρα.",
  "Keine Verknüpfung": "Χωρίς σύνδεση",
  "Kommentar": "Σχόλιο",
  "Komplexität": "Πολυπλοκότητα",
  "Kühlfiltration": "Ψυχρή διήθηση",
  "Laden": "Κατάστημα",
  "Lagerort": "Τοποθεσία αποθήκευσης",
  "Land": "Χώρα",
  "Leer": "Κενό",
  "Leer seit": "Κενό από",
  "Lieblinge": "Αγαπημένα",
  "Lieblingsflasche": "Αγαπημένο μπουκάλι",
  "Limitierte Edition": "Περιορισμένη έκδοση",
  "Marke": "Μάρκα",
  "Marktwert (Bestand)": "Αξία αγοράς (απόθεμα)",
  "Marktwert (Fachhandelspreis)": "Αξία αγοράς (τιμή λιανικής)",
  "Marktwert-Datum": "Ημερομηνία αξίας αγοράς",
  "Marktwert-Quelle": "Πηγή αξίας αγοράς",
  "Mittel": "Μεσαίο",
  "Nach Destillerie": "Ανά αποστακτήριο",
  "Nach Land": "Ανά χώρα",
  "Nach Region": "Ανά περιοχή",
  "Nach Typ": "Ανά τύπο",
  "Name *": "Όνομα *",
  "Nase": "Μύτη",
  "Natürliche Farbe": "Φυσικό χρώμα",
  "Nein": "Όχι",
  "Neueste zuerst": "Νεότερα πρώτα",
  "Nicht angegeben": "Δεν έχει οριστεί",
  "Nicht einsortiert": "Μη τοποθετημένο σε ράφι",
  "Nie wieder": "Ποτέ ξανά",
  "Niedrig": "Χαμηλή",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Δεν υπάρχει ακόμη ουίσκι — κάνε κλικ στο ➕ Προσθήκη για να ξεκινήσεις τη συλλογή σου.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Καμία γευσιγνωσία ακόμη — δημιούργησε μία μέσω «🥂 Γευσιγνωσία».",
  "Noch keine geleerten Flaschen oder Samples.": "Κανένα άδειο μπουκάλι ή δείγμα ακόμη.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Κανένα τελειωμένο ουίσκι ακόμη — σήμανε ένα μπουκάλι ως κενό ή πρόσθεσε γευσιγνωσία εκτός συλλογής.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Μόνο σε τιμή X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Συμπληρώνονται μόνο τα κενά πεδία· η τιμή αγοράς παραμένει ανέπαφη.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Ως αξία αγοράς μόνο κανονικές τιμές λιανικής (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — όχι τιμές προσφοράς ή dumping πυλών.",
  "Offizielle Bewertung (/5)": "Επίσημη βαθμολογία (/5)",
  "Offizielle/externe Noten": "Επίσημες/εξωτερικές σημειώσεις",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Επίσημες/εξωτερικές σημειώσεις (τυφλά — ορατές μόνο μετά την αποκάλυψη)",
  "Ort der Verkostung": "Τόπος γευσιγνωσίας",
  "Persönliche Anmerkungen": "Προσωπικές σημειώσεις",
  "Persönliche Bewertung (/5)": "Προσωπική βαθμολογία (/5)",
  "Phenole (ppm)": "Φαινόλες (ppm)",
  "Platz": "Θέση",
  "Preislimit (€)": "Όριο τιμής (€)",
  "Recherche fehlgeschlagen:": "Η έρευνα απέτυχε:",
  "Recherche läuft…": "Έρευνα σε εξέλιξη…",
  "Regal": "Ράφι",
  "Region": "Περιοχή",
  "Reifungsdauer (Jahre)": "Ωρίμανση (έτη)",
  "Reifungsübersicht": "Επισκόπηση ωρίμανσης",
  "Sample": "Δείγμα",
  "Schließen": "Κλείσιμο",
  "Sonstiges": "Άλλο",
  "Speichern": "Αποθήκευση",
  "Standort der Destillerie": "Τοποθεσία αποστακτηρίου",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Υπέρβαση ημερήσιου ορίου παρόχου AI — δοκίμασε αύριο ή εισήγαγε τα δεδομένα χειροκίνητα.",
  "Torfig": "Τυρφώδες",
  "Torfigkeit": "Τυρφώδες",
  "Typ": "Τύπος",
  "Unabhängige Abfüllung": "Ανεξάρτητη εμφιάλωση",
  "Unabhängiger Abfüller": "Ανεξάρτητος εμφιαλωτής",
  "Unbekannt": "Άγνωστο",
  "Unbekannter Fehler.": "Άγνωστο σφάλμα.",
  "Ungültiger Füllstand (0 bis 100).": "Μη έγκυρο επίπεδο πλήρωσης (0–100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "συνδέσεις (https) είναι δυνατές. Δεν είναι σφάλμα του WhiskyDB — ",
  "Verknüpft mit": "Συνδεδεμένο με",
  "Verknüpfung zur Sammlung": "Σύνδεση με τη συλλογή",
  "Verkostet am": "Δοκιμάστηκε στις",
  "Verkostung": "Γευσιγνωσία",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Μια γευσιγνωσία ως ξεχωριστό γεγονός — συνδεδεμένη με μπουκάλι συλλογής ή ελεύθερη (δείγμα, μπαρ, μπουκάλι τρίτου).",
  "Verkostungen": "γευσιγνωσίες",
  "Versiegelt": "Σφραγισμένο",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Διαχειρίσου τη συλλογή ουίσκι σου: λεπτομερείς εγγραφές, αναγνώριση φωτογραφιών με AI, στατιστικά.",
  "Volumen (ml)": "Όγκος (ml)",
  "Wasser dazu": "Προστέθηκε νερό",
  "Wert (aktueller Bestand)": "Αξία (τρέχον απόθεμα)",
  "Wert pro Dram": "Αξία ανά dram",
  "Wert-Metaebene": "Μετα-επίπεδο αξίας",
  "Whisky bearbeiten": "Επεξεργασία ουίσκι",
  "Whisky hinzufügen": "Προσθήκη ουίσκι",
  "Whisky(s) getrunken": "ουίσκι καταναλώθηκε",
  "WhiskyDB — Sammlung": "WhiskyDB — Συλλογή",
  "Whiskybase-ID (optional)": "ID Whiskybase (προαιρετικό)",
  "Whiskybase-Link (optional)": "Σύνδεσμος Whiskybase (προαιρετικός)",
  "Wie lange offen (Min.)": "Ανοιχτό (λεπτά)",
  "Wieder kaufen": "Αγορά ξανά",
  "Wiederkauf": "Επαναγορά",
  "Wishlist-Übersicht": "Επισκόπηση λίστας επιθυμιών",
  "Währung": "Νόμισμα",
  "Zeitüberschreitung — bitte erneut versuchen.": "Λήξη χρόνου — δοκίμασε ξανά.",
  "Zu kaufen": "Προς αγορά",
  "Zur Sammlung hinzufügen": "Προσθήκη στη συλλογή",
  "Zur Verkostung springen": "Μετάβαση στη γευσιγνωσία",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia μη διαθέσιμο:",
  "aus der Sammlung,": "από τη συλλογή,",
  "außerhalb)": "εκτός)",
  "davon mit Marktwert": "εκ των οποίων με αξία αγοράς",
  "endgültig löschen — inklusive aller Exemplare?": "οριστική διαγραφή — συμπεριλαμβανομένων όλων των μπουκαλιών;",
  "falls abweichend von der Destillerie": "αν διαφέρει από το αποστακτήριο",
  "geöffnet": "ανοιχτό",
  "geöffnet am": "άνοιξε στις",
  "keine Flasche": "κανένα μπουκάλι",
  "leer": "κενό",
  "leer seit": "κενό από",
  "nicht torfig": "μη τυρφώδες",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "βγάλε τη φωτογραφία με την εφαρμογή κάμερας και μετά επίλεξέ την στη γκαλερί, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "ή συνδέσου μέσω https (εξωτερικό URL / Nabu Casa) για άμεση λήψη.",
  "torfig": "τυρφώδες",
  "versiegelt": "σφραγισμένο",
  "von": "από",
  "z. B. 16 Year Old": "π.χ. 16 Year Old",
  "z. B. 16, leer bei NAS": "π.χ. 16, κενό για NAS",
  "z. B. Bar Le Malt": "π.χ. Le Malt bar",
  "z. B. Islay": "π.χ. Islay",
  "z. B. Lagavulin": "π.χ. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "π.χ. Lagavulin 16 Years Old",
  "z. B. Schottland": "π.χ. Σκωτία",
  "z. B. Talisker 18 Years Old": "π.χ. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "π.χ. ντουλάπα σαλονιού",
  "z. B. leicht, mittel, stark": "π.χ. ελαφρύ, μεσαίο, έντονο",
  "z. B. whisky.de": "π.χ. whisky.de",
  "Öffnen": "Άνοιγμα",
  "Ø": "μ.ό.",
  "Ø gesamt": "Συνολικός Μ.Ο.",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Επεξεργασία",
  "➕ Exemplar hinzufügen": "➕ Προσθήκη μπουκαλιού",
  "➕ Hinzufügen": "➕ Προσθήκη",
  "⭐ Notizen & Medien": "⭐ Σημειώσεις & πολυμέσα",
  "🌍 Herkunft": "🌍 Προέλευση",
  "🏷️ Klassifikation": "🏷️ Ταξινόμηση",
  "👃 Eigene Notizen": "👃 Δικές σου σημειώσεις",
  "👃 Verkostung": "👃 Γευσιγνωσία",
  "💰 Persönliche Sammlung": "💰 Προσωπική συλλογή",
  "📊 Sammlungs-Statistiken": "📊 Στατιστικά συλλογής",
  "📊 Statistiken": "📊 Στατιστικά",
  "📥 Beim Anlegen": "📥 Κατά τη δημιουργία",
  "📦 Abfüllung": "📦 Εμφιάλωση",
  "📷 Aufnehmen": "📷 Λήψη",
  "📷 Foto aufnehmen": "📷 Βγάλε φωτογραφία",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Έρευνα αξίας αγοράς & ετικέτας",
  "🔎 Foto wird analysiert…": "🔎 Η φωτογραφία αναλύεται…",
  "🔎 Name, Destillerie, Region…": "🔎 Όνομα, αποστακτήριο, περιοχή…",
  "🔓 Offizielle Noten aufdecken": "🔓 Αποκάλυψη επίσημων σημειώσεων",
  "🔗 Externe Referenzen": "🔗 Εξωτερικές αναφορές",
  "🔬 Eigenschaften": "🔬 Ιδιότητες",
  "🖼️ Galerie": "🖼️ Γκαλερί",
  "🗑️ Löschen": "🗑️ Διαγραφή",
  "🚫 Etikett verwerfen": "🚫 Απόρριψη ετικέτας",
  "🛢️ Fassreifung": "🛢️ Ωρίμανση σε βαρέλι",
  "🥂 Außerhalb der Sammlung": "🥂 Εκτός συλλογής",
  "🥂 Getrunkene": "🥂 Τελειωμένα",
  "🥂 Verkostung": "🥂 Γευσιγνωσία",
  "🥂 Verkostung bearbeiten": "🥂 Επεξεργασία γευσιγνωσίας",
  "🥂 Verkostung hinzufügen": "🥂 Προσθήκη γευσιγνωσίας",
  "🥂 Verkostungen": "🥂 Γευσιγνωσίες",
  "🥃 Identität": "🥃 Ταυτότητα",
  "🥃 Sammlung": "🥃 Συλλογή",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Συλλογή",
},
"id": {
  "Nur für Administratoren.": "Hanya administrator.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Terlalu banyak permintaan — tunggu sebentar dan coba lagi.",
  "Bild zu groß (max. 8 MB).": "Gambar terlalu besar (maks. 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Format gambar tidak didukung (hanya PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Buang perubahan?",
  "Verwerfen": "Buang",  "% verbleibend": "% tersisa",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Pengaturan → Aplikasi → Home Assistant → Izin → Kamera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Tidak ada kolom yang dapat digunakan.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Kunci API tidak valid atau ditolak oleh penyedia.",
  "Abbrechen": "Batal",
  "Abfülljahr": "Tahun pembotolan",
  "Abgang": "Finish",
  "Aktualisieren": "Perbarui",
  "Aktueller geschätzter Wert": "Perkiraan nilai saat ini",
  "Alkoholgehalt (% vol)": "Kadar alkohol (% vol)",
  "Alle Arten": "Semua jenis",
  "Alle Status": "Semua status",
  "Alle Typen": "Semua jenis",
  "Alle Verdicts": "Semua putusan",
  "Allgemeine Notizen": "Catatan umum",
  "Als leer markieren": "Tandai kosong",
  "Alter (Jahre)": "Usia (tahun)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Menganalisis label dengan AI — periksa hasilnya sebelum menyimpan.",
  "Anfangsstatus": "Status awal",
  "Anlass": "Acara",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Jawaban terpotong — coba lagi dengan foto yang lebih tajam.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Jawaban AI tidak terbaca — coba lagi.",
  "Anzahl": "Jumlah",
  "Art": "Jenis",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Tidak ada informasi yang dapat dikenali dari foto — isi manual.",
  "Aufmachung": "Presentasi",
  "Ausgewählte Felder übernehmen": "Terapkan kolom terpilih",
  "Bar": "Bar",
  "Barcode": "Barcode",
  "Basis: Kaufpreis": "Dasar: harga beli",
  "Basis: Marktwert": "Dasar: nilai pasar",
  "Batch": "Batch",
  "Bei Freunden": "Di teman",
  "Bereits gepflegt — nichts zu ergänzen.": "Sudah dipelihara — tidak ada yang perlu ditambahkan.",
  "Beste zuerst": "Terbaik dulu",
  "Bewertung": "Peringkat",
  "Bewertung (/5)": "Peringkat (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Sampai saat itu, jalur melalui galeri tetap berfungsi.",
  "Datum": "Tanggal",
  "Datum unbekannt": "Tanggal tidak diketahui",
  "Der Name des Whiskys ist erforderlich.": "Nama wiski wajib diisi.",
  "Destillationsjahr": "Tahun penyulingan",
  "Destillerie": "Penyulingan",
  "Destillerien": "Penyulingan",
  "Diese Verkostung löschen": "Hapuspencicipan ini",
  "Diese Verkostung löschen?": "Hapuspencicipan ini?",
  "Dieses Exemplar entfernen?": "Hapus botol ini?",
  "Differenz (Markt − Kauf)": "Selisih (pasar − beli)",
  "Durchschnittsalter (Jahre)": "Usia rata-rata (tahun)",
  "Edition": "Edisi",
  "Eigene Flasche": "Botol sendiri",
  "Einträge": "Entri",
  "Einträge,": "entri,",
  "Einträgen angezeigt (": "entri ditampilkan (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Sub-skor (0–5, langkah 0,25)",
  "Enddatum unbekannt": "Tanggal berakhir tidak diketahui",
  "Entfernen": "Hapus",
  "Entscheidung vom": "Keputusan dari",
  "Ergebnisse der Erkennung": "Hasil pengenalan",
  "Etikett": "Label",
  "Etikett verwerfen?": "Buang gambar label?",
  "Etikettenfoto (URL)": "Foto label (URL)",
  "Expression / Cuvée": "Ekspresi / cuvée",
  "Externe ID": "ID eksternal",
  "Externer Link": "Tautan eksternal",
  "Fassnummer": "Nomor cask",
  "Fasstyp": "Jenis cask",
  "Fehler:": "Kesalahan:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "kolom dikenali dan diterapkan otomatis — periksa dan simpan.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "kolom diterapkan — periksa dan simpan.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Kolom diterapkan otomatis ke formulir di bawah (kecuali yang sudah diisi manual) — sesuaikan kotak centang, lalu klik \"Terapkan\". Tidak ada yang disimpan sampai Anda mengirim formulir.",
  "Festival": "Festival",
  "Finish (Cask Finish)": "Finish (finish cask)",
  "Flasche": "Botol",
  "Flaschen": "Botol",
  "Flaschen)": "botol)",
  "Flaschennummer": "Nomor botol",
  "Foto (URL)": "Foto (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Foto dari galeri: Akses kamera langsung hanya tersedia melalui ",
  "Foto konnte nicht gelesen werden.": "Foto tidak dapat dibaca.",
  "Foto leer oder unlesbar.": "Foto kosong atau tidak terbaca.",
  "Füllstand": "Level isi",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Untuk wiski yang baru Anda cicipi (bar, di teman, tasting) — tanpa menambahkannya ke koleksi.",
  "Gaumen": "Langit-langit",
  "Gesamtkonfidenz:": "Keyakinan total:",
  "Gesamtzahl produzierter Flaschen": "Jumlah total botol yang diproduksi",
  "Geschmack": "Rasa",
  "Gesellschaft": "Perusahaan",
  "Geöffnet": "Terbuka",
  "Glas": "Gelas",
  "Hinzufügen": "Tambah",
  "Hoch": "Tinggi",
  "Ja": "Ya",
  "Jahre": "tahun",
  "KI-Dienst momentan nicht erreichbar.": "Layanan AI saat ini tidak tersedia.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Akses kamera ditolak — periksa izin aplikasi Home Assistant ",
  "Kaufdatum": "Tanggal beli",
  "Kaufort": "Tempat beli",
  "Kaufpreis": "Harga beli",
  "Kaufwert (Bestand)": "Nilai beli (stok)",
  "Kaufwert": "Nilai pembelian",
  "Voll": "Penuh",
  "Angebrochen": "Sudah dibuka",
  "Bestand": "Stok",
  "Gesamt": "Total",
  "mit Kaufpreis": "dengan harga beli",
  "Kein Bild hinterlegt": "Tidak ada gambar tersimpan",
  "Kein Exemplar.": "Tidak ada botol.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Tidak ada kunci API AI yang dikonfigurasi — atur di pengaturan integrasi atau masukkan data secara manual.",
  "Kein Modell mit diesem API-Key erreichbar.": "Tidak ada model yang dapat dijangkau dengan kunci API ini.",
  "Keine Einträge entsprechen diesen Filtern.": "Tidak ada entri yang cocok dengan filter ini.",
  "Keine Verknüpfung": "Tidak ada tautan",
  "Kommentar": "Komentar",
  "Komplexität": "Kompleksitas",
  "Kühlfiltration": "Penyaringan dingin",
  "Laden": "Toko",
  "Lagerort": "Lokasi penyimpanan",
  "Land": "Negara",
  "Leer": "Kosong",
  "Leer seit": "Kosong sejak",
  "Lieblinge": "Favorit",
  "Lieblingsflasche": "Botol favorit",
  "Limitierte Edition": "Edisi terbatas",
  "Marke": "Merek",
  "Marktwert (Bestand)": "Nilai pasar (stok)",
  "Marktwert (Fachhandelspreis)": "Nilai pasar (harga ritel)",
  "Marktwert-Datum": "Tanggal nilai pasar",
  "Marktwert-Quelle": "Sumber nilai pasar",
  "Mittel": "Sedang",
  "Nach Destillerie": "Per penyulingan",
  "Nach Land": "Per negara",
  "Nach Region": "Per wilayah",
  "Nach Typ": "Per jenis",
  "Name *": "Nama *",
  "Nase": "Hidung",
  "Natürliche Farbe": "Warna alami",
  "Nein": "Tidak",
  "Neueste zuerst": "Terbaru dulu",
  "Nicht angegeben": "Tidak ditentukan",
  "Nicht einsortiert": "Belum ditempatkan di rak",
  "Nie wieder": "Tidak akan pernah lagi",
  "Niedrig": "Rendah",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Belum ada wiski — klik ➕ Tambah untuk memulai koleksi Anda.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Belum adapencicipan — buat satu melalui \"🥂 Tasting\".",
  "Noch keine geleerten Flaschen oder Samples.": "Belum ada botol kosong atau sampel.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Belum ada wiski yang habis — tandai botol sebagai kosong atau tambahkanpencicipan di luar koleksi.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Hanya pada harga X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Hanya kolom kosong yang diisi; harga beli tetap tidak tersentuh.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Sebagai nilai pasar hanya harga ritel biasa (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — tanpa harga promo atau dumping portal.",
  "Offizielle Bewertung (/5)": "Peringkat resmi (/5)",
  "Offizielle/externe Noten": "Catatan resmi/eksternal",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Catatan resmi/eksternal (buta — hanya terlihat setelah diungkap)",
  "Ort der Verkostung": "Tempatpencicipan",
  "Persönliche Anmerkungen": "Catatan pribadi",
  "Persönliche Bewertung (/5)": "Peringkat pribadi (/5)",
  "Phenole (ppm)": "Fenol (ppm)",
  "Platz": "Slot",
  "Preislimit (€)": "Batas harga (€)",
  "Recherche fehlgeschlagen:": "Riset gagal:",
  "Recherche läuft…": "Riset sedang berjalan…",
  "Regal": "Rak",
  "Region": "Wilayah",
  "Reifungsdauer (Jahre)": "Pematangan (tahun)",
  "Reifungsübersicht": "Ringkasan pematangan",
  "Sample": "Sampel",
  "Schließen": "Tutup",
  "Sonstiges": "Lainnya",
  "Speichern": "Simpan",
  "Standort der Destillerie": "Lokasi penyulingan",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Batas harian penyedia AI terlampaui — coba besok atau masukkan data secara manual.",
  "Torfig": "Ber-perokok",
  "Torfigkeit": "Tingkat perokok",
  "Typ": "Jenis",
  "Unabhängige Abfüllung": "Pembotolan independen",
  "Unabhängiger Abfüller": "Pembotol independen",
  "Unbekannt": "Tidak diketahui",
  "Unbekannter Fehler.": "Kesalahan tidak diketahui.",
  "Ungültiger Füllstand (0 bis 100).": "Level isi tidak valid (0 sampai 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "koneksi (https) dimungkinkan. Ini bukan kesalahan WhiskyDB — ",
  "Verknüpft mit": "Ditautkan ke",
  "Verknüpfung zur Sammlung": "Tautkan ke koleksi",
  "Verkostet am": "Dicicipi pada",
  "Verkostung": "Tasting",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Sebuah tasting sebagai peristiwa tersendiri — ditautkan ke botol koleksi atau berdiri sendiri (sampel, bar, botol orang lain).",
  "Verkostungen": "tasting",
  "Versiegelt": "Tersegel",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Kelola koleksi wiski Anda: entri terperinci, pengenalan foto dengan AI, statistik.",
  "Volumen (ml)": "Volume (ml)",
  "Wasser dazu": "Air ditambahkan",
  "Wert (aktueller Bestand)": "Nilai (stok saat ini)",
  "Wert pro Dram": "Nilai per dram",
  "Wert-Metaebene": "Level meta nilai",
  "Whisky bearbeiten": "Edit wiski",
  "Whisky hinzufügen": "Tambah wiski",
  "Whisky(s) getrunken": "wiski diminum",
  "WhiskyDB — Sammlung": "WhiskyDB — Koleksi",
  "Whiskybase-ID (optional)": "ID Whiskybase (opsional)",
  "Whiskybase-Link (optional)": "Tautan Whiskybase (opsional)",
  "Wie lange offen (Min.)": "Terbuka (mnt)",
  "Wieder kaufen": "Beli lagi",
  "Wiederkauf": "Pembelian ulang",
  "Wishlist-Übersicht": "Ikhtisar wishlist",
  "Währung": "Mata uang",
  "Zeitüberschreitung — bitte erneut versuchen.": "Waktu habis — coba lagi.",
  "Zu kaufen": "Untuk dibeli",
  "Zur Sammlung hinzufügen": "Tambah ke koleksi",
  "Zur Verkostung springen": "Loncat ke tasting",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia tidak tersedia:",
  "aus der Sammlung,": "dari koleksi,",
  "außerhalb)": "di luar)",
  "davon mit Marktwert": "di antaranya dengan nilai pasar",
  "endgültig löschen — inklusive aller Exemplare?": "hapus permanen — termasuk semua botol?",
  "falls abweichend von der Destillerie": "jika berbeda dari penyulingan",
  "geöffnet": "terbuka",
  "geöffnet am": "dibuka pada",
  "keine Flasche": "tidak ada botol",
  "leer": "kosong",
  "leer seit": "kosong sejak",
  "nicht torfig": "tidak ber-perokok",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "ambil foto dengan aplikasi kamera Anda lalu pilihnya di galeri, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "atau hubungkan melalui https (URL eksternal / Nabu Casa) untuk pengambilan langsung.",
  "torfig": "ber-perokok",
  "versiegelt": "tersegel",
  "von": "dari",
  "z. B. 16 Year Old": "mis. 16 Year Old",
  "z. B. 16, leer bei NAS": "mis. 16, kosong untuk NAS",
  "z. B. Bar Le Malt": "mis. Le Malt bar",
  "z. B. Islay": "mis. Islay",
  "z. B. Lagavulin": "mis. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "mis. Lagavulin 16 Years Old",
  "z. B. Schottland": "mis. Skotlandia",
  "z. B. Talisker 18 Years Old": "mis. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "mis. lemari ruang tamu",
  "z. B. leicht, mittel, stark": "mis. ringan, sedang, kuat",
  "z. B. whisky.de": "mis. whisky.de",
  "Öffnen": "Buka",
  "Ø": "rata-rata",
  "Ø gesamt": "Total rata-rata",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Edit",
  "➕ Exemplar hinzufügen": "➕ Tambah botol",
  "➕ Hinzufügen": "➕ Tambah",
  "⭐ Notizen & Medien": "⭐ Catatan & media",
  "🌍 Herkunft": "🌍 Asal",
  "🏷️ Klassifikation": "🏷️ Klasifikasi",
  "👃 Eigene Notizen": "👃 Catatan sendiri",
  "👃 Verkostung": "👃 Tasting",
  "💰 Persönliche Sammlung": "💰 Koleksi pribadi",
  "📊 Sammlungs-Statistiken": "📊 Statistik koleksi",
  "📊 Statistiken": "📊 Statistik",
  "📥 Beim Anlegen": "📥 Saat membuat",
  "📦 Abfüllung": "📦 Pembotolan",
  "📷 Aufnehmen": "📷 Ambil",
  "📷 Foto aufnehmen": "📷 Ambil foto",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Riset nilai pasar & label",
  "🔎 Foto wird analysiert…": "🔎 Foto sedang dianalisis…",
  "🔎 Name, Destillerie, Region…": "🔎 Nama, penyulingan, wilayah…",
  "🔓 Offizielle Noten aufdecken": "🔓 Ungkap catatan resmi",
  "🔗 Externe Referenzen": "🔗 Referensi eksternal",
  "🔬 Eigenschaften": "🔬 Properti",
  "🖼️ Galerie": "🖼️ Galeri",
  "🗑️ Löschen": "🗑️ Hapus",
  "🚫 Etikett verwerfen": "🚫 Buang label",
  "🛢️ Fassreifung": "🛢️ Pematangan cask",
  "🥂 Außerhalb der Sammlung": "🥂 Di luar koleksi",
  "🥂 Getrunkene": "🥂 Habis",
  "🥂 Verkostung": "🥂 Tasting",
  "🥂 Verkostung bearbeiten": "🥂 Edit tasting",
  "🥂 Verkostung hinzufügen": "🥂 Tambah tasting",
  "🥂 Verkostungen": "🥂 Tasting",
  "🥃 Identität": "🥃 Identitas",
  "🥃 Sammlung": "🥃 Koleksi",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Koleksi",
},
"vi": {
  "Nur für Administratoren.": "Chỉ dành cho quản trị viên.",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "Quá nhiều yêu cầu — vui lòng đợi một lát rồi thử lại.",
  "Bild zu groß (max. 8 MB).": "Hình ảnh quá lớn (tối đa 8 MB).",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "Định dạng hình ảnh không được hỗ trợ (chỉ PNG, JPEG, WebP).",
  "Änderungen verwerfen?": "Hủy các thay đổi?",
  "Verwerfen": "Hủy",  "% verbleibend": "% còn lại",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Cài đặt → Ứng dụng → Home Assistant → Quyền → Máy ảnh). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>Không có trường nào khả dụng.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "Khóa API không hợp lệ hoặc bị nhà cung cấp từ chối.",
  "Abbrechen": "Hủy",
  "Abfülljahr": "Năm đóng chai",
  "Abgang": "Hậu vị",
  "Aktualisieren": "Cập nhật",
  "Aktueller geschätzter Wert": "Giá trị ước tính hiện tại",
  "Alkoholgehalt (% vol)": "Độ cồn (% vol)",
  "Alle Arten": "Tất cả loại",
  "Alle Status": "Tất cả trạng thái",
  "Alle Typen": "Tất cả loại",
  "Alle Verdicts": "Tất cả phán quyết",
  "Allgemeine Notizen": "Ghi chú chung",
  "Als leer markieren": "Đánh dấu trống",
  "Alter (Jahre)": "Tuổi (năm)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Phân tích nhãn bằng AI — kiểm tra kết quả trước khi lưu.",
  "Anfangsstatus": "Trạng thái ban đầu",
  "Anlass": "Dịp",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "Câu trả lời bị cắt — hãy thử lại bằng ảnh rõ nét hơn.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "Câu trả lời của AI không đọc được — hãy thử lại.",
  "Anzahl": "Số lượng",
  "Art": "Loại",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "Không nhận dạng được thông tin hữu ích nào từ ảnh — vui lòng điền thủ công.",
  "Aufmachung": "Trình bày",
  "Ausgewählte Felder übernehmen": "Áp dụng các trường đã chọn",
  "Bar": "Quán bar",
  "Barcode": "Mã vạch",
  "Basis: Kaufpreis": "Cơ sở: giá mua",
  "Basis: Marktwert": "Cơ sở: giá thị trường",
  "Batch": "Lô",
  "Bei Freunden": "Ở nhà bạn bè",
  "Bereits gepflegt — nichts zu ergänzen.": "Đã được bảo trì — không cần bổ sung.",
  "Beste zuerst": "Tốt nhất trước",
  "Bewertung": "Xếp hạng",
  "Bewertung (/5)": "Xếp hạng (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "Cho đến lúc đó, cách qua thư viện vẫn hoạt động.",
  "Datum": "Ngày",
  "Datum unbekannt": "Ngày không rõ",
  "Der Name des Whiskys ist erforderlich.": "Tên whisky là bắt buộc.",
  "Destillationsjahr": "Năm chưng cất",
  "Destillerie": "Nhà chưng cất",
  "Destillerien": "Các nhà chưng cất",
  "Diese Verkostung löschen": "Xóa lượt nếm này",
  "Diese Verkostung löschen?": "Xóa lượt nếm này?",
  "Dieses Exemplar entfernen?": "Xóa chai này?",
  "Differenz (Markt − Kauf)": "Chênh lệch (thị trường − mua)",
  "Durchschnittsalter (Jahre)": "Tuổi trung bình (năm)",
  "Edition": "Phiên bản",
  "Eigene Flasche": "Chai của mình",
  "Einträge": "Mục",
  "Einträge,": "mục,",
  "Einträgen angezeigt (": "mục hiển thị (",
  "Einzelscores (0–5, 0,25er-Schritte)": "Điểm phụ (0–5, bước 0,25)",
  "Enddatum unbekannt": "Ngày kết thúc không rõ",
  "Entfernen": "Xóa",
  "Entscheidung vom": "Quyết định ngày",
  "Ergebnisse der Erkennung": "Kết quả nhận dạng",
  "Etikett": "Nhãn",
  "Etikett verwerfen?": "Loại bỏ ảnh nhãn?",
  "Etikettenfoto (URL)": "Ảnh nhãn (URL)",
  "Expression / Cuvée": "Phiên bản / cuvée",
  "Externe ID": "ID bên ngoài",
  "Externer Link": "Liên kết bên ngoài",
  "Fassnummer": "Số thùng",
  "Fasstyp": "Loại thùng",
  "Fehler:": "Lỗi:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "trường được nhận dạng và áp dụng tự động — kiểm tra và lưu.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "trường đã áp dụng — kiểm tra và lưu.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "Các trường được áp dụng tự động vào biểu mẫu bên dưới (trừ các trường đã điền tay) — điều chỉnh các ô, rồi bấm “Áp dụng”. Không gì được lưu cho đến khi bạn gửi biểu mẫu.",
  "Festival": "Lễ hội",
  "Finish (Cask Finish)": "Hậu vị (finish thùng)",
  "Flasche": "Chai",
  "Flaschen": "Chai",
  "Flaschen)": "chai)",
  "Flaschennummer": "Số chai",
  "Foto (URL)": "Ảnh (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "Ảnh từ thư viện: chỉ truy cập máy ảnh trực tiếp qua ",
  "Foto konnte nicht gelesen werden.": "Không đọc được ảnh.",
  "Foto leer oder unlesbar.": "Ảnh trống hoặc không đọc được.",
  "Füllstand": "Mức đầy",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "Cho whisky bạn chỉ nếm (bar, ở nhà bạn bè, nếm thử) — không thêm vào bộ sưu tập.",
  "Gaumen": "Khẩu vị",
  "Gesamtkonfidenz:": "Độ tin cậy tổng:",
  "Gesamtzahl produzierter Flaschen": "Tổng số chai được sản xuất",
  "Geschmack": "Hương vị",
  "Gesellschaft": "Công ty",
  "Geöffnet": "Đã mở",
  "Glas": "Ly",
  "Hinzufügen": "Thêm",
  "Hoch": "Cao",
  "Ja": "Có",
  "Jahre": "năm",
  "KI-Dienst momentan nicht erreichbar.": "Dịch vụ AI hiện không khả dụng.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "Truy cập máy ảnh bị từ chối — kiểm tra quyền của ứng dụng Home Assistant ",
  "Kaufdatum": "Ngày mua",
  "Kaufort": "Nơi mua",
  "Kaufpreis": "Giá mua",
  "Kaufwert (Bestand)": "Giá trị mua (tồn kho)",
  "Kaufwert": "Giá trị mua",
  "Voll": "Đầy",
  "Angebrochen": "Đã mở",
  "Bestand": "Tồn kho",
  "Gesamt": "Tổng",
  "mit Kaufpreis": "có giá mua",
  "Kein Bild hinterlegt": "Chưa lưu ảnh nào",
  "Kein Exemplar.": "Không có chai.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "Chưa cấu hình khóa API AI — đặt trong cài đặt tích hợp hoặc nhập dữ liệu thủ công.",
  "Kein Modell mit diesem API-Key erreichbar.": "Không có mô hình nào khả dụng với khóa API này.",
  "Keine Einträge entsprechen diesen Filtern.": "Không có mục nào khớp bộ lọc này.",
  "Keine Verknüpfung": "Không có liên kết",
  "Kommentar": "Bình luận",
  "Komplexität": "Độ phức tạp",
  "Kühlfiltration": "Lọc lạnh",
  "Laden": "Cửa hàng",
  "Lagerort": "Vị trí lưu trữ",
  "Land": "Quốc gia",
  "Leer": "Trống",
  "Leer seit": "Trống từ",
  "Lieblinge": "Yêu thích",
  "Lieblingsflasche": "Chai yêu thích",
  "Limitierte Edition": "Phiên bản giới hạn",
  "Marke": "Thương hiệu",
  "Marktwert (Bestand)": "Giá thị trường (tồn kho)",
  "Marktwert (Fachhandelspreis)": "Giá thị trường (giá bán lẻ)",
  "Marktwert-Datum": "Ngày giá thị trường",
  "Marktwert-Quelle": "Nguồn giá thị trường",
  "Mittel": "Vừa",
  "Nach Destillerie": "Theo nhà chưng cất",
  "Nach Land": "Theo quốc gia",
  "Nach Region": "Theo vùng",
  "Nach Typ": "Theo loại",
  "Name *": "Tên *",
  "Nase": "Mũi hương",
  "Natürliche Farbe": "Màu tự nhiên",
  "Nein": "Không",
  "Neueste zuerst": "Mới nhất trước",
  "Nicht angegeben": "Không được chỉ định",
  "Nicht einsortiert": "Chưa xếp vào kệ",
  "Nie wieder": "Không bao giờ nữa",
  "Niedrig": "Thấp",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "Chưa có whisky — bấm ➕ Thêm để bắt đầu bộ sưu tập của bạn.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "Chưa có lượt nếm — tạo một qua \"🥂 Tasting\".",
  "Noch keine geleerten Flaschen oder Samples.": "Chưa có chai đã hết hoặc mẫu.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "Chưa có whisky đã hết — đánh dấu một chai là trống hoặc thêm lượt nếm ngoài bộ sưu tập.",
  "Nosing": "Nosing",
  "Nur bei Preis X": "Chỉ với giá X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "Chỉ điền các trường trống; giá mua không bị đụng đến.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "Làm giá thị trường chỉ dùng giá bán lẻ thông thường (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — không giá khuyến mãi hay giá sàn của cổng.",
  "Offizielle Bewertung (/5)": "Xếp hạng chính thức (/5)",
  "Offizielle/externe Noten": "Ghi chú chính thức/bên ngoài",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "Ghi chú chính thức/bên ngoài (mù — chỉ thấy sau khi hé lộ)",
  "Ort der Verkostung": "Nơi nếm",
  "Persönliche Anmerkungen": "Ghi chú cá nhân",
  "Persönliche Bewertung (/5)": "Xếp hạng cá nhân (/5)",
  "Phenole (ppm)": "Phenol (ppm)",
  "Platz": "Vị trí",
  "Preislimit (€)": "Giới hạn giá (€)",
  "Recherche fehlgeschlagen:": "Nghiên cứu thất bại:",
  "Recherche läuft…": "Đang nghiên cứu…",
  "Regal": "Kệ",
  "Region": "Vùng",
  "Reifungsdauer (Jahre)": "Ủ (năm)",
  "Reifungsübersicht": "Tổng quan quá trình ủ",
  "Sample": "Mẫu",
  "Schließen": "Đóng",
  "Sonstiges": "Khác",
  "Speichern": "Lưu",
  "Standort der Destillerie": "Vị trí nhà chưng cất",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "Vượt giới hạn ngày của nhà cung cấp AI — thử lại vào ngày mai hoặc nhập dữ liệu thủ công.",
  "Torfig": "Có khói than bùn",
  "Torfigkeit": "Mức khói than bùn",
  "Typ": "Loại",
  "Unabhängige Abfüllung": "Đóng chai độc lập",
  "Unabhängiger Abfüller": "Nhà đóng chai độc lập",
  "Unbekannt": "Không rõ",
  "Unbekannter Fehler.": "Lỗi không rõ.",
  "Ungültiger Füllstand (0 bis 100).": "Mức đầy không hợp lệ (0 đến 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "kết nối (https) khả dụng. Đây không phải lỗi của WhiskyDB — ",
  "Verknüpft mit": "Liên kết với",
  "Verknüpfung zur Sammlung": "Liên kết với bộ sưu tập",
  "Verkostet am": "Đã nếm ngày",
  "Verkostung": "Nếm thử",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "Một lượt nếm như sự kiện riêng — liên kết với chai trong bộ sưu tập hoặc độc lập (mẫu, bar, chai người khác).",
  "Verkostungen": "lượt nếm",
  "Versiegelt": "Đã niêm phong",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "Quản lý bộ sưu tập whisky của bạn: mục chi tiết, nhận dạng ảnh bằng AI, thống kê.",
  "Volumen (ml)": "Thể tích (ml)",
  "Wasser dazu": "Thêm nước",
  "Wert (aktueller Bestand)": "Giá trị (tồn kho hiện tại)",
  "Wert pro Dram": "Giá trị mỗi dram",
  "Wert-Metaebene": "Cấp độ meta giá trị",
  "Whisky bearbeiten": "Sửa whisky",
  "Whisky hinzufügen": "Thêm whisky",
  "Whisky(s) getrunken": "whisky đã uống",
  "WhiskyDB — Sammlung": "WhiskyDB — Bộ sưu tập",
  "Whiskybase-ID (optional)": "ID Whiskybase (tùy chọn)",
  "Whiskybase-Link (optional)": "Liên kết Whiskybase (tùy chọn)",
  "Wie lange offen (Min.)": "Đã mở (phút)",
  "Wieder kaufen": "Mua lại",
  "Wiederkauf": "Mua lại",
  "Wishlist-Übersicht": "Tổng quan wishlist",
  "Währung": "Tiền tệ",
  "Zeitüberschreitung — bitte erneut versuchen.": "Hết thời gian — hãy thử lại.",
  "Zu kaufen": "Cần mua",
  "Zur Sammlung hinzufügen": "Thêm vào bộ sưu tập",
  "Zur Verkostung springen": "Nhảy đến lượt nếm",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia không khả dụng:",
  "aus der Sammlung,": "từ bộ sưu tập,",
  "außerhalb)": "bên ngoài)",
  "davon mit Marktwert": "trong đó có giá thị trường",
  "endgültig löschen — inklusive aller Exemplare?": "xóa vĩnh viễn — bao gồm tất cả chai?",
  "falls abweichend von der Destillerie": "nếu khác nhà chưng cất",
  "geöffnet": "đã mở",
  "geöffnet am": "mở ngày",
  "keine Flasche": "không có chai",
  "leer": "trống",
  "leer seit": "trống từ",
  "nicht torfig": "không khói than bùn",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "chụp ảnh bằng ứng dụng máy ảnh rồi chọn trong thư viện, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "hoặc kết nối qua https (URL bên ngoài / Nabu Casa) để chụp trực tiếp.",
  "torfig": "có khói than bùn",
  "versiegelt": "đã niêm phong",
  "von": "trong số",
  "z. B. 16 Year Old": "vd. 16 Year Old",
  "z. B. 16, leer bei NAS": "vd. 16, trống cho NAS",
  "z. B. Bar Le Malt": "vd. Quán Le Malt",
  "z. B. Islay": "vd. Islay",
  "z. B. Lagavulin": "vd. Lagavulin",
  "z. B. Lagavulin 16 Years Old": "vd. Lagavulin 16 Years Old",
  "z. B. Schottland": "vd. Scotland",
  "z. B. Talisker 18 Years Old": "vd. Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "vd. tủ phòng khách",
  "z. B. leicht, mittel, stark": "vd. nhẹ, vừa, đậm",
  "z. B. whisky.de": "vd. whisky.de",
  "Öffnen": "Mở",
  "Ø": "TB",
  "Ø gesamt": "TB tổng",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ Sửa",
  "➕ Exemplar hinzufügen": "➕ Thêm chai",
  "➕ Hinzufügen": "➕ Thêm",
  "⭐ Notizen & Medien": "⭐ Ghi chú & phương tiện",
  "🌍 Herkunft": "🌍 Xuất xứ",
  "🏷️ Klassifikation": "🏷️ Phân loại",
  "👃 Eigene Notizen": "👃 Ghi chú của bạn",
  "👃 Verkostung": "👃 Nếm thử",
  "💰 Persönliche Sammlung": "💰 Bộ sưu tập cá nhân",
  "📊 Sammlungs-Statistiken": "📊 Thống kê bộ sưu tập",
  "📊 Statistiken": "📊 Thống kê",
  "📥 Beim Anlegen": "📥 Khi tạo",
  "📦 Abfüllung": "📦 Đóng chai",
  "📷 Aufnehmen": "📷 Chụp",
  "📷 Foto aufnehmen": "📷 Chụp ảnh",
  "🔍 Marktwert & Etikett recherchieren": "🔍 Nghiên cứu giá thị trường & nhãn",
  "🔎 Foto wird analysiert…": "🔎 Ảnh đang được phân tích…",
  "🔎 Name, Destillerie, Region…": "🔎 Tên, nhà chưng cất, vùng…",
  "🔓 Offizielle Noten aufdecken": "🔓 Hé lộ ghi chú chính thức",
  "🔗 Externe Referenzen": "🔗 Tham chiếu bên ngoài",
  "🔬 Eigenschaften": "🔬 Thuộc tính",
  "🖼️ Galerie": "🖼️ Thư viện",
  "🗑️ Löschen": "🗑️ Xóa",
  "🚫 Etikett verwerfen": "🚫 Loại bỏ nhãn",
  "🛢️ Fassreifung": "🛢️ Ủ trong thùng",
  "🥂 Außerhalb der Sammlung": "🥂 Ngoài bộ sưu tập",
  "🥂 Getrunkene": "🥂 Đã hết",
  "🥂 Verkostung": "🥂 Nếm thử",
  "🥂 Verkostung bearbeiten": "🥂 Sửa lượt nếm",
  "🥂 Verkostung hinzufügen": "🥂 Thêm lượt nếm",
  "🥂 Verkostungen": "🥂 Các lượt nếm",
  "🥃 Identität": "🥃 Định danh",
  "🥃 Sammlung": "🥃 Bộ sưu tập",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — Bộ sưu tập",
},
"th": {
  "Nur für Administratoren.": "สำหรับผู้ดูแลระบบเท่านั้น",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "มีคำขอมากเกินไป — โปรดรอสักครู่แล้วลองอีกครั้ง",
  "Bild zu groß (max. 8 MB).": "รูปภาพใหญ่เกินไป (สูงสุด 8 MB)",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "รูปแบบรูปภาพที่ไม่รองรับ (เฉพาะ PNG, JPEG, WebP)",
  "Änderungen verwerfen?": "ยกเลิกการเปลี่ยนแปลง?",
  "Verwerfen": "ยกเลิก",  "% verbleibend": "% คงเหลือ",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(การตั้งค่า → แอป → Home Assistant → การอนุญาต → กล้อง). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>ไม่มีฟิลด์ที่ใช้งานได้</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "คีย์ API ไม่ถูกต้องหรือถูกปฏิเสธโดยผู้ให้บริการ",
  "Abbrechen": "ยกเลิก",
  "Abfülljahr": "ปีที่บรรจุขวด",
  "Abgang": "ฟินิช",
  "Aktualisieren": "อัปเดต",
  "Aktueller geschätzter Wert": "มูลค่าประเมินปัจจุบัน",
  "Alkoholgehalt (% vol)": "ปริมาณแอลกอฮอล์ (% vol)",
  "Alle Arten": "ทุกประเภท",
  "Alle Status": "ทุกสถานะ",
  "Alle Typen": "ทุกประเภท",
  "Alle Verdicts": "ทุกคำตัดสิน",
  "Allgemeine Notizen": "บันทึกทั่วไป",
  "Als leer markieren": "ทำเครื่องหมายว่าว่าง",
  "Alter (Jahre)": "อายุ (ปี)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "วิเคราะห์ป้ายด้วย AI — ตรวจสอบผลลัพธ์ก่อนบันทึก",
  "Anfangsstatus": "สถานะเริ่มต้น",
  "Anlass": "โอกาส",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "คำตอบถูกตัด — โปรดลองใหม่ด้วยภาพที่คมชัดกว่า",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "อ่านคำตอบของ AI ไม่ได้ — โปรดลองใหม่",
  "Anzahl": "จำนวน",
  "Art": "ประเภท",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "ไม่พบข้อมูลที่ใช้งานได้จากรูปภาพ — โปรดกรอกด้วยตนเอง",
  "Aufmachung": "การนำเสนอ",
  "Ausgewählte Felder übernehmen": "นำฟิลด์ที่เลือกไปใช้",
  "Bar": "บาร์",
  "Barcode": "บาร์โค้ด",
  "Basis: Kaufpreis": "เกณฑ์: ราคาซื้อ",
  "Basis: Marktwert": "เกณฑ์: ราคาตลาด",
  "Batch": "แบตช์",
  "Bei Freunden": "ที่บ้านเพื่อน",
  "Bereits gepflegt — nichts zu ergänzen.": "ดูแลอยู่แล้ว — ไม่มีอะไรต้องเพิ่ม",
  "Beste zuerst": "ดีที่สุดก่อน",
  "Bewertung": "คะแนน",
  "Bewertung (/5)": "คะแนน (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "จนกว่าจะถึงตอนนั้น เส้นทางผ่านแกลเลอรียังใช้งานได้",
  "Datum": "วันที่",
  "Datum unbekannt": "ไม่ทราบวันที่",
  "Der Name des Whiskys ist erforderlich.": "ต้องระบุชื่อวิสกี้",
  "Destillationsjahr": "ปีที่กลั่น",
  "Destillerie": "โรงกลั่น",
  "Destillerien": "โรงกลั่น",
  "Diese Verkostung löschen": "ลบการชิมนี้",
  "Diese Verkostung löschen?": "ลบการชิมนี้?",
  "Dieses Exemplar entfernen?": "ลบขวดนี้?",
  "Differenz (Markt − Kauf)": "ส่วนต่าง (ตลาด − ซื้อ)",
  "Durchschnittsalter (Jahre)": "อายุเฉลี่ย (ปี)",
  "Edition": "ฉบับ",
  "Eigene Flasche": "ขวดของตัวเอง",
  "Einträge": "รายการ",
  "Einträge,": "รายการ,",
  "Einträgen angezeigt (": "แสดงรายการ (",
  "Einzelscores (0–5, 0,25er-Schritte)": "คะแนนย่อย (0–5 ขั้นละ 0,25)",
  "Enddatum unbekannt": "ไม่ทราบวันที่สิ้นสุด",
  "Entfernen": "ลบ",
  "Entscheidung vom": "การตัดสิน ณ วันที่",
  "Ergebnisse der Erkennung": "ผลการจดจำ",
  "Etikett": "ป้าย",
  "Etikett verwerfen?": "ทิ้งรูปป้ายหรือไม่?",
  "Etikettenfoto (URL)": "รูปป้าย (URL)",
  "Expression / Cuvée": "รุ่น / cuvée",
  "Externe ID": "ID ภายนอก",
  "Externer Link": "ลิงก์ภายนอก",
  "Fassnummer": "หมายเลขถัง",
  "Fasstyp": "ประเภทถัง",
  "Fehler:": "ข้อผิดพลาด:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "จดจำฟิลด์และนำไปใช้อัตโนมัติแล้ว — โปรดตรวจสอบและบันทึก",
  "Feld(er) übernommen — bitte prüfen und speichern.": "นำฟิลด์ไปใช้แล้ว — โปรดตรวจสอบและบันทึก",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "ฟิลด์จะถูกนำไปใชในแบบฟอร์มด้านล่างอัตโนมัติ (ยกเว้นที่กรอกด้วยตนเองแล้ว) — ปรับช่องทำเครื่องหมาย แล้วคลิก “นำไปใช้” จะไม่มีการบันทึกจนกว่าคุณจะส่งแบบฟอร์ม",
  "Festival": "เทศกาล",
  "Finish (Cask Finish)": "ฟินิช (ฟินิชถัง)",
  "Flasche": "ขวด",
  "Flaschen": "ขวด",
  "Flaschen)": "ขวด)",
  "Flaschennummer": "หมายเลขขวด",
  "Foto (URL)": "รูปภาพ (URL)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "รูปจากแกลเลอรี: การเข้าถึงกล้องโดยตรงทำได้เฉพาะผ่าน ",
  "Foto konnte nicht gelesen werden.": "อ่านรูปภาพไม่ได้",
  "Foto leer oder unlesbar.": "รูปภาพว่างหรืออ่านไม่ได้",
  "Füllstand": "ระดับการเติม",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "สำหรับวิสกี้ที่คุณเพิ่งชิม (บาร์, ที่บ้านเพื่อน, การชิม) — โดยไม่เพิ่มเข้าคอลเลกชัน",
  "Gaumen": "รสชาติ",
  "Gesamtkonfidenz:": "ความเชื่อมั่นรวม:",
  "Gesamtzahl produzierter Flaschen": "จำนวนขวดที่ผลิตทั้งหมด",
  "Geschmack": "รสชาติ",
  "Gesellschaft": "บริษัท",
  "Geöffnet": "เปิดแล้ว",
  "Glas": "แก้ว",
  "Hinzufügen": "เพิ่ม",
  "Hoch": "สูง",
  "Ja": "ใช่",
  "Jahre": "ปี",
  "KI-Dienst momentan nicht erreichbar.": "บริการ AI ไม่พร้อมใช้งานในขณะนี้",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "ปฏิเสธการเข้าถึงกล้อง — โปรดตรวจสอบการอนุญาตของแอป Home Assistant ",
  "Kaufdatum": "วันที่ซื้อ",
  "Kaufort": "สถานที่ซื้อ",
  "Kaufpreis": "ราคาซื้อ",
  "Kaufwert (Bestand)": "มูลค่าซื้อ (สต็อก)",
  "Kaufwert": "มูลค่าการซื้อ",
  "Voll": "เต็มขวด",
  "Angebrochen": "เปิดแล้ว",
  "Bestand": "สต็อก",
  "Gesamt": "รวม",
  "mit Kaufpreis": "มีราคาซื้อ",
  "Kein Bild hinterlegt": "ไม่มีรูปภาพที่บันทึก",
  "Kein Exemplar.": "ไม่มีขวด",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "ยังไม่ได้ตั้งค่าคีย์ API ของ AI — ตั้งค่าในการตั้งค่าการรวมระบบหรือป้อนข้อมูลด้วยตนเอง",
  "Kein Modell mit diesem API-Key erreichbar.": "ไม่มีโมเดลที่เข้าถึงได้ด้วยคีย์ API นี้",
  "Keine Einträge entsprechen diesen Filtern.": "ไม่มีรายการที่ตรงกับตัวกรองนี้",
  "Keine Verknüpfung": "ไม่มีการเชื่อมโยง",
  "Kommentar": "ความคิดเห็น",
  "Komplexität": "ความซับซ้อน",
  "Kühlfiltration": "การกรองเย็น",
  "Laden": "ร้านค้า",
  "Lagerort": "ตำแหน่งจัดเก็บ",
  "Land": "ประเทศ",
  "Leer": "ว่าง",
  "Leer seit": "ว่างตั้งแต่",
  "Lieblinge": "รายการโปรด",
  "Lieblingsflasche": "ขวดโปรด",
  "Limitierte Edition": "ฉบับลิมิเต็ด",
  "Marke": "แบรนด์",
  "Marktwert (Bestand)": "ราคาตลาด (สต็อก)",
  "Marktwert (Fachhandelspreis)": "ราคาตลาด (ราคาค้าปลีก)",
  "Marktwert-Datum": "วันที่ราคาตลาด",
  "Marktwert-Quelle": "แหล่งราคาตลาด",
  "Mittel": "ปานกลาง",
  "Nach Destillerie": "ตามโรงกลั่น",
  "Nach Land": "ตามประเทศ",
  "Nach Region": "ตามภูมิภาค",
  "Nach Typ": "ตามประเภท",
  "Name *": "ชื่อ *",
  "Nase": "กลิ่น",
  "Natürliche Farbe": "สีธรรมชาติ",
  "Nein": "ไม่ใช่",
  "Neueste zuerst": "ใหม่สุดก่อน",
  "Nicht angegeben": "ไม่ระบุ",
  "Nicht einsortiert": "ยังไม่จัดวางในชั้น",
  "Nie wieder": "ไม่มีทาง",
  "Niedrig": "ต่ำ",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "ยังไม่มีวิสกี้ — คลิก ➕ เพิ่ม เพื่อเริ่มคอลเลกชันของคุณ",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "ยังไม่มีการชิม — สร้างผ่าน \"🥂 Tasting\"",
  "Noch keine geleerten Flaschen oder Samples.": "ยังไม่มีขวดว่างหรือตัวอย่าง",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "ยังไม่มีวิสกี้ที่หมด — ทำเครื่องหมายขวดว่าว่าง หรือเพิ่มการชิมนอกคอลเลกชัน",
  "Nosing": "Nosing",
  "Nur bei Preis X": "เฉพาะเมื่อราคา X",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "เติมเฉพาะฟิลด์ว่าง; ราคาซื้อจะไม่ถูกแตะ",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "ใช้เป็นราคาตลาดเฉพาะราคาค้าปลีกปกติ (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — ไม่ใช่ราคโปรโมชันหรือราคาต่ำสุดของพอร์ทัล",
  "Offizielle Bewertung (/5)": "คะแนนอย่างเป็นทางการ (/5)",
  "Offizielle/externe Noten": "บันทึกอย่างเป็นทางการ/ภายนอก",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "บันทึกอย่างเป็นทางการ/ภายนอก (บอด — เห็นเฉพาะหลังเปิดเผย)",
  "Ort der Verkostung": "สถานที่ชิม",
  "Persönliche Anmerkungen": "บันทึกส่วนตัว",
  "Persönliche Bewertung (/5)": "คะแนนส่วนตัว (/5)",
  "Phenole (ppm)": "ฟีนอล (ppm)",
  "Platz": "ช่อง",
  "Preislimit (€)": "วงเงินสูงสุด (€)",
  "Recherche fehlgeschlagen:": "การวิจัยล้มเหลว:",
  "Recherche läuft…": "กำลังวิจัย…",
  "Regal": "ชั้นวาง",
  "Region": "ภูมิภาค",
  "Reifungsdauer (Jahre)": "การบ่ม (ปี)",
  "Reifungsübersicht": "ภาพรวมการบ่ม",
  "Sample": "ตัวอย่าง",
  "Schließen": "ปิด",
  "Sonstiges": "อื่นๆ",
  "Speichern": "บันทึก",
  "Standort der Destillerie": "ตำแหน่งโรงกลั่น",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "เกินโควตารายวันของผู้ให้บริการ AI — โปรดลองพรุ่งนี้หรือป้อนข้อมูลด้วยตนเอง",
  "Torfig": "มีกลิ่นพีต",
  "Torfigkeit": "ระดับพีต",
  "Typ": "ประเภท",
  "Unabhängige Abfüllung": "การบรรจุขวดอิสระ",
  "Unabhängiger Abfüller": "ผู้บรรจุขวดอิสระ",
  "Unbekannt": "ไม่ทราบ",
  "Unbekannter Fehler.": "ข้อผิดพลาดที่ไม่รู้จัก",
  "Ungültiger Füllstand (0 bis 100).": "ระดับการเติมไม่ถูกต้อง (0 ถึง 100)",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "การเชื่อมต่อ (https) ทำได้ นี่ไม่ใช่ข้อผิดพลาดของ WhiskyDB — ",
  "Verknüpft mit": "เชื่อมโยงกับ",
  "Verknüpfung zur Sammlung": "เชื่อมโยงกับคอลเลกชัน",
  "Verkostet am": "ชิมเมื่อ",
  "Verkostung": "การชิม",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "การชิมในฐานะเหตุการณ์แยก — เชื่อมโยงกับขวดในคอลเลกชันหรือแบบอิสระ (ตัวอย่าง, บาร์, ขวดของคนอื่น)",
  "Verkostungen": "การชิม",
  "Versiegelt": "ปิดผนึก",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "จัดการคอลเลกชันวิสกี้ของคุณ: รายการละเอียด, การจดจำรูปด้วย AI, สถิติ",
  "Volumen (ml)": "ปริมาตร (มล.)",
  "Wasser dazu": "เติมน้ำ",
  "Wert (aktueller Bestand)": "มูลค่า (สต็อกปัจจุบัน)",
  "Wert pro Dram": "มูลค่าต่อดรอม",
  "Wert-Metaebene": "ระดับเมตาของมูลค่า",
  "Whisky bearbeiten": "แก้ไขวิสกี้",
  "Whisky hinzufügen": "เพิ่มวิสกี้",
  "Whisky(s) getrunken": "วิสกี้ที่ดื่มแล้ว",
  "WhiskyDB — Sammlung": "WhiskyDB — คอลเลกชัน",
  "Whiskybase-ID (optional)": "ID Whiskybase (ไม่บังคับ)",
  "Whiskybase-Link (optional)": "ลิงก์ Whiskybase (ไม่บังคับ)",
  "Wie lange offen (Min.)": "เปิด (นาที)",
  "Wieder kaufen": "ซื้อซ้ำ",
  "Wiederkauf": "การซื้อซ้ำ",
  "Wishlist-Übersicht": "ภาพรวมวิสต์ลิสต์",
  "Währung": "สกุลเงิน",
  "Zeitüberschreitung — bitte erneut versuchen.": "หมดเวลา — โปรดลองใหม่",
  "Zu kaufen": "ต้องซื้อ",
  "Zur Sammlung hinzufügen": "เพิ่มเข้าคอลเลกชัน",
  "Zur Verkostung springen": "ข้ามไปที่การชิม",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[WhiskyDB] getUserMedia ไม่พร้อมใช้งาน:",
  "aus der Sammlung,": "จากคอลเลกชัน,",
  "außerhalb)": "นอก)",
  "davon mit Marktwert": "ซึ่งมีราคาตลาด",
  "endgültig löschen — inklusive aller Exemplare?": "ลบถาวร — รวมขวดทั้งหมดหรือไม่?",
  "falls abweichend von der Destillerie": "หากต่างจากโรงกลั่น",
  "geöffnet": "เปิดแล้ว",
  "geöffnet am": "เปิดเมื่อ",
  "keine Flasche": "ไม่มีขวด",
  "leer": "ว่าง",
  "leer seit": "ว่างตั้งแต่",
  "nicht torfig": "ไม่มีกลิ่นพีต",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "ถ่ายรูปด้วยแอปกล้องของคุณแล้วเลือกในแกลเลอรี, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "หรือเชื่อมต่อผ่าน https (URL ภายนอก / Nabu Casa) สำหรับการถ่ายโดยตรง",
  "torfig": "มีกลิ่นพีต",
  "versiegelt": "ปิดผนึก",
  "von": "จาก",
  "z. B. 16 Year Old": "เช่น 16 Year Old",
  "z. B. 16, leer bei NAS": "เช่น 16, ว่างสำหรับ NAS",
  "z. B. Bar Le Malt": "เช่น Le Malt bar",
  "z. B. Islay": "เช่น Islay",
  "z. B. Lagavulin": "เช่น Lagavulin",
  "z. B. Lagavulin 16 Years Old": "เช่น Lagavulin 16 Years Old",
  "z. B. Schottland": "เช่น สกอตแลนด์",
  "z. B. Talisker 18 Years Old": "เช่น Talisker 18 Years Old",
  "z. B. Wohnzimmerschrank": "เช่น ตู้ในห้องนั่งเล่น",
  "z. B. leicht, mittel, stark": "เช่น น้อย, ปานกลาง, เข้ม",
  "z. B. whisky.de": "เช่น whisky.de",
  "Öffnen": "เปิด",
  "Ø": "เฉลี่ย",
  "Ø gesamt": "เฉลี่ยรวม",
  "€/Dram": "€/dram",
  "✏️ Bearbeiten": "✏️ แก้ไข",
  "➕ Exemplar hinzufügen": "➕ เพิ่มขวด",
  "➕ Hinzufügen": "➕ เพิ่ม",
  "⭐ Notizen & Medien": "⭐ บันทึก & สื่อ",
  "🌍 Herkunft": "🌍 ที่มา",
  "🏷️ Klassifikation": "🏷️ การจำแนก",
  "👃 Eigene Notizen": "👃 บันทึกของคุณเอง",
  "👃 Verkostung": "👃 การชิม",
  "💰 Persönliche Sammlung": "💰 คอลเลกชันส่วนตัว",
  "📊 Sammlungs-Statistiken": "📊 สถิติคอลเลกชัน",
  "📊 Statistiken": "📊 สถิติ",
  "📥 Beim Anlegen": "📥 เมื่อสร้าง",
  "📦 Abfüllung": "📦 การบรรจุขวด",
  "📷 Aufnehmen": "📷 ถ่าย",
  "📷 Foto aufnehmen": "📷 ถ่ายรูป",
  "🔍 Marktwert & Etikett recherchieren": "🔍 วิจัยราคาตลาด & ป้าย",
  "🔎 Foto wird analysiert…": "🔎 กำลังวิเคราะห์รูปภาพ…",
  "🔎 Name, Destillerie, Region…": "🔎 ชื่อ, โรงกลั่น, ภูมิภาค…",
  "🔓 Offizielle Noten aufdecken": "🔓 เปิดเผยบันทึกอย่างเป็นทางการ",
  "🔗 Externe Referenzen": "🔗 การอ้างอิงภายนอก",
  "🔬 Eigenschaften": "🔬 คุณสมบัติ",
  "🖼️ Galerie": "🖼️ แกลเลอรี",
  "🗑️ Löschen": "🗑️ ลบ",
  "🚫 Etikett verwerfen": "🚫 ทิ้งป้าย",
  "🛢️ Fassreifung": "🛢️ การบ่มในถัง",
  "🥂 Außerhalb der Sammlung": "🥂 นอกคอลเลกชัน",
  "🥂 Getrunkene": "🥂 หมดแล้ว",
  "🥂 Verkostung": "🥂 การชิม",
  "🥂 Verkostung bearbeiten": "🥂 แก้ไขการชิม",
  "🥂 Verkostung hinzufügen": "🥂 เพิ่มการชิม",
  "🥂 Verkostungen": "🥂 การชิม",
  "🥃 Identität": "🥃 เอกลักษณ์",
  "🥃 Sammlung": "🥃 คอลเลกชัน",
  "🥃 WhiskyDB — Sammlung": "🥃 WhiskyDB — คอลเลกชัน",
},
"hi": {
  "Nur für Administratoren.": "सिरf प्रशासकोन के लिये",
  "Zu viele Anfragen — bitte kurz warten und erneut versuchen.": "बहुत सारे अनुरोध — क्रिप्य थोदि देर रुको और फिर कोशिश करेन",
  "Bild zu groß (max. 8 MB).": "चित्र बहुत बदि है (अधिकतम 8 ंB)",
  "Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP).": "असमर्थित चित्र fओर्मत (केवल PणG, JPEG, WएबP)",
  "Änderungen verwerfen?": "क्य बद्लाव त्यग देन?",
  "Verwerfen": "त्यग देन",  "% verbleibend": "% शेश",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(सेतिन्ग्स → अप्प्स → ःओमे Aस्सिस्तन्त → अधिकार → कामेरा). ",
  "<em>Keine verwertbaren Felder.</em>": "<एम>कोई उपयोगि खेत्र नहेएन.</एम>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API कुन्जि अमान्य य प्रदाता द्वार अस्विक्रित.",
  "Abbrechen": "राद्द करें",
  "Abfülljahr": "बोतलिन्ग वर्श",
  "Abgang": "फिनिश",
  "Aktualisieren": "उप्दते करें",
  "Aktueller geschätzter Wert": "वर्त्मान अनुमानित मूल्य",
  "Alkoholgehalt (% vol)": "अल्कोहल कि मात्र (% वोल)",
  "Alle Arten": "सभि श्रेनियान",
  "Alle Status": "सभि स्थिति",
  "Alle Typen": "सभि प्रकार",
  "Alle Verdicts": "सभि निर्नय",
  "Allgemeine Notizen": "सामान्य नोत्स",
  "Als leer markieren": "खाली के रोओप में मर्क करें",
  "Alter (Jahre)": "आयु (वर्श)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "KI द्वार लेबल क विश्लेशन कर्त है — सहेव कर्ने से पह्ले परिनाम देखें.",
  "Anfangsstatus": "प्रारम्भिक स्थिति",
  "Anlass": "अवसर",
  "Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen.": "उत्तर कट गया — क्रिपय अधिक स्पश्त फोतो से दोबरा कोशिश करें.",
  "Antwort der KI nicht lesbar — bitte erneut versuchen.": "KI क उत्तर पध्ने योग्य नहेएन — क्रिपय दोबरा कोशिश करें.",
  "Anzahl": "सन्ख्य",
  "Art": "श्रेनि",
  "Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.": "फोतो पर कोई उपयोगि जान्कारी नहेएन पह्चानी गयी — क्रिपय हाथ से पोओरा करें.",
  "Aufmachung": "प्रस्तुति",
  "Ausgewählte Felder übernehmen": "चुने गये खेत्र अप्नायेइन",
  "Bar": "बार",
  "Barcode": "बारकोद",
  "Basis: Kaufpreis": "आधार: खरेएद मूल्य",
  "Basis: Marktwert": "आधार: बाजार मूल्य",
  "Batch": "बत्च",
  "Bei Freunden": "दोस्तोन के यहां",
  "Bereits gepflegt — nichts zu ergänzen.": "पह्ले से रखी गयी — कुच्ह और पोओरा नहेएन कर्ना.",
  "Beste zuerst": "सर्वोत्तम पह्ले",
  "Bewertung": "रेइतिन्ग",
  "Bewertung (/5)": "रेइतिन्ग (/5)",
  "Bis dahin funktioniert der Weg über die Galerie.": "तब तक गैलरी के माध्यम से काम चल्त है.",
  "Datum": "तारीख",
  "Datum unbekannt": "तारीख अग्यात",
  "Der Name des Whiskys ist erforderlich.": "विस्की क नाम आवश्यक है.",
  "Destillationsjahr": "दिस्तिलेशन वर्श",
  "Destillerie": "दिस्तिलेरि",
  "Destillerien": "दिस्तिलेरियान",
  "Diese Verkostung löschen": "यह तास्तिन्ग हतायेइन",
  "Diese Verkostung löschen?": "यह तास्तिन्ग हतायेइन?",
  "Dieses Exemplar entfernen?": "यह एxएम्प्लर हतायेइन?",
  "Differenz (Markt − Kauf)": "अन्तर (बाजार − खरेएद)",
  "Durchschnittsalter (Jahre)": "औसत आयु (वर्श)",
  "Edition": "एदिशन",
  "Eigene Flasche": "अप्नी बोतल",
  "Einträge": "प्रविश्तियान",
  "Einträge,": "प्रविश्तियान,",
  "Einträgen angezeigt (": "प्रविश्तियान दिखाई गयी हैन (",
  "Einzelscores (0–5, 0,25er-Schritte)": "व्यक्तिगत स्कोर (0–5, 0.25 कदम)",
  "Enddatum unbekannt": "अन्तिम तारीख अग्यात",
  "Entfernen": "हतायेइन",
  "Entscheidung vom": "निर्नय की तारीख",
  "Ergebnisse der Erkennung": "पेह्चान के परिनाम",
  "Etikett": "लेबल",
  "Etikett verwerfen?": "लेबल त्यक्ते?",
  "Etikettenfoto (URL)": "लेबल फोतो (URळ)",
  "Expression / Cuvée": "एxप्रेस्सिओन / cउवéए",
  "Externe ID": "बाहरी Iड",
  "Externer Link": "बाहरी लिन्क",
  "Fassnummer": "cअस्क सन्ख्य",
  "Fasstyp": "cअस्क प्रकार",
  "Fehler:": "त्रुति:",
  "Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.": "खेत्र पह्चाने गये और स्वतः अप्नाये गये — क्रिपय जन्च करें और सहेव करें.",
  "Feld(er) übernommen — bitte prüfen und speichern.": "खेत्र अप्नाये गये — क्रिपय जन्च करें और सहेव करें.",
  "Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.": "खेत्र स्वतः नेएचे के फोर्म में अप्नाये जाते हैन (सिवाये पह्ले से मैन्युअल भरे गये) — तिक समायोजित करें, फिर „अप्नायेइन“. जब तक आप फोर्म न भेजें, कुच्ह सहेव नहेएन होत.",
  "Festival": "fएस्तिवल",
  "Finish (Cask Finish)": "फिनिश (cअस्क फिनिश)",
  "Flasche": "बोतल",
  "Flaschen": "बोतलेन",
  "Flaschen)": "बोतलेन)",
  "Flaschennummer": "बोतल सन्ख्य",
  "Foto (URL)": "फोतो (URळ)",
  "Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ": "गैलरी से फोतो: सेएधा कामेर एक्सेस केवल सुरक्शित ",
  "Foto konnte nicht gelesen werden.": "फोतो पधा नहेएन ज सका.",
  "Foto leer oder unlesbar.": "फोतो खाली य अपध्ने योग्य.",
  "Füllstand": "भर स्थर",
  "Für einen nur verkosteten Whisky (Bar, bei Freunden, Tasting) — ohne ihn in die Sammlung aufzunehmen.": "किसी केवल तास्ते किये गये विस्की के लिये (बार, दोस्तोन के यहां, तास्तिन्ग) — उसे संग्रह में शामिल किये बिन.",
  "Gaumen": "ताल",
  "Gesamtkonfidenz:": "कुल विश्वास:",
  "Gesamtzahl produzierter Flaschen": "बनाई गयी कुल बोतल सन्ख्य",
  "Geschmack": "स्वाद",
  "Gesellschaft": "सथी समोओह",
  "Geöffnet": "खुली",
  "Glas": "गिलास",
  "Hinzufügen": "जोद़ें",
  "Hoch": "उच्च",
  "Ja": "हान",
  "Jahre": "वर्श",
  "KI-Dienst momentan nicht erreichbar.": "KI सेव वर्त्मान उपलब्ध नहेएन.",
  "Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ": "कामेर एक्सेस अस्विक्रित — ःओमे Aस्सिस्तन्त अप्प के अधिकार जन्चें ",
  "Kaufdatum": "खरेएद तारीख",
  "Kaufort": "खरेएद स्थान",
  "Kaufpreis": "खरेएद मूल्य",
  "Kaufwert (Bestand)": "खरेएद मूल्य (स्तोक)",
  "Kaufwert": "खरीद मूल्य",
  "Voll": "भरी हुई",
  "Angebrochen": "खोली गई",
  "Bestand": "भंडार",
  "Gesamt": "कुल",
  "mit Kaufpreis": "खरीद मूल्य के साथ",
  "Kein Bild hinterlegt": "कोई इमेज जमा नहेएन",
  "Kein Exemplar.": "कोई एxएम्प्लर नहेएन.",
  "Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein.": "कोई KI API कुन्जि कनfइगर नहेएन — इसे इन्तिग्रेशन कि सेतिन्ग्स में रखें य देत हाथ से दर्ज करें.",
  "Kein Modell mit diesem API-Key erreichbar.": "इस API कुन्जि के साथ कोई मौदल उपलब्ध नहेएन.",
  "Keine Einträge entsprechen diesen Filtern.": "कोई प्रविश्ति इन फिल्तरोन से मैल नहेएन खाती.",
  "Keine Verknüpfung": "कोई लिन्क नहेएन",
  "Kommentar": "तिप्पनी",
  "Komplexität": "ज्टिलतA",
  "Kühlfiltration": "चिल-फिल्त्र",
  "Laden": "लोद करें",
  "Lagerort": "भण्डारन स्थान",
  "Land": "देश",
  "Leer": "खाली",
  "Leer seit": "कब से खाली",
  "Lieblinge": "पसन्दीद",
  "Lieblingsflasche": "पसन्दीद बोतल",
  "Limitierte Edition": "लिमितेद एदिशन",
  "Marke": "ब्रन्द",
  "Marktwert (Bestand)": "बाजार मूल्य (स्तोक)",
  "Marktwert (Fachhandelspreis)": "बाजार मूल्य (रेतैल मुल्य)",
  "Marktwert-Datum": "बाजार मूल्य की तारीख",
  "Marktwert-Quelle": "बाजार मूल्य क स्रोत",
  "Mittel": "मध्यम",
  "Nach Destillerie": "दिस्तिलेरि के अनुसार",
  "Nach Land": "देश के अनुसार",
  "Nach Region": "क्शेत्र के अनुसार",
  "Nach Typ": "प्रकार के अनुसार",
  "Name *": "नाम *",
  "Nase": "नाक",
  "Natürliche Farbe": "प्रक्रितिक रन्ग",
  "Nein": "नहेएन",
  "Neueste zuerst": "सब्से नयी पह्ले",
  "Nicht angegeben": "नहीं बतया गया",
  "Nicht einsortiert": "बिन स्लोत के",
  "Nie wieder": "कभी नहेएन",
  "Niedrig": "कम",
  "Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.": "अभी कोई विस्की नहेएन — अप्ना संग्रह शुरु कर्ने के लिये ➕ जोद़ें पर क्लिक करें.",
  "Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.": "अभी कोई तास्तिन्ग नहेएन — „🥂 तास्तिन्ग“ से एक बनायेइन.",
  "Noch keine geleerten Flaschen oder Samples.": "अभी कोई खाली बोतल य सम्प्ले नहेएन.",
  "Noch keine getrunkenen Whiskys — markiere eine Flasche als leer oder füge eine Verkostung außerhalb der Sammlung hinzu.": "अभी कोई पी गयी विस्की नहेएन — किसी बोतल को खाली मर्क करें य संग्रह के बाहर तास्तिन्ग जोद़ें.",
  "Nosing": "नोसिन्ग",
  "Nur bei Preis X": "केवल मूल्य X पर",
  "Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.": "केवल खाली खेत्र भरे जाते हैन; खरेएद मूल्य च्हुआ नहेएन जात.",
  "Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise.": "बाजार मूल्य के रोओप में केवल नियमित रेतैल मुल्य (व्हिस्क्य.दे, व्हिस्क्य.cओम, व्हिस्क्यfअस्स.दे, Wहिस्क्य-Eर्लेब्निस-Oळ) — कोई एक्शन य पोर्तल के कम मुल्य नहेएन.",
  "Offizielle Bewertung (/5)": "अधिकारिक रेइतिन्ग (/5)",
  "Offizielle/externe Noten": "अधिकारिक/बाहरी नोत्स",
  "Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)": "अधिकारिक/बाहरी नोत्स (ब्लिन्द — केवल खोल्ने पर दिखै देते हैन)",
  "Ort der Verkostung": "तास्तिन्ग क स्थान",
  "Persönliche Anmerkungen": "व्यक्तिगत तिप्पनियान",
  "Persönliche Bewertung (/5)": "व्यक्तिगत रेइतिन्ग (/5)",
  "Phenole (ppm)": "फेनोल (प्प्म)",
  "Platz": "स्थान",
  "Preislimit (€)": "मूल्य सेएम (€)",
  "Recherche fehlgeschlagen:": "खोज अस्फल:",
  "Recherche läuft…": "खोज जारी है…",
  "Regal": "रैक",
  "Region": "क्शेत्र",
  "Reifungsdauer (Jahre)": "परिपक्वत अवधि (वर्श)",
  "Reifungsübersicht": "परिपक्वत की समिक्शा",
  "Sample": "सम्प्ले",
  "Schließen": "बन्द करें",
  "Sonstiges": "अन्य",
  "Speichern": "सहेव करें",
  "Standort der Destillerie": "दिस्तिलेरि क स्थान",
  "Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein.": "प्रदाता कि दिन क लिमित पार हो गया — क्रिपय कल दोबरा कोशिश करें य देत हाथ से दर्ज करें.",
  "Torfig": "पीत",
  "Torfigkeit": "पीत क स्थर",
  "Typ": "प्रकार",
  "Unabhängige Abfüllung": "स्वतन्त्र बोतलिन्ग",
  "Unabhängiger Abfüller": "स्वतन्त्र बोत्त्लर",
  "Unbekannt": "अग्यात",
  "Unbekannter Fehler.": "अग्यात त्रुति.",
  "Ungültiger Füllstand (0 bis 100).": "अमान्य भर स्थर (0 से 100).",
  "Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ": "सम्बन्ध (ह्त्त्प्स) सम्भावित हैन. यह Wहिस्क्य्डB की त्रुति नहेएन है — ",
  "Verknüpft mit": "जुदा हुआ है",
  "Verknüpfung zur Sammlung": "संग्रह से लिन्क",
  "Verkostet am": "तास्तिन्ग की गयी",
  "Verkostung": "तास्तिन्ग",
  "Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).": "तास्तिन्ग एक एवेन्त है — किसी संग्रह बोतल से जोदी गयी य मुक्त (सम्प्ले, बार, दोओस्री बोतल).",
  "Verkostungen": "तास्तिन्ग",
  "Versiegelt": "सेएलबन्द",
  "Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken.": "अप्ने विस्की संग्रह क प्रबन्धन: विस्त्रित प्रविश्तियान, KI द्वार फोतो पेह्चान, आन्कदे.",
  "Volumen (ml)": "आयतन (म्ल)",
  "Wasser dazu": "पानी मिलाया",
  "Wert (aktueller Bestand)": "मूल्य (वर्त्मान स्तोक)",
  "Wert pro Dram": "मूल्य प्रति द्रम",
  "Wert-Metaebene": "मूल्य मेत स्तर",
  "Whisky bearbeiten": "विस्की सम्पादित करें",
  "Whisky hinzufügen": "विस्की जोद़ें",
  "Whisky(s) getrunken": "विस्की पी गयी",
  "WhiskyDB — Sammlung": "Wहिस्क्य्डB — संग्रह",
  "Whiskybase-ID (optional)": "Wहिस्क्य्बसे Iड (वैकल्पिक)",
  "Whiskybase-Link (optional)": "Wहिस्क्य्बसे लिन्क (वैकल्पिक)",
  "Wie lange offen (Min.)": "कित्ने समय से खुली (मिन.)",
  "Wieder kaufen": "दोबरा खरेएदें",
  "Wiederkauf": "पुनह खरेएद",
  "Wishlist-Übersicht": "विश्लिस्त की समिक्शा",
  "Währung": "मुद्र",
  "Zeitüberschreitung — bitte erneut versuchen.": "समय समाप्ति — क्रिपय दोबरा कोशिश करें.",
  "Zu kaufen": "खरेएद्ने के लिये",
  "Zur Sammlung hinzufügen": "संग्रह में जोद़ें",
  "Zur Verkostung springen": "तास्तिन्ग पर जायेइन",
  "[WhiskyDB] getUserMedia nicht verfügbar:": "[Wहिस्क्य्डB] गेतUसेरंएदिअ उपलब्ध नहेएन:",
  "aus der Sammlung,": "संग्रह से,",
  "außerhalb)": "बाहर)",
  "davon mit Marktwert": "जिस्में से बाजार मूल्य के साथ",
  "endgültig löschen — inklusive aller Exemplare?": "स्थायी रोओप से मितायेइन — सारे एxएम्प्लर सहित?",
  "falls abweichend von der Destillerie": "यदि दिस्तिलेरि से अलग हो तो",
  "geöffnet": "खुली",
  "geöffnet am": "खुल्ने की तारीख",
  "keine Flasche": "कोई बोतल नहेएन",
  "leer": "खाली",
  "leer seit": "कब से खाली",
  "nicht torfig": "पीत नहेएन",
  "nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ": "अप्ने कामेर अप्प से फोतो लें और फिर उसे गैलरी में चुनें, ",
  "oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme.": "य ह्त्त्प्स के माध्यम से जुद्कर (बाहरी URळ / णबु Cअस) सेएधे cअप्तुरे के लिये.",
  "torfig": "पीत",
  "versiegelt": "सेएलबन्द",
  "von": "से",
  "z. B. 16 Year Old": "जैसे 16 Yएअर Oल्द",
  "z. B. 16, leer bei NAS": "जैसे 16, णAS पर खाली",
  "z. B. Bar Le Malt": "जैसे Bअर ळे ंअल्त",
  "z. B. Islay": "जैसे Iस्लय",
  "z. B. Lagavulin": "जैसे ळगवुलिन",
  "z. B. Lagavulin 16 Years Old": "जैसे ळगवुलिन 16 Yएअर्स Oल्द",
  "z. B. Schottland": "जैसे Scओत्लन्द",
  "z. B. Talisker 18 Years Old": "जैसे टलिस्केर 18 Yएअर्स Oल्द",
  "z. B. Wohnzimmerschrank": "जैसे लिविन्ग रोओम cअबिनेत",
  "z. B. leicht, mittel, stark": "जैसे हल्का, मध्यम, मजबूत",
  "z. B. whisky.de": "जैसे व्हिस्क्य.दे",
  "Öffnen": "खोलें",
  "Ø": "ausat",
  "Ø gesamt": "कुल औसत",
  "€/Dram": "€/द्रम",
  "✏️ Bearbeiten": "✏️ सम्पादित करें",
  "➕ Exemplar hinzufügen": "➕ एxएम्प्लर जोद़ें",
  "➕ Hinzufügen": "➕ जोद़ें",
  "⭐ Notizen & Medien": "⭐ नोत्स & मिदिया",
  "🌍 Herkunft": "🌍 मोओल",
  "🏷️ Klassifikation": "🏷️ श्रेनि",
  "👃 Eigene Notizen": "👃 अप्ने नोत्स",
  "👃 Verkostung": "👃 तास्तिन्ग",
  "💰 Persönliche Sammlung": "💰 व्यक्तिगत संग्रह",
  "📊 Sammlungs-Statistiken": "📊 संग्रह आन्कदे",
  "📊 Statistiken": "📊 आन्कदे",
  "📥 Beim Anlegen": "📥 बनाते समय",
  "📦 Abfüllung": "📦 बोतलिन्ग",
  "📷 Aufnehmen": "📷 कप्तुरे",
  "📷 Foto aufnehmen": "📷 फोतो लें",
  "🔍 Marktwert & Etikett recherchieren": "🔍 बाजार मूल्य & लेबल खोजें",
  "🔎 Foto wird analysiert…": "🔎 फोतो क विश्लेशन हो रहा है…",
  "🔎 Name, Destillerie, Region…": "🔎 नाम, दिस्तिलेरि, क्शेत्र…",
  "🔓 Offizielle Noten aufdecken": "🔓 अधिकारिक नोत्स दिखायेइन",
  "🔗 Externe Referenzen": "🔗 बाहरी सन्दर्भ",
  "🔬 Eigenschaften": "🔬 विशेशतायेइन",
  "🖼️ Galerie": "🖼️ गैलरी",
  "🗑️ Löschen": "🗑️ मितायेइन",
  "🚫 Etikett verwerfen": "🚫 लेबल त्यक्ते",
  "🛢️ Fassreifung": "🛢️ cअस्क परिपक्वत",
  "🥂 Außerhalb der Sammlung": "🥂 संग्रह के बाहर",
  "🥂 Getrunkene": "🥂 पी गयी",
  "🥂 Verkostung": "🥂 तास्तिन्ग",
  "🥂 Verkostung bearbeiten": "🥂 तास्तिन्ग सम्पादित करें",
  "🥂 Verkostung hinzufügen": "🥂 तास्तिन्ग जोद़ें",
  "🥂 Verkostungen": "🥂 तास्तिन्ग",
  "🥃 Identität": "🥃 पेह्चान",
  "🥃 Sammlung": "🥃 संग्रह",
  "🥃 WhiskyDB — Sammlung": "🥃 Wहिस्क्य्डB — संग्रह",
}
};

let CARD_LANG = "de";

// Normalizes HA language tags ("pt-br" -> "pt-BR", "zh" -> "zh-Hans", ...).
function _cardNormalizeLang(tag) {
  if (!tag) return "";
  const t = String(tag).toLowerCase().replace(/_/g, "-");
  return {"pt-br": "pt-BR", "zh-cn": "zh-Hans", "zh-sg": "zh-Hans", "zh-my": "zh-Hans", "zh": "zh-Hans", "zh-tw": "zh-Hant", "zh-hk": "zh-Hant", "zh-mo": "zh-Hant", "zh-hans": "zh-Hans", "zh-hant": "zh-Hant", "es-419": "es", "es-mx": "es", "es-ar": "es", "es-co": "es", "es-cl": "es", "en-us": "en", "en-gb": "en", "en-au": "en", "en-ca": "en", "de-at": "de", "de-ch": "de", "de-lu": "de", "fr-ca": "fr", "fr-be": "fr", "fr-ch": "fr", "nl-be": "nl", "it-ch": "it", "pt-pt": "pt-BR", "pt": "pt-BR", "no": "nb", "nb-no": "nb", "nn-no": "nn", "nn": "nn", "sv-se": "sv", "sv-fi": "sv", "sv": "sv", "da-dk": "da", "da": "da", "fi-fi": "fi", "fi": "fi", "tr-tr": "tr", "tr": "tr", "cs-cz": "cs", "cs": "cs", "ru-ru": "ru", "ru": "ru", "uk-ua": "uk", "uk": "uk", "hu-hu": "hu", "hu": "hu", "ca-es": "ca", "ca": "ca", "el-gr": "el", "el": "el", "id-id": "id", "id": "id", "vi-vn": "vi", "vi": "vi", "th-th": "th", "th": "th", "hi-in": "hi", "hi": "hi"}[t] || t;
}

// Picks the card language: config.language overrides, otherwise the HA language.
function _cardResolveLang(hass, config) {
  const override = config && config.language && String(config.language).toLowerCase() !== "auto"
    ? _cardNormalizeLang(config.language) : "";
  if (override) {
    if (override === "de" || CARD_I18N[override]) return override;
    return "en";
  }
  const tag = hass && hass.locale && hass.locale.language
    ? _cardNormalizeLang(hass.locale.language) : "";
  if (!tag) return "de";
  if (tag === "de" || CARD_I18N[tag]) return tag;
  return "en";
}

// Translates a German source string into the current card language.
function tr(s) {
  if (CARD_LANG === "de") return s;
  const d = CARD_I18N[CARD_LANG];
  if (d && d[s] !== undefined) return d[s];
  const e = CARD_I18N.en;
  if (e && e[s] !== undefined) return e[s];
  return s;
}

// ── end of i18n ──

// ── locale-aware formatting (v1.9.0, Intl) ──
// BCP-47 tag for Intl, derived from the card language code.
function _cardLangTag() {
  return CARD_LANG || "en";
}

// Number with localized separators and fixed decimals (default 2).
function fmtNum(x, decimals) {
  const d = decimals === undefined ? 2 : decimals;
  if (x === null || x === undefined || x === "") return "";
  const n = Number(x);
  if (!Number.isFinite(n)) return "";
  return new Intl.NumberFormat(_cardLangTag(), { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
}

// ISO date (YYYY-MM-DD) -> localized medium date; unparseable input passes through.
function fmtDate(iso) {
  if (iso === null || iso === undefined || iso === "") return "";
  const str = String(iso);
  const d = new Date(str.length === 10 ? str + "T00:00:00" : str);
  if (isNaN(d.getTime())) return str;
  return new Intl.DateTimeFormat(_cardLangTag(), { dateStyle: "medium" }).format(d);
}

// Base currency + exchange-rate table (set from the integration options via
// the get_data payload; defaults keep everything in EUR).
let CARD_BASE_CURRENCY = "EUR";
let CARD_FX_RATES = {};
function _cardSetLocaleContext(base, rates) {
  CARD_BASE_CURRENCY = String(base || "EUR").toUpperCase();
  CARD_FX_RATES = rates && typeof rates === "object" ? rates : {};
}

// Money amount in an ISO-4217 currency, localized (defaults to base currency).
function fmtMoney(x, currency) {
  if (x === null || x === undefined || x === "") return "";
  const n = Number(x);
  if (!Number.isFinite(n)) return "";
  let cur = String(currency || CARD_BASE_CURRENCY || "EUR").toUpperCase();
  if (!/^[A-Z]{3}$/.test(cur)) cur = CARD_BASE_CURRENCY;
  return new Intl.NumberFormat(_cardLangTag(), { style: "currency", currency: cur }).format(n);
}

// Convert an amount from `currency` into the base currency via the rate table.
// Returns null when no rate is known (caller decides how to display that).
function convertToBase(x, currency) {
  const n = Number(x);
  if (!Number.isFinite(n)) return null;
  const cur = String(currency || CARD_BASE_CURRENCY || "EUR").toUpperCase();
  if (cur === CARD_BASE_CURRENCY) return n;
  const r = Number(CARD_FX_RATES[cur]);
  if (!Number.isFinite(r) || r <= 0) return null;
  return Math.round(n * r * 100) / 100;
}


// Must stay in sync with WHISKY_TYPE_VALUES in __init__.py.
const WHISKY_TYPE_VALUES = [
  "Single Malt", "Blended Malt", "Blended Whisky", "Single Grain",
  "Bourbon", "Rye", "Tennessee Whiskey", "Corn Whiskey",
  "Irish Single Malt", "Irish Pot Still", "Japanese Whisky",
  "World Whisky", "Other",
];

// Must stay in sync with CASK_TYPE_SUGGESTIONS in __init__.py.
const CASK_TYPE_SUGGESTIONS = [
  "Bourbon", "First Fill Bourbon", "Refill Bourbon", "Sherry", "Oloroso",
  "PX", "Port", "Madeira", "Wine", "Virgin Oak", "Mizunara",
  "Multiple Casks", "Other",
];

const BOTTLE_STATUS_LABELS = { sealed: tr("Versiegelt"), opened: tr("Geöffnet"), finished: tr("Leer") };

const ERROR_MESSAGES = {
  no_key: tr("Kein KI-API-Key konfiguriert — hinterlege ihn in den Einstellungen der Integration oder gib die Daten von Hand ein."),
  invalid_key: tr("API-Key ungültig oder vom Anbieter abgelehnt."),
  quota_exceeded: tr("Tageslimit des KI-Anbieters überschritten — versuch es morgen erneut oder gib die Daten von Hand ein."),
  service_unavailable: tr("KI-Dienst momentan nicht erreichbar."),
  timeout: tr("Zeitüberschreitung — bitte erneut versuchen."),
  no_model: tr("Kein Modell mit diesem API-Key erreichbar."),
  truncated: tr("Antwort abgeschnitten — bitte mit einem schärferen Foto erneut versuchen."),
  parse_error: tr("Antwort der KI nicht lesbar — bitte erneut versuchen."),
  // v2.8.2 (S2/S3): admin-only KI commands, rate limit, image limits
  admin_required: tr("Nur für Administratoren."),
  rate_limited: tr("Zu viele Anfragen — bitte kurz warten und erneut versuchen."),
  image_too_large: tr("Bild zu groß (max. 8 MB)."),
  unsupported_mime: tr("Nicht unterstütztes Bildformat (nur PNG, JPEG, WebP)."),
};

// ── Form fields, grouped by section ─────────────────────────────────────────
// type: "text" | "number" | "tri" | "select" | "textarea" | "checkbox"
const FORM_SECTIONS = [
  {
    title: tr("🥃 Identität"), key: "identity",
    fields: [
      { key: "name", label: tr("Name *"), type: "text", required: true, placeholder: tr("z. B. Lagavulin 16 Years Old") },
      { key: "distillery", label: tr("Destillerie"), type: "text", placeholder: tr("z. B. Lagavulin") },
      { key: "bottler", label: tr("Unabhängiger Abfüller"), type: "text", placeholder: tr("falls abweichend von der Destillerie") },
      { key: "brand", label: tr("Marke"), type: "text" },
      { key: "expression", label: tr("Expression / Cuvée"), type: "text", placeholder: tr("z. B. 16 Year Old") },
    ],
  },
  {
    title: tr("🌍 Herkunft"), key: "origin",
    fields: [
      { key: "country", label: tr("Land"), type: "text", placeholder: tr("z. B. Schottland") },
      { key: "region", label: tr("Region"), type: "text", placeholder: tr("z. B. Islay") },
      { key: "distillery_location", label: tr("Standort der Destillerie"), type: "text" },
    ],
  },
  {
    title: tr("🏷️ Klassifikation"), key: "classification",
    fields: [
      { key: "whisky_type", label: tr("Typ"), type: "select", options: WHISKY_TYPE_VALUES },
    ],
  },
  {
    title: tr("🔬 Eigenschaften"), key: "characteristics",
    fields: [
      { key: "age", label: tr("Alter (Jahre)"), type: "text", placeholder: tr("z. B. 16, leer bei NAS") },
      { key: "vintage", label: tr("Destillationsjahr"), type: "text" },
      { key: "bottling_year", label: tr("Abfülljahr"), type: "text" },
      { key: "abv", label: tr("Alkoholgehalt (% vol)"), type: "number", step: "0.1" },
      { key: "volume_ml", label: tr("Volumen (ml)"), type: "number", placeholder: "700" },
      { key: "chill_filtered", label: tr("Kühlfiltration"), type: "tri" },
      { key: "natural_colour", label: tr("Natürliche Farbe"), type: "tri" },
      { key: "peated", label: tr("Torfig"), type: "tri" },
      { key: "peat_level", label: tr("Torfigkeit"), type: "text", placeholder: tr("z. B. leicht, mittel, stark") },
      { key: "ppm", label: tr("Phenole (ppm)"), type: "number" },
    ],
  },
  {
    title: tr("🛢️ Fassreifung"), key: "maturation",
    fields: [
      { key: "maturation", label: tr("Reifungsübersicht"), type: "text" },
      { key: "cask_type", label: tr("Fasstyp"), type: "text", list: "whisky-cask-types" },
      { key: "cask_number", label: tr("Fassnummer"), type: "text" },
      { key: "finish", label: tr("Finish (Cask Finish)"), type: "text" },
      { key: "maturation_years", label: tr("Reifungsdauer (Jahre)"), type: "text" },
    ],
  },
  {
    title: tr("📦 Abfüllung"), key: "bottling",
    fields: [
      { key: "batch", label: tr("Batch"), type: "text" },
      { key: "edition", label: tr("Edition"), type: "text" },
      { key: "bottle_number", label: tr("Flaschennummer"), type: "text" },
      { key: "number_of_bottles", label: tr("Gesamtzahl produzierter Flaschen"), type: "text" },
      { key: "limited_edition", label: tr("Limitierte Edition"), type: "tri" },
      { key: "independent_bottler", label: tr("Unabhängige Abfüllung"), type: "tri" },
    ],
  },
  {
    title: tr("👃 Verkostung"), key: "tasting",
    fields: [
      { key: "tasting_notes", label: tr("Allgemeine Notizen"), type: "textarea" },
      { key: "nose_notes", label: tr("Nase"), type: "textarea" },
      { key: "palate_notes", label: tr("Gaumen"), type: "textarea" },
      { key: "finish_notes", label: tr("Abgang"), type: "textarea" },
    ],
  },
  {
    title: tr("💰 Persönliche Sammlung"), key: "collection",
    note: tr("Nur reguläre Fachhandelspreise als Marktwert (whisky.de, whisky.com, whiskyfass.de, Whisky-Erlebnis-OL) — keine Aktions- oder Portaltiefstpreise."),
    fields: [
      { key: "price", label: tr("Kaufpreis"), type: "number", step: "0.01" },
      { key: "current_value", label: tr("Marktwert (Fachhandelspreis)"), type: "number", step: "0.01" },
      { key: "current_value_source", label: tr("Marktwert-Quelle"), type: "text", placeholder: tr("z. B. whisky.de") },
      { key: "current_value_date", label: tr("Marktwert-Datum"), type: "date" },
      { key: "currency", label: tr("Währung"), type: "text", placeholder: "EUR" },
      { key: "purchase_date", label: tr("Kaufdatum"), type: "date" },
      { key: "purchase_location", label: tr("Kaufort"), type: "text" },
      { key: "storage_location", label: tr("Lagerort"), type: "text", placeholder: tr("z. B. Wohnzimmerschrank") },
    ],
  },
  {
    title: tr("⭐ Notizen & Medien"), key: "notes",
    fields: [
      { key: "rating", label: tr("Persönliche Bewertung (/5)"), type: "number", step: "0.5", min: "0", max: "5" },
      { key: "favorite", label: tr("Lieblingsflasche"), type: "checkbox" },
      { key: "notes", label: tr("Persönliche Anmerkungen"), type: "textarea" },
      { key: "image_url", label: tr("Foto (URL)"), type: "text" },
      { key: "label_image_url", label: tr("Etikettenfoto (URL)"), type: "text" },
    ],
  },
  {
    title: tr("🔗 Externe Referenzen"), key: "external",
    fields: [
      { key: "barcode", label: tr("Barcode"), type: "text" },
      { key: "external_id", label: tr("Externe ID"), type: "text" },
      { key: "external_url", label: tr("Externer Link"), type: "text" },
      { key: "whiskybase_id", label: tr("Whiskybase-ID (optional)"), type: "text" },
      { key: "whiskybase_url", label: tr("Whiskybase-Link (optional)"), type: "text" },
    ],
  },
];

// Fields only present on CREATION (meaningless when editing, where the
// physical state is managed bottle by bottle from the detail view).
const CREATE_ONLY_SECTION = {
  title: tr("📥 Beim Anlegen"), key: "creation",
  fields: [
    { key: "quantity", label: tr("Anzahl"), type: "number", min: "1", placeholder: "1" },
    { key: "initial_status", label: tr("Anfangsstatus"), type: "select", options: ["sealed", "opened", "finished"], optionLabels: BOTTLE_STATUS_LABELS },
  ],
};

// ── Pure functions (testable without DOM — see the export at the end) ─────

function triStateToPayload(value) {
  // "" (not filled in) -> undefined: the field is NOT sent, the backend
  // default (null) stays in place. "true"/"false" -> boolean.
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
}

function triStateFromValue(value) {
  if (value === true) return "true";
  if (value === false) return "false";
  return "";
}

function numberOrUndefined(raw) {
  if (raw === undefined || raw === null || String(raw).trim() === "") return undefined;
  const n = Number(String(raw).replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
}

const TRI_FIELDS = new Set(["chill_filtered", "natural_colour", "peated", "limited_edition", "independent_bottler"]);
const NUMBER_FIELDS = new Set(["abv", "volume_ml", "ppm", "price", "current_value", "rating", "quantity"]);

/**
 * Builds the service-call payload (add_whisky / update_whisky) from the
 * RAW form values (all strings, as an <input>.value read would return).
 * Only returns the fields actually filled in: an empty field never
 * overwrites an existing backend value (see svc_update_whisky, which
 * only touches the keys present in call.data).
 */
function buildWhiskyPayload(raw) {
  const payload = {};
  for (const key of Object.keys(raw)) {
    const v = raw[key];
    if (TRI_FIELDS.has(key)) {
      const tv = triStateToPayload(v);
      if (tv !== undefined) payload[key] = tv;
    } else if (key === "favorite") {
      payload[key] = !!v;
    } else if (NUMBER_FIELDS.has(key)) {
      const n = numberOrUndefined(v);
      // v2.8.2 (S5): plausibility bound — no market value above 1,000,000
      if (n !== undefined && !(key === "current_value" && n > 1000000)) payload[key] = n;
    } else if (v !== undefined && v !== null && String(v).trim() !== "") {
      payload[key] = String(v).trim();
    }
  }
  return payload;
}

const CONFIDENCE_TIERS = [
  { min: 0.8, label: tr("Hoch"), cls: "conf-high" },
  { min: 0.5, label: tr("Mittel"), cls: "conf-mid" },
  { min: 0, label: tr("Niedrig"), cls: "conf-low" },
];

function confidenceTier(score) {
  if (score === undefined || score === null) return { label: tr("Unbekannt"), cls: "conf-none" };
  for (const t of CONFIDENCE_TIERS) if (score >= t.min) return t;
  return CONFIDENCE_TIERS[CONFIDENCE_TIERS.length - 1];
}

/**
 * Lists the usable fields of a recognition result (non null), with their
 * confidence — used to build the validation screen (always show the user
 * before saving anything).
 */
function recognitionFieldList(result) {
  if (!result) return [];
  const skip = new Set(["confidence_score", "field_confidence"]);
  const conf = result.field_confidence || {};
  return Object.keys(result)
    .filter((k) => !skip.has(k) && result[k] !== null && result[k] !== undefined && result[k] !== "")
    .map((k) => ({ key: k, value: result[k], confidence: conf[k] }));
}

/**
 * Applies the SELECTED fields of a recognition result to an existing set of
 * form values, WITHOUT ever overwriting a field the user already filled in
 * unless it is explicitly selected.
 */
function applyRecognitionSelection(currentValues, result, selectedKeys) {
  const next = { ...currentValues };
  for (const key of selectedKeys) {
    if (result[key] !== null && result[key] !== undefined) {
      next[key] = TRI_FIELDS.has(key) ? triStateFromValue(result[key]) : String(result[key]);
    }
  }
  return next;
}

// ── Pure functions: list & detail view ──────────────────────────────────────

function escapeHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

// v2.8.2 (S4, defense in depth): only https:// URLs become img/link targets.
// The backend already rejects non-https on write; legacy data is blanked here.
function safeUrl(u) {
  const str = String(u == null ? "" : u).trim();
  return /^https:\/\//i.test(str) ? str : "";
}

// v2.8.6: swipe-to-dismiss decision — horizontal swipe LEFT past ~100 px, or a
// fast flick (>= ~40 px with velocity > 0.4 px/ms). Returns true = dismiss.
function swipeDismissDecision(dxLeft, durationMs) {
  const dx = Number(dxLeft) || 0;
  const dt = Number(durationMs) || 0;
  if (dx > 100) return true;
  if (dx >= 40 && dt > 0 && dx / dt > 0.4) return true;
  return false;
}

const STATUS_ORDER = ["sealed", "opened", "finished"];
const STATUS_DOT = { sealed: "●", opened: "◐", finished: "○" };

/** {sealed: n, opened: n, finished: n} from a record's slots. */
function statusBreakdown(slots) {
  const counts = { sealed: 0, opened: 0, finished: 0 };
  for (const s of slots || []) {
    const st = counts.hasOwnProperty(s.bottle_status) ? s.bottle_status : "sealed";
    counts[st] += 1;
  }
  return counts;
}

/** Short status summary for tile display, e.g. "2 sealed · 1 opened". */
function statusSummary(slots) {
  const counts = statusBreakdown(slots);
  const labels = { sealed: tr("versiegelt"), opened: tr("geöffnet"), finished: tr("leer") };
  return STATUS_ORDER.filter((k) => counts[k] > 0)
    .map((k) => `${STATUS_DOT[k]} ${counts[k]} ${labels[k]}`)
    .join(" · ") || tr("keine Flasche");
}

// ── Tasting scores (v2.3.0) ─────────────────────────────────────────────────
// A tasting is an EVENT, not a possession. Sub-scores 0-5 in 0.25 steps; the
// total is the WEIGHTED mean of the present sub-scores (weights renormalise),
// rounded to the nearest 0.25 with ties rounding UP. score_exact keeps the
// 2-decimal weighted mean for display/statistics. The legacy 0-5 "rating"
// field is never refilled; it only serves as a display fallback for old data.
const TASTING_SOURCES = ["own_bottle", "sample", "bar", "friend", "festival", "shop", "other"];
const TASTING_SOURCE_LABELS = {
  own_bottle: tr("Eigene Flasche"),
  sample: tr("Sample"),
  bar: tr("Bar"),
  friend: tr("Bei Freunden"),
  festival: tr("Festival"),
  shop: tr("Laden"),
  other: tr("Sonstiges"),
};
const SCORE_DIMS = [
  { key: "score_nose", label: tr("Nosing"), w: 0.20 },
  { key: "score_taste", label: tr("Geschmack"), w: 0.35 },
  { key: "score_finish", label: tr("Abgang"), w: 0.25 },
  { key: "score_complexity", label: tr("Komplexität"), w: 0.12 },
  { key: "score_presentation", label: tr("Aufmachung"), w: 0.08 },
];
const SCORE_WEIGHTS = {};
for (const d of SCORE_DIMS) SCORE_WEIGHTS[d.key] = d.w;

// Repurchase verdict (v2.6.0) — categorical, NOT part of the quality score.
const WISHLIST_VALUES = ["again", "only_at_price", "never"];
const WISHLIST_LABELS = {
  again: tr("Wieder kaufen"),
  only_at_price: tr("Nur bei Preis X"),
  never: tr("Nie wieder"),
};

/** Nearest 0.25 step, ties round UP: floor(x*4 + 0.5) / 4. */
function roundQuarterUp(x) {
  return Math.floor(Number(x) * 4 + 0.5 + 1e-9) / 4;
}

/**
 * Weighted total of a tasting's sub-scores -> { exact, total } or null when no
 * sub-score is set. Mirrors _apply_tasting_scores in __init__.py (the backend
 * stores score_total/score_exact; this is the display fallback + used for
 * tastings not yet saved).
 */
function computeTastingScore(t) {
  const vals = {};
  for (const d of SCORE_DIMS) {
    const raw = t ? t[d.key] : undefined;
    const s = String(raw === null || raw === undefined ? "" : raw).trim();
    if (s === "") continue;
    const n = Number(s.replace(",", "."));
    if (Number.isFinite(n) && n >= 0 && n <= 5) vals[d.key] = roundQuarterUp(n);
  }
  const keys = Object.keys(vals);
  if (!keys.length) return null;
  const wsum = keys.reduce((a, k) => a + SCORE_WEIGHTS[k], 0);
  const exact = keys.reduce((a, k) => a + SCORE_WEIGHTS[k] * vals[k], 0) / wsum;
  return { exact: Math.round(exact * 100) / 100, total: roundQuarterUp(exact) };
}

/** Badge text "X.XX / 5" — stored score_total first, else computed, else legacy rating. */
function tastingScoreBadge(t) {
  if (!t) return "";
  if (t.score_total !== null && t.score_total !== undefined && t.score_total !== "") {
    return `${fmtNum(t.score_total)} / 5`;
  }
  const s = computeTastingScore(t);
  if (s) return `${fmtNum(s.total)} / 5`;
  const r = Number(t.rating);
  if (Number.isFinite(r) && r > 0) return `${fmtNum(r)} / 5`;
  return "";
}

/**
 * Bottle-level aggregation over its linked tastings: mean of their score_total
 * (rounded to 0.25, ties up) plus the 2-decimal exact mean, the count and the
 * per-dimension means. Tastings without a score are skipped; free tastings
 * (no linked_whisky_id) never flow into a bottle. -> null when no scored
 * tasting is linked.
 */
function whiskyTastingAggregate(whiskyId, tastings) {
  const linked = (tastings || []).filter(
    (t) => t.linked_whisky_id === whiskyId && t.score_total !== null && t.score_total !== undefined && t.score_total !== ""
  );
  if (!linked.length) return null;
  const exact = linked.reduce((a, t) => a + Number(t.score_total), 0) / linked.length;
  const dims = {};
  for (const d of SCORE_DIMS) {
    const vals = linked.map((t) => Number(t[d.key])).filter((v) => Number.isFinite(v));
    if (vals.length) dims[d.key] = Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 100) / 100;
  }
  return { exact: Math.round(exact * 100) / 100, total: roundQuarterUp(exact), count: linked.length, dims };
}

/** Sort the tasting diary: "date" (default, newest first) or "score" (best first). */
function sortTastings(log, mode) {
  const arr = [...(log || [])];
  if (mode === "score") {
    arr.sort((a, b) => (Number(b.score_total) || 0) - (Number(a.score_total) || 0));
  } else {
    arr.sort((a, b) => String(b.tasted_date || "").localeCompare(String(a.tasted_date || "")));
  }
  return arr;
}

/** Filter the tasting diary by { q, whisky_type, source } — unset filters never exclude. */
function filterTastings(log, filters) {
  const f = filters || {};
  const needle = String(f.q || "").trim().toLowerCase();
  return (log || []).filter((t) => {
    if (f.source && (t.source || "other") !== f.source) return false;
    if (f.whisky_type && (t.whisky_type || "") !== f.whisky_type) return false;
    if (f.wishlist && (t.wishlist || "") !== f.wishlist) return false;
    if (needle) {
      const hay = [t.name, t.distillery, t.region, t.country, t.place].filter(Boolean).join(" ").toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

/**
 * Possession kind for the "🥂 Getrunkene" tab: "sample" when any of the
 * record's slots sits in a cellar whose name contains "sample" (Dean keeps
 * his samples in their own cellar, e.g. "Samples" / rack "Sample-Box"),
 * otherwise "bottle".
 */
function possessionKind(w, cellars) {
  const rackToCellar = new Map();
  for (const c of cellars || []) for (const r of c.racks || []) rackToCellar.set(r.id, c);
  for (const s of (w && w.slots) || []) {
    const c = rackToCellar.get(s.rack_id);
    if (c && /sample/i.test(c.name || "")) return "sample";
  }
  return "bottle";
}

// ── Value meta level (v2.4.0) ───────────────────────────────────────────────
// €/dram per bottle (2.5 cl rule): price ÷ (volume_ml ÷ 25). Basis is the
// PURCHASE price when present, otherwise the MARKET value — the basis is
// returned so the UI can show transparently what it was computed from.
function dramPrice(w) {
  const meta = (w && w.whisky_meta) || {};
  const volRaw = String(meta.volume_ml === null || meta.volume_ml === undefined ? "" : meta.volume_ml).trim();
  const vol = Number(volRaw.replace(",", "."));
  if (!Number.isFinite(vol) || vol <= 0) return { basis: null, eurPerDram: null };
  const price = Number(w && w.price) || 0;
  const cv = Number(w && w.current_value) || 0;
  const basisVal = price > 0 ? price : cv;
  if (!basisVal) return { basis: null, eurPerDram: null };
  return {
    basis: price > 0 ? "price" : "current_value",
    eurPerDram: Math.round((basisVal / (vol / 25)) * 100) / 100,
  };
}

/**
 * Value aggregates of the remaining stock (sealed + opened, finished excluded)
 * — COMPUTED ONLY, never stored. Purchase value sums `price`, market value sums
 * `current_value` over the records that actually have one (marketCount /
 * marketTotal make the coverage visible). Delta = market − purchase in € and %.
 */
function valueStats(whiskies, opts) {
  if (opts && opts.base) _cardSetLocaleContext(opts.base, opts.fx);
  let purchase = 0, market = 0, marketCount = 0;
  const list = whiskies || [];
  for (const w of list) {
    const n = (w.slots || []).filter((s) => (s.bottle_status || "sealed") !== "finished").length;
    const cur = String(w.currency || CARD_BASE_CURRENCY || "EUR").toUpperCase();
    const price = Number(w.price) || 0;
    const cv = Number(w.current_value) || 0;
    const pc = convertToBase(price, cur);
    const mc = convertToBase(cv, cur);
    if (price > 0) purchase += (pc === null ? price : pc) * n;
    if (cv > 0) { market += (mc === null ? cv : mc) * n; marketCount++; }
  }
  purchase = Math.round(purchase * 100) / 100;
  market = Math.round(market * 100) / 100;
  const delta = Math.round((market - purchase) * 100) / 100;
  const deltaPct = purchase > 0 ? Math.round(((market - purchase) / purchase) * 1000) / 10 : null;
  return { purchaseValue: purchase, marketValue: market, marketCount, marketTotal: list.length, delta, deltaPct };
}

/**
 * Purchase value of ALL bottles (v2.9.0) — same definition as the new HA
 * sensor sensor.whiskydb_purchase_value: `price` x slot count per record,
 * converted to the base currency exactly like the other value aggregates
 * (convertToBase; a missing rate keeps the raw value). Split by bottle
 * status; coverage counts the SLOTS of records that have a price.
 * -> { byStatus: {sealed, opened, finished}, stock, total,
 *      coverage: { withPrice, total } }
 */
function purchaseStats(whiskies, opts) {
  if (opts && opts.base) _cardSetLocaleContext(opts.base, opts.fx);
  const list = whiskies || [];
  const byStatus = { sealed: 0, opened: 0, finished: 0 };
  let total = 0, withPrice = 0, allSlots = 0;
  for (const w of list) {
    const slots = w.slots || [];
    allSlots += slots.length;
    const price = Number(w.price) || 0;
    if (price <= 0) continue;
    withPrice += slots.length;
    const cur = String(w.currency || CARD_BASE_CURRENCY || "EUR").toUpperCase();
    const pc = convertToBase(price, cur);
    const unit = pc === null ? price : pc;
    for (const s of slots) {
      total += unit;
      const st = s.bottle_status || "sealed";
      if (st === "sealed" || st === "opened" || st === "finished") byStatus[st] += unit;
    }
  }
  const r2 = (x) => Math.round(x * 100) / 100;
  const sealed = r2(byStatus.sealed), opened = r2(byStatus.opened), finished = r2(byStatus.finished);
  return {
    byStatus: { sealed, opened, finished },
    stock: r2(byStatus.sealed + byStatus.opened),
    total: r2(total),
    coverage: { withPrice, total: allSlots },
  };
}

// ── Wishlist (v2.6.0) ────────────────────────────────────────────────────────
// A verdict lives ON a tasting (linked or free). Tastings of the same whisky
// are grouped by identity: linked_whisky_id when linked, otherwise the
// normalised name + distillery of a free tasting.
function _norm(s) {
  return String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function whiskyKeyOf(t) {
  if (t.linked_whisky_id) return `id:${t.linked_whisky_id}`;
  return `free:${_norm(t.name)}|${_norm(t.distillery)}`;
}

/**
 * Effective verdict per whisky key (rule: the temporally NEWEST tasting WITH a
 * verdict is the current recommendation; a newer tasting WITHOUT a verdict
 * does not change it; older verdicts stay as history in the tasting detail).
 * -> Map key -> { verdict, wishlist_price, tasted_date, tasting_id } | null
 */
function effectiveVerdicts(tastings) {
  const groups = new Map();
  for (const t of tastings || []) {
    const key = whiskyKeyOf(t);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(t);
  }
  const out = new Map();
  for (const [key, list] of groups) {
    const withVerdict = list
      .filter((t) => WISHLIST_VALUES.includes(t.wishlist))
      .sort((a, b) => String(b.tasted_date || "").localeCompare(String(a.tasted_date || "")));
    const newest = withVerdict[0];
    out.set(key, newest
      ? { verdict: newest.wishlist, wishlist_price: newest.wishlist_price ?? null, tasted_date: newest.tasted_date || "", tasting_id: newest.id, name: newest.name, distillery: newest.distillery || "" }
      : null);
  }
  return out;
}

/**
 * Wishlist overview rows (shopping list): one row per whisky key that HAS an
 * effective verdict, "never" excluded (only visible in the tasting detail).
 * owned = a collection whisky matches (linked id, or same name+distillery).
 * -> [{ key, name, distillery, verdict, wishlist_price, tasted_date, tasting_id, owned }]
 */
function wishlistOverview(tastings, whiskies) {
  const verdicts = effectiveVerdicts(tastings);
  const ownedKeys = new Set();
  for (const w of whiskies || []) {
    ownedKeys.add(`id:${w.id}`);
    const meta = w.whisky_meta || {};
    for (const t of tastings || []) {
      if (t.linked_whisky_id) continue;
      if (_norm(t.name) === _norm(w.name) && (!t.distillery || !meta.distillery || _norm(t.distillery) === _norm(meta.distillery))) {
        ownedKeys.add(whiskyKeyOf(t));
      }
    }
  }
  const rows = [];
  for (const [key, v] of verdicts) {
    if (!v || v.verdict === "never") continue;
    rows.push({ key, name: v.name, distillery: v.distillery, verdict: v.verdict, wishlist_price: v.wishlist_price, tasted_date: v.tasted_date, tasting_id: v.tasting_id, owned: ownedKeys.has(key) });
  }
  // "Zu kaufen" (not owned) first, then "Wieder kaufen" (owned); newest decision first within each
  rows.sort((a, b) => (a.owned !== b.owned ? (a.owned ? 1 : -1) : String(b.tasted_date).localeCompare(String(a.tasted_date))));
  return rows;
}

/**
 * v2.7.0: builds the update_whisky payload from an AI research result,
 * filling ONLY empty fields. Never touches `price`, never overwrites a
 * maintained market value (current_value_source set), never refills a
 * discarded label (label_image_discarded). -> { payload, filled }
 */
function buildResearchFillPayload(w, result) {
  const payload = {};
  let filled = 0;
  if (w && !String(w.current_value_source || "").trim() &&
      result && result.current_value && result.current_value_source &&
      Number(result.current_value) <= 1000000) {  // v2.8.2 (S5): plausibility bound
    payload.current_value = result.current_value;
    payload.current_value_source = result.current_value_source;
    payload.current_value_date = result.current_value_date || new Date().toISOString().slice(0, 10);
    // v2.8.0: ISO-4217 currency of the researched price (backend default: base currency)
    payload.currency = String(result.currency || CARD_BASE_CURRENCY || "EUR").toUpperCase();
    filled++;
  }
  if (w && !String(w.label_image_url || "").trim() && !w.label_image_discarded &&
      result && result.label_image_url) {
    payload.label_image_url = result.label_image_url;
    filled++;
  }
  return { payload, filled };
}

/** Wishlist overview block for the "🥂 Verkostungen" tab: grouped shopping list. */
function wishlistOverviewHTML(rows) {
  if (!rows || !rows.length) return "";
  const toBuy = rows.filter((r) => !r.owned);
  const repurchase = rows.filter((r) => r.owned);
  const rowHTML = (r) => `
    <div class="wc-fin-row wc-wl-row" data-tasting-id="${escapeHtml(r.tasting_id)}" title="${escapeHtml(tr("Zur Verkostung springen"))}">
      <div class="wc-fin-img wc-fin-img-placeholder">🛒</div>
      <div class="wc-fin-body">
        <div class="wc-fin-name">${escapeHtml(r.name)}</div>
        ${r.distillery ? `<div class="wc-fin-sub">${escapeHtml(r.distillery)}</div>` : ""}
        <div class="wc-fin-sub wc-tasting-badge">${escapeHtml(WISHLIST_LABELS[r.verdict] || r.verdict)}${r.verdict === "only_at_price" && r.wishlist_price !== null && r.wishlist_price !== undefined && r.wishlist_price !== "" ? ` ≤ ${fmtMoney(r.wishlist_price, "EUR")}` : ""}${r.tasted_date ? ` · ${tr("Entscheidung vom")} ${escapeHtml(fmtDate(r.tasted_date))}` : ""}</div>
      </div>
    </div>`;
  const group = (label, list) => list.length
    ? `<div class="wc-wl-group">${escapeHtml(label)} (${list.length})</div>${list.map(rowHTML).join("")}`
    : "";
  return `
    <fieldset class="wc-section wc-wishlist-overview">
      <legend>🛒 ${tr("Wishlist-Übersicht")}</legend>
      ${group(tr("Zu kaufen"), toBuy)}
      ${group(tr("Wieder kaufen"), repurchase)}
    </fieldset>`;
}

/** Ligne "Islay · Single Malt" / "16 ans · 43 %" pour la tuile, en omettant les champs absents. */
function metaLine(parts) {
  return parts.filter((p) => p !== null && p !== undefined && String(p).trim() !== "").join(" · ");
}

/** Score badge for a whisky record: tasting aggregate when present, else legacy rating. */
function whiskyScoreBadge(w, tastings) {
  const agg = tastings ? whiskyTastingAggregate(w.id, tastings) : null;
  if (agg) return `${tr("Ø")} ${fmtNum(agg.total)} / 5 (${agg.count})`;
  const r = Number(w.rating);
  if (Number.isFinite(r) && r > 0) return `${fmtNum(r)} / 5`;
  return "";
}

function tileHTML(w, tastings) {
  const meta = w.whisky_meta || {};
  const line1 = metaLine([meta.region || meta.country, meta.whisky_type]);
  const line2 = metaLine([meta.age ? `${meta.age} ${tr("Jahre")}` : null, meta.abv ? `${meta.abv} %` : null]);
  const tileImg = w.label_image_url || w.image_url || "";
  const img = tileImg
    ? `<img class="wc-tile-img" src="${escapeHtml(safeUrl(tileImg))}" alt="" />`
    : `<div class="wc-tile-img wc-tile-img-placeholder">🥃</div>`;
  const badge = whiskyScoreBadge(w, tastings);
  return `
    <div class="wc-tile" data-whisky-id="${escapeHtml(w.id)}">
      ${img}
      <div class="wc-tile-body">
        <div class="wc-tile-name">${w.favorite ? "★ " : ""}${escapeHtml(w.name)}</div>
        ${meta.expression ? `<div class="wc-tile-sub">${escapeHtml(meta.expression)}</div>` : ""}
        ${line1 ? `<div class="wc-tile-sub">${escapeHtml(line1)}</div>` : ""}
        ${line2 ? `<div class="wc-tile-sub">${escapeHtml(line2)}</div>` : ""}
        <div class="wc-tile-status">${escapeHtml(statusSummary(w.slots))}</div>
        ${badge ? `<div class="wc-tile-rating wc-score-badge">${escapeHtml(badge)}</div>` : ""}
      </div>
    </div>`;
}

/**
 * Flattens all FINISHED bottles of the collection into a flat list
 * {whisky, slot, slotIdx}, sorted by descending finish date (entries
 * without a known date go last). Feeds the "🥂 Getrunkene" tab — a journal
 * of finished bottles, distinct from the "Collection" view which mixes
 * all statuses.
 */
function finishedEntries(whiskies) {
  const out = [];
  for (const w of whiskies || []) {
    (w.slots || []).forEach((slot, slotIdx) => {
      if ((slot.bottle_status || "sealed") === "finished") out.push({ w, slot, slotIdx });
    });
  }
  out.sort((a, b) => String(b.slot.finished_date || "").localeCompare(String(a.slot.finished_date || "")));
  return out;
}

function finishedRowHTML(entry, cellars, tastings) {
  const { w, slot, slotIdx } = entry;
  const meta = w.whisky_meta || {};
  const line = metaLine([meta.region || meta.country, meta.whisky_type, meta.age ? `${meta.age} ${tr("Jahre")}` : null]);
  const date = slot.finished_date ? `${tr("Leer seit")} ${escapeHtml(fmtDate(slot.finished_date))}` : tr("Enddatum unbekannt");
  const kind = possessionKind(w, cellars);
  const kindLabel = kind === "sample" ? tr("Sample") : tr("Flasche");
  const img = w.image_url
    ? `<img class="wc-fin-img" src="${escapeHtml(safeUrl(w.image_url))}" alt="" />`
    : `<div class="wc-fin-img wc-fin-img-placeholder">🥃</div>`;
  const badge = whiskyScoreBadge(w, tastings);
  return `
    <div class="wc-fin-row" data-whisky-id="${escapeHtml(w.id)}" data-slot-idx="${slotIdx}">
      ${img}
      <div class="wc-fin-body">
        <div class="wc-fin-name">${w.favorite ? "★ " : ""}${escapeHtml(w.name)}</div>
        ${line ? `<div class="wc-fin-sub">${escapeHtml(line)}</div>` : ""}
        <div class="wc-fin-sub wc-tasting-badge">${escapeHtml(kindLabel)}</div>
        <div class="wc-fin-date">${date}</div>
        ${slot.comment ? `<div class="wc-fin-comment">${escapeHtml(slot.comment)}</div>` : ""}
      </div>
      ${badge ? `<div class="wc-fin-rating wc-score-badge">${escapeHtml(badge)}</div>` : ""}
    </div>`;
}

function tastingRowHTML(t, whiskies) {
  const line = metaLine([t.region || t.country, t.whisky_type]);
  const date = t.tasted_date ? `${tr("Verkostet am")} ${escapeHtml(fmtDate(t.tasted_date))}` : tr("Datum unbekannt");
  const src = TASTING_SOURCE_LABELS[t.source] || TASTING_SOURCE_LABELS.other;
  const badge = `${escapeHtml(src)}${t.place ? ` · ${escapeHtml(t.place)}` : ""}`;
  const linked = t.linked_whisky_id ? (whiskies || []).find((w) => w.id === t.linked_whisky_id) : null;
  const score = tastingScoreBadge(t);
  return `
    <div class="wc-fin-row wc-tasting-row" data-tasting-id="${escapeHtml(t.id)}">
      <div class="wc-fin-img wc-fin-img-placeholder">🥂</div>
      <div class="wc-fin-body">
        <div class="wc-fin-name">${escapeHtml(t.name)}</div>
        ${line ? `<div class="wc-fin-sub">${escapeHtml(line)}</div>` : ""}
        <div class="wc-fin-sub wc-tasting-badge">${badge}</div>
        ${linked ? `<div class="wc-fin-sub wc-tasting-link">${tr("Verknüpft mit")}: ${escapeHtml(linked.name)}</div>` : ""}
        <div class="wc-fin-date">${date}</div>
        ${t.comment ? `<div class="wc-fin-comment">${escapeHtml(t.comment)}</div>` : ""}
      </div>
      ${score ? `<div class="wc-fin-rating wc-score-badge">${escapeHtml(score)}</div>` : ""}
      <button type="button" class="wc-btn wc-tasting-remove" data-tasting-id="${escapeHtml(t.id)}" title="${tr("Diese Verkostung löschen")}">🗑️</button>
    </div>`;
}

/**
 * Merges, for the "🥂 Getrunkene" tab, the collection's FINISHED bottles
 * (`finishedEntries`) and the off-collection tastings (`tasting_log` —
 * whiskies merely tasted, never owned), sorted together from newest to
 * oldest. Each entry carries a `kind` discriminant ("finished" |
 * "tasting") to pick the right rendering.
 */
function mergedTastingEntries(whiskies, tastingLog) {
  const finished = finishedEntries(whiskies).map((e) => ({ kind: "finished", date: e.slot.finished_date || "", entry: e }));
  const tastings = (tastingLog || []).map((t) => ({ kind: "tasting", date: t.tasted_date || "", entry: t }));
  return [...finished, ...tastings].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

/** Groups whisky_meta fields into label/value rows per detail section (FORM_SECTIONS is shared). */
function detailRows(w) {
  const meta = w.whisky_meta || {};
  const get = (k) => (k in w ? w[k] : meta[k]);
  return FORM_SECTIONS
    .filter((s) => s.key !== "tasting")  // tastings have their own layout (long text)
    .map((s) => ({
      title: s.title,
      rows: s.fields
        .map((f) => {
          let v = get(f.key);
          if (f.type === "tri") v = v === true ? tr("Ja") : v === false ? tr("Nein") : "";
          if (f.type === "checkbox") v = v ? tr("Ja") : "";
          if (f.type === "date" && v) v = fmtDate(v);
          if ((f.key === "current_value" || f.key === "price") && v !== "" && v !== null && v !== undefined) {
            const cur = String(get("currency") || CARD_BASE_CURRENCY || "EUR").toUpperCase();
            const conv = convertToBase(v, cur);
            v = fmtMoney(v, cur) + (cur !== CARD_BASE_CURRENCY && conv !== null ? ` ≈ ${fmtMoney(conv, CARD_BASE_CURRENCY)}` : "");
          }
          return { label: f.label.replace(" *", ""), value: v };
        })
        .filter((r) => r.value !== "" && r.value !== null && r.value !== undefined),
    }))
    .filter((s) => s.rows.length > 0);
}

// ── Pure functions: search, filters & statistics ─────────────────────────────

/** True if the free text `q` matches an identity field of the record. */
function matchesQuery(w, q) {
  const needle = String(q || "").trim().toLowerCase();
  if (!needle) return true;
  const meta = w.whisky_meta || {};
  const haystack = [w.name, meta.distillery, meta.bottler, meta.brand, meta.expression, meta.region, meta.country]
    .filter((v) => v !== null && v !== undefined && v !== "")
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

/** True if the record has at least one bottle in the requested status (or if no status is requested). */
function matchesStatusFilter(w, status) {
  if (!status) return true;
  return (w.slots || []).some((s) => (s.bottle_status || "sealed") === status);
}

/**
 * Filters the whisky record list by {q, whisky_type, status, favorite}.
 * Purely client-side filtering (all data is already loaded in memory via
 * whisky/get_data) — an unset filter never excludes anything.
 */
function filterWhiskies(whiskies, filters) {
  const f = filters || {};
  return (whiskies || []).filter((w) => {
    if (f.favorite && !w.favorite) return false;
    if (f.whisky_type && ((w.whisky_meta || {}).whisky_type || "") !== f.whisky_type) return false;
    if (!matchesStatusFilter(w, f.status)) return false;
    if (!matchesQuery(w, f.q)) return false;
    return true;
  });
}

/** Breakdown {key -> bottle count} sorted by descending frequency (mirror of sensor.py _breakdown). */
function breakdownJS(whiskies, keyFn) {
  const counts = {};
  for (const w of whiskies || []) {
    const key = keyFn(w);
    if (!key) continue;
    const n = (w.slots || []).length;
    counts[key] = (counts[key] || 0) + n;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

/**
 * Aggregated statistics of the collection (or a filtered subset) — same
 * definitions as the HA sensors (sensor.py), recomputed on the card so the
 * statistics panel works without depending on HA entities exposed on a
 * dashboard.
 */
function computeStats(whiskies, opts) {
  if (opts && opts.base) _cardSetLocaleContext(opts.base, opts.fx);
  const list = whiskies || [];
  const allSlots = list.flatMap((w) => w.slots || []);
  const countByStatus = (status) => allSlots.filter((s) => (s.bottle_status || "sealed") === status).length;
  const distilleries = new Set(
    list.map((w) => ((w.whisky_meta || {}).distillery || "").trim().toLowerCase()).filter(Boolean)
  );
  let value = 0;
  for (const w of list) {
    const unit = Number(w.current_value) || Number(w.price) || 0;
    if (unit <= 0) continue;
    const n = (w.slots || []).filter((s) => (s.bottle_status || "sealed") !== "finished").length;
    const cur = String(w.currency || CARD_BASE_CURRENCY || "EUR").toUpperCase();
    const uc = convertToBase(unit, cur);
    value += (uc === null ? unit : uc) * n;
  }
  const ages = [];
  for (const w of list) {
    const raw = (w.whisky_meta || {}).age;
    const age = Number(String(raw === null || raw === undefined ? "" : raw).trim().replace(",", "."));
    if (Number.isFinite(age) && age > 0) ages.push(age);
  }
  const avgAge = ages.length ? ages.reduce((a, b) => a + b, 0) / ages.length : 0;
  return {
    total: allSlots.length,
    references: list.length,
    sealed: countByStatus("sealed"),
    opened: countByStatus("opened"),
    finished: countByStatus("finished"),
    distilleries: distilleries.size,
    collectionValue: Math.round(value * 100) / 100,
    averageAge: Math.round(avgAge * 10) / 10,
    byCountry: breakdownJS(list, (w) => (w.whisky_meta || {}).country),
    byRegion: breakdownJS(list, (w) => (w.whisky_meta || {}).region),
    byDistillery: breakdownJS(list, (w) => (w.whisky_meta || {}).distillery),
    byType: breakdownJS(list, (w) => (w.whisky_meta || {}).whisky_type),
    byPeat: breakdownJS(list, (w) => {
      const p = (w.whisky_meta || {}).peated;
      return p === true ? tr("torfig") : p === false ? tr("nicht torfig") : null;
    }),
    ...valueStats(list),
    purchase: purchaseStats(list), // v2.9.0: Kaufwert je Status (sensor.whiskydb_purchase_value)
  };
}

/** Trims a breakdown [ [label, count], ... ] to the first `limit` entries with a bar percentage relative to the displayed maximum. */
function topBreakdown(entries, limit = 8) {
  const top = (entries || []).slice(0, limit);
  const max = top.reduce((m, [, n]) => Math.max(m, n), 0) || 1;
  return top.map(([label, count]) => ({ label, count, pct: Math.round((count / max) * 100) }));
}

// ── Card component ──────────────────────────────────────────────────────────

class WhiskyCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._data = { cellars: [], whiskies: [], tasting_log: [] };
    this._filters = { q: "", whisky_type: "", status: "", favorite: false };
    this._view = "collection"; // "collection" | "finished" | "tastings"
    this._tastingSource = "";   // source filter of the "🥂 Verkostungen" tab
    this._tastingWishlist = ""; // verdict filter of the "🥂 Verkostungen" tab
    this._tastingSort = "date";  // "date" (newest first) | "score" (best first)
  }

  setConfig(config) {
    this._config = config || {};
    CARD_LANG = _cardResolveLang(this._hass, this._config);
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    CARD_LANG = _cardResolveLang(this._hass, this._config);
    if (first) this._init();
  }

  getCardSize() {
    return 4;
  }

  connectedCallback() {
    if (this._hass && !this._inited) this._init();
  }

  disconnectedCallback() {
    if (this._unsubUpdated) { this._unsubUpdated(); this._unsubUpdated = null; }
  }

  async _init() {
    if (this._inited) return;
    this._inited = true;
    await this._fetchData();
    try {
      // Live refresh for ALL users: HA's websocket API allows only admins to
      // subscribeEvents() on custom events (non-admins get "Unauthorized"),
      // so the card subscribes through the integration's own
      // whiskydb/subscribe_updates command, which requires no admin.
      this._unsubUpdated = await this._hass.connection.subscribeMessage(
        () => this._fetchData(), { type: `${DOMAIN}/subscribe_updates` }
      );
    } catch (e) {
      // Optional subscription: the card stays usable without auto-refresh.
    }
  }

  async _fetchData() {
    try {
      this._data = await this._hass.connection.sendMessagePromise({ type: `${DOMAIN}/get_data` });
    if (this._data) _cardSetLocaleContext(this._data.base_currency, this._data.fx_rates);
    } catch (e) {
      this._data = { cellars: [], whiskies: [], tasting_log: [] };
    }
    this._render();
  }

  // ── Main render: search/filters + record list ──────────────────────────────

  _render() {
    const root = this.shadowRoot;

    // Preserves focus/selection of a toolbar field (e.g. the search box)
    // across the full innerHTML below — otherwise every keypress would make
    // the search field lose focus.
    const active = root.activeElement;
    const activeId = active && active.id;
    const selStart = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
    const selEnd = active && typeof active.selectionEnd === "number" ? active.selectionEnd : null;

    const allWhiskies = (this._data && this._data.whiskies) || [];
    const allCellars = (this._data && this._data.cellars) || [];
    const allTastings = (this._data && this._data.tasting_log) || [];
    const filters = this._filters;
    const view = this._view;
    // On the "🥂 Getrunkene" tab, the status filter makes no sense (the view
    // only shows finished bottles): it is ignored so that records owning a
    // finished bottle are not hidden just because ANOTHER bottle does not
    // match the selected status.
    const whiskies = filterWhiskies(allWhiskies, view === "finished" ? { ...filters, status: "" } : filters);
    const total = whiskies.reduce((n, w) => n + ((w.slots && w.slots.length) || 0), 0);
    const filtered = whiskies.length !== allWhiskies.length;

    // "🥂 Getrunkene" (v2.3.0): only EMPTIED POSSESSIONS — finished bottles of
    // the collection (samples kept as their own cellar included). The tasting
    // diary lives exclusively in the "🥂 Verkostungen" tab — no double display.
    const finished = view === "finished" ? finishedEntries(whiskies) : [];
    // "🥂 Verkostungen": the diary, filtered by search/type/source and sorted
    // (newest first by default, optionally best first).
    const tastings = view === "tastings"
      ? sortTastings(filterTastings(allTastings, { q: filters.q, whisky_type: filters.whisky_type, source: this._tastingSource, wishlist: this._tastingWishlist }), this._tastingSort)
      : [];
    // Wishlist overview (shopping list) above the diary — independent of the filters
    const wlBlock = view === "tastings" ? wishlistOverviewHTML(wishlistOverview(allTastings, allWhiskies)) : "";

    const hint = view === "finished"
      ? `${finished.length} ${tr("Einträge,")}`
      : view === "tastings"
        ? `${tastings.length} ${tr("Verkostungen")}`
        : filtered
          ? `${whiskies.length} ${tr("von")} ${allWhiskies.length} ${tr("Einträgen angezeigt (")}${total} ${tr("Flaschen)")}`
          : `${whiskies.length} ${tr("Einträge,")} ${total} ${tr("Flaschen")}`;

    const body = view === "finished"
      ? (finished.length
          ? `<div class="wc-fin-list">${finished.map((e) => finishedRowHTML(e, allCellars, allTastings)).join("")}</div>`
          : `<div class="wc-empty">${tr("Noch keine geleerten Flaschen oder Samples.")}</div>`)
      : view === "tastings"
        ? (tastings.length
            ? `<div class="wc-fin-list">${tastings.map((t) => tastingRowHTML(t, allWhiskies)).join("")}</div>`
            : `<div class="wc-empty">${tr("Noch keine Verkostungen — lege eine über „🥂 Verkostung“ an.")}</div>`)
        : (allWhiskies.length === 0
            ? `<div class="wc-empty">${tr("Noch kein Whisky vorhanden — klicke auf ➕ Hinzufügen, um deine Sammlung zu starten.")}</div>`
            : whiskies.length
              ? `<div class="wc-grid-tiles">${whiskies.map((w) => tileHTML(w, allTastings)).join("")}</div>`
              : `<div class="wc-empty">${tr("Keine Einträge entsprechen diesen Filtern.")}</div>`);

    const typeOptions = WHISKY_TYPE_VALUES.map((t) =>
      `<option value="${t}" ${filters.whisky_type === t ? "selected" : ""}>${t}</option>`).join("");
    const statusOptions = STATUS_ORDER.map((s) =>
      `<option value="${s}" ${filters.status === s ? "selected" : ""}>${BOTTLE_STATUS_LABELS[s]}</option>`).join("");

    root.innerHTML = `
      <style>${CARD_CSS}</style>
      <div class="wc-card">
        <div class="wc-header">
          <div class="wc-title">${tr("🥃 WhiskyDB — Sammlung")}</div>
          <div class="wc-header-actions">
            <button class="wc-btn" id="wc-stats-btn">${tr("📊 Statistiken")}</button>
            <button class="wc-btn" id="wc-add-tasting">${tr("🥂 Verkostung")}</button>
            <button class="wc-btn wc-btn-primary" id="wc-add">${tr("➕ Hinzufügen")}</button>
          </div>
        </div>
        <div class="wc-tabs">
          <button type="button" class="wc-tab ${view === "collection" ? "wc-tab-active" : ""}" id="wc-tab-collection">${tr("🥃 Sammlung")}</button>
          <button type="button" class="wc-tab ${view === "finished" ? "wc-tab-active" : ""}" id="wc-tab-finished">${tr("🥂 Getrunkene")}</button>
          <button type="button" class="wc-tab ${view === "tastings" ? "wc-tab-active" : ""}" id="wc-tab-tastings">${tr("🥂 Verkostungen")}</button>
        </div>
        <div class="wc-toolbar">
          <input type="search" id="wc-search" class="wc-search" placeholder="${tr("🔎 Name, Destillerie, Region…")}" value="${escapeHtml(filters.q)}" />
          <select id="wc-filter-type"><option value="">${tr("Alle Typen")}</option>${typeOptions}</select>
          ${view === "tastings" ? `
            <select id="wc-filter-source"><option value="">${tr("Alle Arten")}</option>${TASTING_SOURCES.map((s) => `<option value="${s}" ${this._tastingSource === s ? "selected" : ""}>${escapeHtml(TASTING_SOURCE_LABELS[s])}</option>`).join("")}</select>
            <select id="wc-filter-wishlist"><option value="">${tr("Alle Verdicts")}</option>${WISHLIST_VALUES.map((v) => `<option value="${v}" ${this._tastingWishlist === v ? "selected" : ""}>${escapeHtml(WISHLIST_LABELS[v])}</option>`).join("")}</select>
            <select id="wc-sort-tastings">
              <option value="date" ${this._tastingSort === "date" ? "selected" : ""}>${tr("Neueste zuerst")}</option>
              <option value="score" ${this._tastingSort === "score" ? "selected" : ""}>${tr("Beste zuerst")}</option>
            </select>
          ` : ""}
          ${view === "collection" ? `<select id="wc-filter-status"><option value="">${tr("Alle Status")}</option>${statusOptions}</select>` : ""}
          ${view === "collection" ? `<label class="wc-filter-fav"><input type="checkbox" id="wc-filter-fav" ${filters.favorite ? "checked" : ""} /> ${tr("Lieblinge")}</label>` : ""}
        </div>
        <div class="wc-hint">${hint}</div>
        ${wlBlock}
        ${body}
      </div>
    `;

    const addBtn = root.getElementById("wc-add");
    if (addBtn) addBtn.addEventListener("click", () => this._openForm(null));
    const statsBtn = root.getElementById("wc-stats-btn");
    if (statsBtn) statsBtn.addEventListener("click", () => this._openStats());
    const addTastingBtn = root.getElementById("wc-add-tasting");
    if (addTastingBtn) addTastingBtn.addEventListener("click", () => this._openTastingForm(null));
    const tabCollectionEl = root.getElementById("wc-tab-collection");
    if (tabCollectionEl) tabCollectionEl.addEventListener("click", () => { this._view = "collection"; this._render(); });
    const tabFinishedEl = root.getElementById("wc-tab-finished");
    if (tabFinishedEl) tabFinishedEl.addEventListener("click", () => { this._view = "finished"; this._render(); });
    const tabTastingsEl = root.getElementById("wc-tab-tastings");
    if (tabTastingsEl) tabTastingsEl.addEventListener("click", () => { this._view = "tastings"; this._render(); });
    root.querySelectorAll("[data-whisky-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const w = whiskies.find((x) => x.id === el.dataset.whiskyId);
        if (w) this._openDetail(w);
      });
    });
    root.querySelectorAll(".wc-tasting-row").forEach((el) => {
      el.addEventListener("click", () => {
        const t = allTastings.find((x) => x.id === el.dataset.tastingId);
        if (t) this._openTastingDetail(t);
      });
    });
    root.querySelectorAll(".wc-wl-row").forEach((el) => {
      el.addEventListener("click", () => {
        const t = allTastings.find((x) => x.id === el.dataset.tastingId);
        if (t) this._openTastingDetail(t);
      });
    });
    root.querySelectorAll(".wc-tasting-remove").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        if (!confirm(tr("Diese Verkostung löschen?"))) return;
        try {
          await this._hass.callService(DOMAIN, "remove_tasting", { tasting_id: btn.dataset.tastingId });
        } catch (err) {
          alert(`${tr("Fehler:")} ${(err && err.message) || err}`);
        }
      });
    });

    const searchEl = root.getElementById("wc-search");
    if (searchEl) searchEl.addEventListener("input", (e) => { this._filters.q = e.target.value; this._render(); });
    const typeEl = root.getElementById("wc-filter-type");
    if (typeEl) typeEl.addEventListener("change", (e) => { this._filters.whisky_type = e.target.value; this._render(); });
    const statusEl = root.getElementById("wc-filter-status");
    if (statusEl) statusEl.addEventListener("change", (e) => { this._filters.status = e.target.value; this._render(); });
    const favEl = root.getElementById("wc-filter-fav");
    if (favEl) favEl.addEventListener("change", (e) => { this._filters.favorite = e.target.checked; this._render(); });
    const sourceEl = root.getElementById("wc-filter-source");
    if (sourceEl) sourceEl.addEventListener("change", (e) => { this._tastingSource = e.target.value; this._render(); });
    const wishlistEl = root.getElementById("wc-filter-wishlist");
    if (wishlistEl) wishlistEl.addEventListener("change", (e) => { this._tastingWishlist = e.target.value; this._render(); });
    const sortEl = root.getElementById("wc-sort-tastings");
    if (sortEl) sortEl.addEventListener("change", (e) => { this._tastingSort = e.target.value; this._render(); });

    if (activeId) {
      const el = root.getElementById(activeId);
      if (el) {
        el.focus();
        if (selStart !== null && el.setSelectionRange) {
          try { el.setSelectionRange(selStart, selEnd); } catch (e) { /* input type without selection support (e.g. number) */ }
        }
      }
    }
  }

  // ── Statistics ─────────────────────────────────────────────────────────────

  _openStats() {
    const box = this._openModal(this._statsHTML());
    const closeBtn = box.querySelector("#wc-stats-close");
    if (closeBtn) closeBtn.addEventListener("click", () => this._closeModal());
  }

  _statsHTML() {
    const allWhiskies = (this._data && this._data.whiskies) || [];
    const s = computeStats(allWhiskies, { base: CARD_BASE_CURRENCY, fx: CARD_FX_RATES });
    const barsBlock = (title, entries) => {
      const top = topBreakdown(entries, 8);
      if (!top.length) return "";
      return `
        <fieldset class="wc-section">
          <legend>${escapeHtml(title)}</legend>
          ${top.map((e) => `
            <div class="wc-stat-bar-row">
              <span class="wc-stat-bar-label">${escapeHtml(e.label)}</span>
              <span class="wc-stat-bar-track"><span class="wc-stat-bar-fill" style="width:${e.pct}%"></span></span>
              <span class="wc-stat-bar-count">${e.count}</span>
            </div>`).join("")}
        </fieldset>`;
    };
    return `
      <h2 class="wc-modal-title">${tr("📊 Sammlungs-Statistiken")}</h2>
      <div class="wc-stat-grid">
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.total}</div><div class="wc-stat-label">${tr("Flaschen")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.references}</div><div class="wc-stat-label">${tr("Einträge")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.sealed}</div><div class="wc-stat-label">${tr("Versiegelt")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.opened}</div><div class="wc-stat-label">${tr("Geöffnet")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.finished}</div><div class="wc-stat-label">${tr("Leer")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.distilleries}</div><div class="wc-stat-label">${tr("Destillerien")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${fmtMoney(s.collectionValue, CARD_BASE_CURRENCY)}</div><div class="wc-stat-label">${tr("Wert (aktueller Bestand)")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.averageAge || "—"}</div><div class="wc-stat-label">${tr("Durchschnittsalter (Jahre)")}</div></div>
      </div>
      <fieldset class="wc-section">
        <legend>💰 ${tr("Wert-Metaebene")}</legend>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Kaufwert (Bestand)")}</span>
          <span class="wc-detail-value">${fmtMoney(s.purchaseValue, CARD_BASE_CURRENCY)}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Marktwert (Bestand)")}</span>
          <span class="wc-detail-value">${fmtMoney(s.marketValue, CARD_BASE_CURRENCY)} · ${tr("davon mit Marktwert")}: ${s.marketCount} / ${s.marketTotal}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Differenz (Markt − Kauf)")}</span>
          <span class="wc-detail-value">${s.delta >= 0 ? "+" : ""}${fmtMoney(s.delta, CARD_BASE_CURRENCY)}${s.deltaPct !== null ? ` (${s.deltaPct >= 0 ? "+" : ""}${fmtNum(s.deltaPct, 1)} %)` : ""}</span></div>
      </fieldset>
      <fieldset class="wc-section">
        <legend>💰 ${tr("Kaufwert")}</legend>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Voll")}</span>
          <span class="wc-detail-value">${escapeHtml(fmtMoney(s.purchase.byStatus.sealed, CARD_BASE_CURRENCY))}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Angebrochen")}</span>
          <span class="wc-detail-value">${escapeHtml(fmtMoney(s.purchase.byStatus.opened, CARD_BASE_CURRENCY))}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Leer")}</span>
          <span class="wc-detail-value">${escapeHtml(fmtMoney(s.purchase.byStatus.finished, CARD_BASE_CURRENCY))}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Bestand")}</span>
          <span class="wc-detail-value">${escapeHtml(fmtMoney(s.purchase.stock, CARD_BASE_CURRENCY))}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Gesamt")}</span>
          <span class="wc-detail-value">${escapeHtml(fmtMoney(s.purchase.total, CARD_BASE_CURRENCY))}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("mit Kaufpreis")}</span>
          <span class="wc-detail-value">${escapeHtml(String(s.purchase.coverage.withPrice))} / ${escapeHtml(String(s.purchase.coverage.total))}</span></div>
      </fieldset>
      ${barsBlock(tr("Nach Land"), s.byCountry)}
      ${barsBlock(tr("Nach Region"), s.byRegion)}
      ${barsBlock(tr("Nach Destillerie"), s.byDistillery)}
      ${barsBlock(tr("Nach Typ"), s.byType)}
      ${barsBlock(tr("Torfigkeit"), s.byPeat)}
      <div class="wc-actions"><button type="button" class="wc-btn" id="wc-stats-close">${tr("Schließen")}</button></div>
    `;
  }

  // ── Modal (outside the shadow root, like Millésime — a form must stay
  //    usable even when the card is small / in a sidebar) ───────────────────

  _openModal(html) {
    this._closeModal();
    const overlay = document.createElement("div");
    overlay.className = "wc-overlay";
    overlay.setAttribute("lang", CARD_LANG || "de"); // hyphens: auto follows card language
    overlay.innerHTML = `<style>${MODAL_CSS}</style><div class="wc-modal-box" role="dialog" aria-modal="true">${html}</div>`;
    const box = overlay.querySelector(".wc-modal-box");

    // v2.8.5/2.8.6: every modal gets the same close affordances — X button, ESC,
    // swipe-LEFT (horizontal; vertical gestures stay native scroll), backdrop click.
    // Forms with unsaved changes ask first.
    const isForm = /<form[\s>]/.test(html);
    const state = { dirty: false, startX: null, lastX: 0, startY: 0, startT: 0 };

    const xBtn = document.createElement("button");
    xBtn.type = "button";
    xBtn.className = "wc-modal-x";
    xBtn.setAttribute("aria-label", tr("Schließen"));
    xBtn.title = tr("Schließen");
    xBtn.textContent = "\u2715";
    xBtn.addEventListener("click", () => this._requestClose(overlay));
    box.prepend(xBtn);

    const onKey = (e) => {
      if (e && e.key === "Escape") { e.stopPropagation(); this._requestClose(overlay); }
    };
    document.addEventListener("keydown", onKey);

    const onDirty = () => { state.dirty = true; };
    box.addEventListener("change", onDirty);
    box.addEventListener("input", onDirty);

    // v2.8.6 swipe-to-dismiss: horizontal drag LEFT, box follows the finger (X only).
    // Vertical-dominant gestures are ignored completely → native scrolling stays intact.
    const onTouchStart = (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      state.startX = t.clientX; state.lastX = t.clientX; state.startY = t.clientY; state.startT = Date.now();
    };
    const onTouchMove = (e) => {
      if (state.startX === null) return;
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = state.startX - t.clientX; // left = positive
      const dy = Math.abs(t.clientY - state.startY);
      // horizontal intent only: leftwards, dominant over vertical, past ~10 px intent threshold
      if (dx > 0 && dx > dy && dx > 10) {
        box.style.transition = "none";
        box.style.transform = `translate3d(${-dx}px, 0, 0)`;
        state.lastX = t.clientX;
      }
    };
    const onTouchEnd = () => {
      if (state.startX === null) return;
      const dx = state.startX - state.lastX;
      const dt = Date.now() - state.startT;
      if (swipeDismissDecision(dx, dt)) {
        box.style.transition = "transform .18s ease-out";
        box.style.transform = "translate3d(-120%, 0, 0)"; // slide out to the left
        setTimeout(() => this._requestClose(overlay), 180);
      } else {
        box.style.transition = "transform .18s ease-out";
        box.style.transform = "translate3d(0, 0, 0)"; // snap back
      }
      state.startX = null;
    };
    overlay.addEventListener("touchstart", onTouchStart, { passive: true });
    overlay.addEventListener("touchmove", onTouchMove, { passive: true });
    overlay.addEventListener("touchend", onTouchEnd);

    overlay.addEventListener("click", (e) => { if (e.target === overlay) this._requestClose(overlay); });

    overlay._wcCleanup = () => {
      document.removeEventListener("keydown", onKey);
      box.removeEventListener("change", onDirty);
      box.removeEventListener("input", onDirty);
      overlay.removeEventListener("touchstart", onTouchStart);
      overlay.removeEventListener("touchmove", onTouchMove);
      overlay.removeEventListener("touchend", onTouchEnd);
    };
    overlay._wcDirty = () => isForm && state.dirty;

    document.body.appendChild(overlay);
    this._overlay = overlay;
    return box;
  }

  // v2.8.5: close funnel — forms with unsaved changes get a confirm bar first.
  _requestClose(overlay) {
    overlay = overlay || this._overlay;
    if (!overlay) return;
    if (overlay._wcDirty && overlay._wcDirty()) {
      const box = overlay.querySelector(".wc-modal-box");
      if (box && !box.querySelector(".wc-modal-confirm")) {
        const bar = document.createElement("div");
        bar.className = "wc-modal-confirm";
        bar.innerHTML = `<span>${escapeHtml(tr("Änderungen verwerfen?"))}</span>`;
        const bDiscard = document.createElement("button");
        bDiscard.type = "button";
        bDiscard.className = "wc-btn wc-btn-danger";
        bDiscard.textContent = tr("Verwerfen");
        bDiscard.addEventListener("click", () => this._closeModal());
        const bCancel = document.createElement("button");
        bCancel.type = "button";
        bCancel.className = "wc-btn";
        bCancel.textContent = tr("Abbrechen");
        bCancel.addEventListener("click", () => { bar.remove(); });
        bar.appendChild(bDiscard);
        bar.appendChild(bCancel);
        box.appendChild(bar);
      }
      return;
    }
    this._closeModal();
  }

  _closeModal() {
    if (this._overlay) {
      // v2.8.5: remove all listeners (no leaks), then hand focus back to the card
      if (this._overlay._wcCleanup) this._overlay._wcCleanup();
      this._overlay.remove();
      this._overlay = null;
      if (typeof this.focus === "function") this.focus();
    }
  }

  // ── Detail view ────────────────────────────────────────────────────────────

  _openDetail(w) {
    const box = this._openModal(this._detailHTML(w, (this._data && this._data.tasting_log) || []));
    this._bindDetail(box, w);
  }

  _detailHTML(w, tastings) {
    const meta = w.whisky_meta || {};
    const sections = detailRows(w);
    // Bottle-level tasting aggregate (v2.3.0): mean of the score_total of all
    // tastings linked to this record — free tastings never flow in here.
    const agg = whiskyTastingAggregate(w.id, tastings);
    const aggHTML = agg ? `
      <fieldset class="wc-section">
        <legend>🥂 ${escapeHtml(tr("Verkostungen"))} (${agg.count})</legend>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Ø gesamt")}</span>
          <span class="wc-detail-value">${tr("Ø")} ${fmtNum(agg.exact)} → ${fmtNum(agg.total)} / 5</span></div>
        ${SCORE_DIMS.filter((d) => agg.dims[d.key] !== undefined).map((d) => `
          <div class="wc-detail-row"><span class="wc-detail-label">${d.label}</span>
            <span class="wc-detail-value">${tr("Ø")} ${fmtNum(agg.dims[d.key])} / 5</span></div>`).join("")}
      </fieldset>` : "";
    // €/dram per bottle with transparent basis (purchase price if present, else market value)
    const dram = dramPrice(w);
    const dramHTML = dram.eurPerDram !== null ? `
      <fieldset class="wc-section">
        <legend>💰 ${tr("Wert pro Dram")}</legend>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("€/Dram")}</span>
          <span class="wc-detail-value">${fmtMoney(dram.eurPerDram, (w && w.currency) || CARD_BASE_CURRENCY)} · ${dram.basis === "price" ? tr("Basis: Kaufpreis") : tr("Basis: Marktwert")}</span></div>
      </fieldset>` : "";
    // Label image big in the detail view (v2.5.0): label_image_url preferred,
    // image_url as fallback, clean placeholder when neither is set.
    const detailImg = safeUrl(w.label_image_url) || safeUrl(w.image_url) || "";
    const img = detailImg
      ? `<figure class="wc-detail-figure"><img class="wc-detail-img" src="${escapeHtml(detailImg)}" alt="${escapeHtml(tr("Etikett"))}" />${w.label_image_url ? `<figcaption class="wc-detail-figcaption">${tr("Etikett")}</figcaption>` : ""}</figure>`
      : `<div class="wc-detail-img wc-detail-img-placeholder" role="img" aria-label="${escapeHtml(tr("Kein Bild hinterlegt"))}">🥃<span>${tr("Kein Bild hinterlegt")}</span></div>`;
    const slotsHTML = (w.slots || []).map((s, idx) => {
      const place = s.rack_id
        ? `${tr("Regal")} ${escapeHtml(s.rack_id)} · ${tr("Platz")} ${Number(s.slot) + 1}`
        : tr("Nicht einsortiert");
      const status = s.bottle_status || "sealed";
      const extra = [];
      if (status === "opened" && s.opened_date) extra.push(`${tr("geöffnet am")} ${escapeHtml(fmtDate(s.opened_date))}`);
      if (status === "opened") extra.push(`${s.remaining_percent != null ? s.remaining_percent : 100}${tr("% verbleibend")}`);
      if (status === "finished" && s.finished_date) extra.push(`${tr("leer seit")} ${escapeHtml(fmtDate(s.finished_date))}`);
      if (s.comment) extra.push(escapeHtml(s.comment));
      const actions = [];
      if (status === "sealed") actions.push(`<button type="button" class="wc-btn wc-slot-open" data-idx="${idx}">${tr("Öffnen")}</button>`);
      if (status === "opened") actions.push(`<button type="button" class="wc-btn wc-slot-finish" data-idx="${idx}">${tr("Als leer markieren")}</button>`);
      actions.push(`<button type="button" class="wc-btn wc-slot-remove" data-idx="${idx}">${tr("Entfernen")}</button>`);
      // Manual fill-level tracking (svc_update_remaining) — only for an
      // opened bottle; triggers whisky_bottle_low on the backend when the
      // low threshold is crossed.
      const remainingRow = status === "opened" ? `
        <div class="wc-slot-remaining-row">
          <label class="wc-slot-remaining-label">${tr("Füllstand")}
            <input type="number" min="0" max="100" step="5" class="wc-slot-remaining-input"
              data-idx="${idx}" value="${s.remaining_percent != null ? s.remaining_percent : 100}" />%
          </label>
          <button type="button" class="wc-btn wc-slot-remaining-save" data-idx="${idx}">${tr("Aktualisieren")}</button>
        </div>` : "";
      return `
        <div class="wc-slot">
          <div class="wc-slot-row">
            <span class="wc-slot-dot">${STATUS_DOT[status] || "●"}</span>
            <span class="wc-slot-place">${place}</span>
            <span class="wc-slot-status">${escapeHtml(BOTTLE_STATUS_LABELS[status] || status)}${extra.length ? " · " + extra.join(" · ") : ""}</span>
            <span class="wc-slot-actions">${actions.join("")}</span>
          </div>
          ${remainingRow}
        </div>`;
    }).join("") || `<div class="wc-slot wc-slot-empty">${tr("Kein Exemplar.")}</div>`;

    const tastingFields = [
      [tr("Allgemeine Notizen"), meta.tasting_notes], [tr("Nase"), meta.nose_notes],
      [tr("Gaumen"), meta.palate_notes], [tr("Abgang"), meta.finish_notes],
    ].filter(([, v]) => v);
    const tastingHTML = tastingFields.length
      ? `<fieldset class="wc-section"><legend>${tr("👃 Verkostung")}</legend>
          ${tastingFields.map(([l, v]) => `<div class="wc-detail-row"><span class="wc-detail-label">${l}</span><span class="wc-detail-value">${escapeHtml(v)}</span></div>`).join("")}
        </fieldset>`
      : "";

    const sectionsHTML = sections.map((s) => `
      <fieldset class="wc-section">
        <legend>${s.title}</legend>
        ${s.rows.map((r) => `<div class="wc-detail-row"><span class="wc-detail-label">${escapeHtml(r.label)}</span><span class="wc-detail-value">${escapeHtml(r.value)}</span></div>`).join("")}
      </fieldset>
    `).join("");

    return `
      <div class="wc-detail-header">
        <h2 class="wc-modal-title">${w.favorite ? "★ " : ""}${escapeHtml(w.name)}</h2>
        <div class="wc-detail-actions">
          <button type="button" class="wc-btn" id="wc-detail-research" title="${tr("Nur leere Felder werden gefüllt; Kaufpreis bleibt unangetastet.")}">${tr("🔍 Marktwert & Etikett recherchieren")}</button>
          ${w.label_image_url ? `<button type="button" class="wc-btn" id="wc-detail-discard-label">${tr("🚫 Etikett verwerfen")}</button>` : ""}
          <button type="button" class="wc-btn" id="wc-detail-edit">${tr("✏️ Bearbeiten")}</button>
          <button type="button" class="wc-btn" id="wc-detail-delete">${tr("🗑️ Löschen")}</button>
        </div>
      </div>
      ${img}
      <div class="wc-slot-summary">${escapeHtml(statusSummary(w.slots))}</div>
      <div class="wc-slots">${slotsHTML}</div>
      <button type="button" class="wc-btn" id="wc-detail-add-slot">${tr("➕ Exemplar hinzufügen")}</button>
      ${sectionsHTML}
      ${dramHTML}
      ${tastingHTML}
      ${aggHTML}
    `;
  }

  _bindDetail(box, w) {
    const refresh = async () => {
      await this._fetchData();
      const updated = (this._data.whiskies || []).find((x) => x.id === w.id);
      if (!updated) { this._closeModal(); return; }
      box.innerHTML = this._detailHTML(updated, (this._data && this._data.tasting_log) || []);
      this._bindDetail(box, updated);
    };
    box.querySelector("#wc-detail-edit").addEventListener("click", () => {
      this._closeModal();
      this._openForm(w);
    });
    // v2.7.0: AI research for this record — fills ONLY empty fields (never the
    // purchase price, never maintained market values, never discarded labels)
    const researchBtn = box.querySelector("#wc-detail-research");
    if (researchBtn) researchBtn.addEventListener("click", async () => {
      researchBtn.disabled = true;
      const origLabel = researchBtn.textContent;
      researchBtn.textContent = tr("Recherche läuft…");
      try {
        const resp = await this._hass.connection.sendMessagePromise({ type: `${DOMAIN}/research_whisky`, whisky_id: w.id });
        const result = resp && resp.result;
        if (!result) {
          this._toast(box, `${tr("Recherche fehlgeschlagen:")} ${(resp && resp.error) || "?"}`);
          return;
        }
        const { payload, filled } = buildResearchFillPayload(w, result);
        if (!filled) { this._toast(box, tr("Bereits gepflegt — nichts zu ergänzen.")); return; }
        await this._hass.callService(DOMAIN, "update_whisky", { whisky_id: w.id, ...payload });
        await refresh();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      } finally {
        researchBtn.disabled = false;
        researchBtn.textContent = origLabel;
      }
    });
    const discardBtn = box.querySelector("#wc-detail-discard-label");
    if (discardBtn) discardBtn.addEventListener("click", async () => {
      if (!confirm(tr("Etikett verwerfen?"))) return;
      try {
        await this._hass.callService(DOMAIN, "update_whisky", { whisky_id: w.id, label_image_url: "", label_image_discarded: true });
        await refresh();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      }
    });
    box.querySelector("#wc-detail-delete").addEventListener("click", async () => {
      if (!confirm(`${w.name} ${tr("endgültig löschen — inklusive aller Exemplare?")}`)) return;
      try {
        await this._hass.callService(DOMAIN, "remove_whisky", { whisky_id: w.id });
        this._closeModal();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      }
    });
    box.querySelector("#wc-detail-add-slot").addEventListener("click", async () => {
      try {
        await this._hass.callService(DOMAIN, "add_slot", { whisky_id: w.id });
        await refresh();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      }
    });
    box.querySelectorAll(".wc-slot-open").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await this._hass.callService(DOMAIN, "open_bottle", { whisky_id: w.id, slot_idx: Number(btn.dataset.idx) });
          await refresh();
        } catch (err) {
          this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
        }
      });
    });
    box.querySelectorAll(".wc-slot-finish").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await this._hass.callService(DOMAIN, "finish_bottle", { whisky_id: w.id, slot_idx: Number(btn.dataset.idx) });
          await refresh();
        } catch (err) {
          this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
        }
      });
    });
    box.querySelectorAll(".wc-slot-remaining-save").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.idx);
        const input = box.querySelector(`.wc-slot-remaining-input[data-idx="${idx}"]`);
        const pct = input ? Number(input.value) : NaN;
        if (!Number.isFinite(pct)) { this._toast(box, tr("Ungültiger Füllstand (0 bis 100).")); return; }
        try {
          await this._hass.callService(DOMAIN, "update_remaining", { whisky_id: w.id, slot_idx: idx, remaining_percent: pct });
          await refresh();
        } catch (err) {
          this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
        }
      });
    });
    box.querySelectorAll(".wc-slot-remove").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm(tr("Dieses Exemplar entfernen?"))) return;
        try {
          await this._hass.callService(DOMAIN, "remove_slot", { whisky_id: w.id, slot_idx: Number(btn.dataset.idx) });
          await refresh();
        } catch (err) {
          this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
        }
      });
    });
  }

  // ── Add / edit form ─────────────────────────────────────────────────────────

  _openForm(existing) {
    const box = this._openModal(this._formHTML(existing));
    this._bindForm(box, existing);
  }

  _formHTML(existing) {
    const meta = (existing && existing.whisky_meta) || {};
    const val = (key) => {
      if (existing) {
        if (key in existing) return existing[key];
        if (key in meta) return meta[key];
      }
      return "";
    };
    const sections = existing ? FORM_SECTIONS : [...FORM_SECTIONS];
    const extra = existing ? [] : [CREATE_ONLY_SECTION];
    const renderField = (f) => {
      const current = val(f.key);
      const id = `wc-f-${f.key}`;
      if (f.type === "select") {
        const labels = f.optionLabels || {};
        const opts = f.options.map((o) =>
          `<option value="${escapeHtml(o)}" ${String(current) === o ? "selected" : ""}>${escapeHtml(labels[o] || o)}</option>`
        ).join("");
        return `<label class="wc-field"><span>${f.label}</span>
          <select id="${id}" data-key="${f.key}"><option value="">—</option>${opts}</select></label>`;
      }
      if (f.type === "tri") {
        const cur = triStateFromValue(current);
        return `<label class="wc-field"><span>${f.label}</span>
          <select id="${id}" data-key="${f.key}">
            <option value="" ${cur === "" ? "selected" : ""}>${tr("Nicht angegeben")}</option>
            <option value="true" ${cur === "true" ? "selected" : ""}>${tr("Ja")}</option>
            <option value="false" ${cur === "false" ? "selected" : ""}>${tr("Nein")}</option>
          </select></label>`;
      }
      if (f.type === "textarea") {
        return `<label class="wc-field wc-field-wide"><span>${f.label}</span>
          <textarea id="${id}" data-key="${f.key}" rows="2">${escapeHtml(String(current == null ? "" : current))}</textarea></label>`;
      }
      if (f.type === "checkbox") {
        return `<label class="wc-field wc-field-checkbox">
          <input type="checkbox" id="${id}" data-key="${f.key}" ${current ? "checked" : ""} />
          <span>${f.label}</span></label>`;
      }
      const listAttr = f.list ? `list="${f.list}"` : "";
      return `<label class="wc-field"><span>${f.label}</span>
        <input type="${f.type}" id="${id}" data-key="${f.key}" ${listAttr}
          step="${f.step || ""}" min="${f.min || ""}" max="${f.max || ""}"
          placeholder="${escapeHtml(f.placeholder || "")}" value="${escapeHtml(current === 0 ? 0 : (current || ""))}" /></label>`;
    };
    const sectionsHTML = [...sections, ...extra].map((s) => `
      <fieldset class="wc-section">
        <legend>${s.title}</legend>
        ${s.note ? `<p class="wc-photo-hint">${s.note}</p>` : ""}
        <div class="wc-grid">${s.fields.map(renderField).join("")}</div>
      </fieldset>
    `).join("");

    return `
      <h2 class="wc-modal-title">${existing ? tr("Whisky bearbeiten") : tr("Whisky hinzufügen")}</h2>
      <div class="wc-photo-row">
        <button type="button" class="wc-btn" id="wc-photo-cam">${tr("📷 Foto aufnehmen")}</button>
        <button type="button" class="wc-btn" id="wc-photo-lib">${tr("🖼️ Galerie")}</button>
        <span class="wc-photo-hint">${tr("Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.")}</span>
        <!-- Deux inputs statiques distincts : l'attribut capture doit être présent dès la
             création (comme dans millesime-card.js) pour que l'appareil photo direct
             fonctionne de façon fiable sur Android — un seul input avec capture="environment"
             se rabat silencieusement sur la galerie sur certaines WebView. -->
        <input type="file" id="wc-photo-input" accept="image/*" hidden />
        <input type="file" id="wc-photo-input-cam" accept="image/*" capture="environment" hidden />
      </div>
      <div id="wc-recognition-panel"></div>
      <datalist id="whisky-cask-types">${CASK_TYPE_SUGGESTIONS.map((c) => `<option value="${c}">`).join("")}</datalist>
      <form id="wc-form">
        ${sectionsHTML}
        <div class="wc-actions">
          <button type="button" class="wc-btn" id="wc-cancel">${tr("Abbrechen")}</button>
          <button type="submit" class="wc-btn wc-btn-primary">${existing ? tr("Speichern") : tr("Zur Sammlung hinzufügen")}</button>
        </div>
      </form>
    `;
  }

  _bindForm(box, existing) {
    box.querySelector("#wc-cancel").addEventListener("click", () => this._closeModal());

    const fileInput = box.querySelector("#wc-photo-input");
    const fileInputCam = box.querySelector("#wc-photo-input-cam");
    box.querySelector("#wc-photo-cam").addEventListener("click", async () => {
      // Direct camera attempted first via getUserMedia (reliable on
      // Android, unlike the capture attribute alone); falls back to the
      // static input with capture if getUserMedia is unavailable/refused.
      const shot = await this._captureViaCamera(box);
      if (shot instanceof File) { this._onScanFile(box, shot); return; }
      if (shot === "cancel") return;
      fileInputCam.click();
    });
    box.querySelector("#wc-photo-lib").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => this._onScanFile(box, e.target));
    fileInputCam.addEventListener("change", (e) => this._onScanFile(box, e.target));

    box.querySelector("#wc-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const raw = {};
      box.querySelectorAll("[data-key]").forEach((el) => {
        raw[el.dataset.key] = el.type === "checkbox" ? el.checked : el.value;
      });
      if (!raw.name || !String(raw.name).trim()) {
        this._toast(box, tr("Der Name des Whiskys ist erforderlich."));
        return;
      }
      const payload = buildWhiskyPayload(raw);
      try {
        if (existing) {
          await this._hass.callService(DOMAIN, "update_whisky", { whisky_id: existing.id, ...payload });
        } else {
          await this._hass.callService(DOMAIN, "add_whisky", payload);
        }
        this._closeModal();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      }
    });
  }

  // ── Off-collection tasting (tab "🥂 Getrunkene") ──────────────────────────────
  // Form deliberately lighter than _formHTML: a whisky that was merely
  // tasted (bar, at a friend's, tasting) has neither bottle nor slot —
  // svc_add_tasting feeds tasting_log, never whiskies[].

  _openTastingForm(existing) {
    const box = this._openModal(this._tastingFormHTML(existing));
    this._bindTastingForm(box, existing);
  }

  _tastingFormHTML(existing) {
    const t = existing || {};
    const today = new Date().toISOString().slice(0, 10);
    const typeOptions = WHISKY_TYPE_VALUES.map((x) => `<option value="${x}" ${t.whisky_type === x ? "selected" : ""}>${x}</option>`).join("");
    const whiskies = (this._data && this._data.whiskies) || [];
    const linkOptions = whiskies.map((w) => `<option value="${escapeHtml(w.id)}" ${t.linked_whisky_id === w.id ? "selected" : ""}>${escapeHtml(w.name)}</option>`).join("");
    const sourceOptions = TASTING_SOURCES.map((s) => `<option value="${s}" ${t.source === s ? "selected" : ""}>${escapeHtml(TASTING_SOURCE_LABELS[s])}</option>`).join("");
    const scoreInputs = SCORE_DIMS.map((d) => `
            <label class="wc-field"><span>${d.label}</span>
              <input type="number" id="wc-t-${d.key}" step="0.25" min="0" max="5" value="${escapeHtml(t[d.key] !== null && t[d.key] !== undefined ? t[d.key] : "")}" /></label>`).join("");
    const val = (k) => (t[k] !== undefined && t[k] !== null ? String(t[k]) : "");
    const sel = (id, v) => v; // selects are pre-selected via the option markup above
    return `
      <h2 class="wc-modal-title">${existing ? tr("🥂 Verkostung bearbeiten") : tr("🥂 Verkostung hinzufügen")}</h2>
      <p class="wc-photo-hint">${tr("Verkostung als eigenes Ereignis — verknüpft mit einer Sammlungsflasche oder freistehend (Sample, Bar, Fremdflasche).")}</p>
      <form id="wc-tasting-form">
        <fieldset class="wc-section">
          <legend>${tr("Verkostung")}</legend>
          <div class="wc-grid">
            <label class="wc-field"><span>${tr("Art")}</span>
              <select id="wc-t-source"><option value="">—</option>${sourceOptions}</select></label>
            <label class="wc-field"><span>${tr("Verknüpfung zur Sammlung")}</span>
              <select id="wc-t-linked"><option value="">${tr("Keine Verknüpfung")}</option>${linkOptions}</select></label>
            <label class="wc-field"><span>${tr("Name *")}</span>
              <input type="text" id="wc-t-name" required placeholder="${tr("z. B. Talisker 18 Years Old")}" value="${escapeHtml(val("name"))}" /></label>
            <label class="wc-field"><span>${tr("Destillerie")}</span>
              <input type="text" id="wc-t-distillery" value="${escapeHtml(val("distillery"))}" /></label>
            <label class="wc-field"><span>${tr("Typ")}</span>
              <select id="wc-t-type"><option value="">—</option>${typeOptions}</select></label>
            <label class="wc-field"><span>${tr("Region")}</span>
              <input type="text" id="wc-t-region" value="${escapeHtml(val("region"))}" /></label>
            <label class="wc-field"><span>${tr("Land")}</span>
              <input type="text" id="wc-t-country" value="${escapeHtml(val("country"))}" /></label>
            <label class="wc-field"><span>${tr("Ort der Verkostung")}</span>
              <input type="text" id="wc-t-place" placeholder="${tr("z. B. Bar Le Malt")}" value="${escapeHtml(val("place"))}" /></label>
            <label class="wc-field"><span>${tr("Datum")}</span>
              <input type="date" id="wc-t-date" value="${escapeHtml(val("tasted_date") || today)}" /></label>
            <label class="wc-field"><span>${tr("Anlass")}</span>
              <input type="text" id="wc-t-occasion" value="${escapeHtml(val("occasion"))}" /></label>
            <label class="wc-field"><span>${tr("Gesellschaft")}</span>
              <input type="text" id="wc-t-company" value="${escapeHtml(val("company"))}" /></label>
            <label class="wc-field"><span>${tr("Glas")}</span>
              <input type="text" id="wc-t-glass" value="${escapeHtml(val("glass"))}" /></label>
            <label class="wc-field wc-field-checkbox">
              <input type="checkbox" id="wc-t-water" ${t.water ? "checked" : ""} />
              <span>${tr("Wasser dazu")}</span></label>
            <label class="wc-field"><span>${tr("Wie lange offen (Min.)")}</span>
              <input type="number" id="wc-t-opened" min="0" step="1" value="${escapeHtml(String(val("opened_minutes") == null ? "" : val("opened_minutes")))}" /></label>
            <label class="wc-field"><span>${tr("Wiederkauf")}</span>
              <select id="wc-t-wishlist"><option value="">—</option>${WISHLIST_VALUES.map((v) => `<option value="${v}" ${t.wishlist === v ? "selected" : ""}>${escapeHtml(WISHLIST_LABELS[v])}</option>`).join("")}</select></label>
            <label class="wc-field"><span>${tr("Preislimit (€)")}</span>
              <input type="number" id="wc-t-wishlist-price" step="0.01" min="0" value="${escapeHtml(String(val("wishlist_price") == null ? "" : val("wishlist_price")))}" /></label>
          </div>
        </fieldset>
        <fieldset class="wc-section">
          <legend>${tr("Einzelscores (0–5, 0,25er-Schritte)")}</legend>
          <div class="wc-grid">${scoreInputs}</div>
        </fieldset>
        <fieldset class="wc-section">
          <legend>${tr("👃 Eigene Notizen")}</legend>
          <div class="wc-grid">
            <label class="wc-field wc-field-wide"><span>${tr("Nase")}</span>
              <textarea id="wc-t-nose" rows="2">${escapeHtml(val("nose_notes"))}</textarea></label>
            <label class="wc-field wc-field-wide"><span>${tr("Gaumen")}</span>
              <textarea id="wc-t-palate" rows="2">${escapeHtml(val("palate_notes"))}</textarea></label>
            <label class="wc-field wc-field-wide"><span>${tr("Abgang")}</span>
              <textarea id="wc-t-finish" rows="2">${escapeHtml(val("finish_notes"))}</textarea></label>
            <label class="wc-field wc-field-wide"><span>${tr("Kommentar")}</span>
              <textarea id="wc-t-comment" rows="2">${escapeHtml(val("comment"))}</textarea></label>
          </div>
        </fieldset>
        <fieldset class="wc-section">
          <legend>${tr("Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)")}</legend>
          <div class="wc-grid">
            <label class="wc-field"><span>${tr("Offizielle Bewertung (/5)")}</span>
              <input type="number" id="wc-t-official-rating" step="0.25" min="0" max="5" value="${escapeHtml(String(val("official_rating") == null ? "" : val("official_rating")))}" /></label>
            <label class="wc-field wc-field-wide"><span>${tr("Offizielle/externe Noten")}</span>
              <textarea id="wc-t-official-notes" rows="3">${escapeHtml(val("official_notes"))}</textarea></label>
          </div>
        </fieldset>
        <div class="wc-actions">
          <button type="button" class="wc-btn" id="wc-t-cancel">${tr("Abbrechen")}</button>
          <button type="submit" class="wc-btn wc-btn-primary">${existing ? tr("Speichern") : tr("Hinzufügen")}</button>
        </div>
      </form>
    `;
  }

  _bindTastingForm(box, existing) {
    box.querySelector("#wc-t-cancel").addEventListener("click", () => this._closeModal());
    box.querySelector("#wc-tasting-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = box.querySelector("#wc-t-name").value.trim();
      if (!name) { this._toast(box, tr("Der Name des Whiskys ist erforderlich.")); return; }
      const payload = { name };
      const textMap = {
        source: "#wc-t-source", linked_whisky_id: "#wc-t-linked",
        distillery: "#wc-t-distillery", whisky_type: "#wc-t-type",
        region: "#wc-t-region", country: "#wc-t-country", place: "#wc-t-place",
        tasted_date: "#wc-t-date", occasion: "#wc-t-occasion", company: "#wc-t-company",
        glass: "#wc-t-glass", nose_notes: "#wc-t-nose", palate_notes: "#wc-t-palate",
        finish_notes: "#wc-t-finish", comment: "#wc-t-comment", official_notes: "#wc-t-official-notes",
        wishlist: "#wc-t-wishlist",
      };
      for (const [k, sel] of Object.entries(textMap)) {
        const el = box.querySelector(sel);
        const v = el ? el.value.trim() : "";
        // On UPDATE every key is sent (empty string clears the stored value on
        // the backend); on ADD only filled fields are sent.
        if (existing || v !== "") payload[k] = v;
      }
      for (const d of SCORE_DIMS) {
        const raw = box.querySelector(`#wc-t-${d.key}`).value;
        if (raw !== "") payload[d.key] = Number(raw);
        else if (existing) payload[d.key] = null; // clear sub-score on update
      }
      const offRating = box.querySelector("#wc-t-official-rating").value;
      if (offRating !== "") payload.official_rating = Number(offRating);
      else if (existing) payload.official_rating = null;
      const opened = box.querySelector("#wc-t-opened").value;
      if (opened !== "") payload.opened_minutes = Number(opened);
      else if (existing) payload.opened_minutes = null;
      const wprice = box.querySelector("#wc-t-wishlist-price").value;
      if (wprice !== "") payload.wishlist_price = Number(wprice);
      else if (existing) payload.wishlist_price = null;
      payload.water = !!box.querySelector("#wc-t-water").checked;
      try {
        if (existing) {
          await this._hass.callService(DOMAIN, "update_tasting", { tasting_id: existing.id, ...payload });
        } else {
          await this._hass.callService(DOMAIN, "add_tasting", payload);
        }
        this._closeModal();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      }
    });
  }

  // ── Tasting detail (tab "🥂 Verkostungen") ────────────────────────────────

  _openTastingDetail(t) {
    const box = this._openModal(this._tastingDetailHTML(t));
    this._bindTastingDetail(box, t);
  }

  _tastingDetailHTML(t) {
    const whiskies = (this._data && this._data.whiskies) || [];
    const linked = t.linked_whisky_id ? whiskies.find((w) => w.id === t.linked_whisky_id) : null;
    const srcLabel = TASTING_SOURCE_LABELS[t.source] || TASTING_SOURCE_LABELS.other;
    const score = tastingScoreBadge(t);
    const row = (l, v) => (v === "" || v === null || v === undefined ? "" :
      `<div class="wc-detail-row"><span class="wc-detail-label">${escapeHtml(l)}</span><span class="wc-detail-value">${escapeHtml(String(v))}</span></div>`);
    const dimRows = SCORE_DIMS
      .filter((d) => t[d.key] !== null && t[d.key] !== undefined && t[d.key] !== "")
      .map((d) => row(d.label, `${fmtNum(t[d.key])} / 5`))
      .join("");
    const officialBlock = t.notes_revealed
      ? `<fieldset class="wc-section"><legend>${tr("Offizielle/externe Noten")}</legend>
          ${row(tr("Offizielle Bewertung (/5)"), t.official_rating != null && t.official_rating !== "" ? `${fmtNum(t.official_rating)} / 5` : "")}
          ${row(tr("Noten"), t.official_notes)}
        </fieldset>`
      : `<fieldset class="wc-section"><legend>${tr("Offizielle/externe Noten")}</legend>
          <p class="wc-photo-hint">${tr("Offizielle/externe Noten (blind — erst per Aufdecken sichtbar)")}</p>
          <button type="button" class="wc-btn" id="wc-t-reveal">${tr("🔓 Offizielle Noten aufdecken")}</button>
        </fieldset>`;
    return `
      <div class="wc-detail-header">
        <h2 class="wc-modal-title">🥂 ${escapeHtml(t.name || "")}</h2>
        <div class="wc-detail-actions">
          <button type="button" class="wc-btn" id="wc-t-edit">${tr("✏️ Bearbeiten")}</button>
          <button type="button" class="wc-btn" id="wc-t-delete">${tr("🗑️ Löschen")}</button>
        </div>
      </div>
      ${score ? `<div class="wc-slot-summary wc-score-badge">${tr("Bewertung")}: ${escapeHtml(score)}</div>` : ""}
      <fieldset class="wc-section"><legend>${tr("Verkostung")}</legend>
        ${row(tr("Datum"), fmtDate(t.tasted_date))}
        ${row(tr("Art"), srcLabel)}
        ${row(tr("Verknüpfung zur Sammlung"), linked ? linked.name : (t.linked_whisky_id ? "" : tr("Keine Verknüpfung")))}
        ${row(tr("Destillerie"), t.distillery)}
        ${row(tr("Typ"), t.whisky_type)}
        ${row(tr("Region"), t.region)}
        ${row(tr("Land"), t.country)}
        ${row(tr("Ort der Verkostung"), t.place)}
        ${row(tr("Anlass"), t.occasion)}
        ${row(tr("Gesellschaft"), t.company)}
        ${row(tr("Glas"), t.glass)}
        ${row(tr("Wasser dazu"), t.water === true ? tr("Ja") : t.water === false ? tr("Nein") : "")}
        ${row(tr("Wie lange offen (Min.)"), t.opened_minutes)}
        ${row(tr("Wiederkauf"), t.wishlist ? WISHLIST_LABELS[t.wishlist] + (t.wishlist === "only_at_price" && t.wishlist_price !== null && t.wishlist_price !== undefined && t.wishlist_price !== "" ? ` ≤ ${fmtMoney(t.wishlist_price, "EUR")}` : "") : "")}
      </fieldset>
      ${dimRows ? `<fieldset class="wc-section"><legend>${tr("Einzelscores (0–5, 0,25er-Schritte)")}</legend>${dimRows}</fieldset>` : ""}
      <fieldset class="wc-section"><legend>${tr("👃 Eigene Notizen")}</legend>
        ${row(tr("Nase"), t.nose_notes)}
        ${row(tr("Gaumen"), t.palate_notes)}
        ${row(tr("Abgang"), t.finish_notes)}
        ${row(tr("Kommentar"), t.comment)}
      </fieldset>
      ${officialBlock}
    `;
  }

  _bindTastingDetail(box, t) {
    const refresh = async () => {
      await this._fetchData();
      const updated = (this._data.tasting_log || []).find((x) => x.id === t.id);
      if (!updated) { this._closeModal(); return; }
      box.innerHTML = this._tastingDetailHTML(updated);
      this._bindTastingDetail(box, updated);
    };
    box.querySelector("#wc-t-edit").addEventListener("click", () => {
      this._closeModal();
      this._openTastingForm(t);
    });
    box.querySelector("#wc-t-delete").addEventListener("click", async () => {
      if (!confirm(tr("Diese Verkostung löschen?"))) return;
      try {
        await this._hass.callService(DOMAIN, "remove_tasting", { tasting_id: t.id });
        this._closeModal();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      }
    });
    const revealBtn = box.querySelector("#wc-t-reveal");
    if (revealBtn) revealBtn.addEventListener("click", async () => {
      try {
        await this._hass.callService(DOMAIN, "update_tasting", { tasting_id: t.id, notes_revealed: true });
        await refresh();
      } catch (err) {
        this._toast(box, `${tr("Fehler:")} ${(err && err.message) || err}`);
      }
    });
  }

  _toast(box, message) {
    let t = box.querySelector(".wc-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "wc-toast";
      box.prepend(t);
    }
    t.textContent = message;
  }

  // ── Photo recognition ──────────────────────────────────────────────────────

  // Accepts either an <input type=file> (gallery browse / static input
  // with capture) or a File directly (photo from the getUserMedia camera
  // modal — see _captureViaCamera).
  _onScanFile(box, inputOrFile) {
    const file = inputOrFile instanceof File ? inputOrFile : (inputOrFile.files && inputOrFile.files[0]);
    if (!file) return;
    const reader = new FileReader();
    reader.onerror = () => this._toast(box, tr("Foto konnte nicht gelesen werden."));
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      const b64 = dataUrl.split(",")[1] || "";
      const mime = file.type || "image/jpeg";
      if (!b64) { this._toast(box, tr("Foto leer oder unlesbar.")); return; }
      this._showRecognitionLoading(box);
      try {
        const resp = await this._hass.connection.sendMessagePromise({
          type: `${DOMAIN}/analyze_photo`, image_b64: b64, mime_type: mime, language: (this._hass.locale && this._hass.locale.language) || this._hass.selectedLanguage || "de",
        });
        this._showRecognitionResult(box, resp);
      } catch (err) {
        this._showRecognitionError(box, "service_unavailable");
      }
    };
    reader.readAsDataURL(file);
    if (!(inputOrFile instanceof File)) inputOrFile.value = "";
  }

  // ── Camera fallback via getUserMedia (Android) ──────────────────────────────
  // On some Android devices, the WebView opens the gallery even with a
  // static input carrying the capture attribute. getUserMedia is therefore
  // attempted first — it is the only path that guarantees the camera opens.
  // The API only exists in secure contexts (HTTPS / companion app with an
  // external URL / localhost): on plain local HTTP, the user is explicitly
  // warned before the gallery fallback. (Ported from millesime-card.js,
  // same fix as Millésime issue #7.)
  _cameraSupported() {
    return !!navigator.mediaDevices?.getUserMedia;
  }

  _cameraFallbackNotice(box, reason) {
    if (reason === "insecure") {
      this._toast(box,
        tr("Foto aus der Galerie: Der direkte Kamerazugriff ist nur über sichere ") +
        tr("Verbindungen (https) möglich. Das ist kein Fehler von WhiskyDB — ") +
        tr("nimm das Foto mit deiner Kamera-App auf und wähle es dann in der Galerie, ") +
        tr("oder verbinde dich über https (externe URL / Nabu Casa) für die Direktaufnahme."));
    } else if (reason === "denied") {
      this._toast(box,
        tr("Kamerazugriff verweigert — prüfe die Berechtigungen der Home-Assistant-App ") +
        tr("(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ") +
        tr("Bis dahin funktioniert der Weg über die Galerie."));
    }
  }

  // Resolves with: File (captured photo) | "cancel" (closed by the user)
  // | null (technical failure → the caller falls back to the static input).
  async _captureViaCamera(box) {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      this._cameraFallbackNotice(box, "insecure");
      return null;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      });
    } catch (err) {
      console.warn(tr("[WhiskyDB] getUserMedia nicht verfügbar:"), err);
      this._cameraFallbackNotice(box,
        (err && (err.name === "NotAllowedError" || err.name === "SecurityError")) ? "denied" : "insecure");
      return null;
    }
    return new Promise((resolve) => {
      const overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;inset:0;z-index:100000;background:#000;display:flex;flex-direction:column;";
      const video = document.createElement("video");
      video.autoplay = true; video.playsInline = true; video.muted = true;
      video.style.cssText = "flex:1;min-height:0;width:100%;object-fit:contain;background:#000;";
      video.srcObject = stream;
      const bar = document.createElement("div");
      bar.style.cssText = "display:flex;gap:14px;justify-content:center;align-items:center;background:#111;" +
        "padding:16px 16px calc(env(safe-area-inset-bottom, 0px) + 16px);";
      const mkBtn = (txt, primary) => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = txt;
        b.style.cssText = "border:none;border-radius:999px;padding:14px 26px;font-size:1em;cursor:pointer;" +
          (primary ? "background:linear-gradient(135deg,#d97706,#92400e);color:#fff;font-weight:600;" : "background:#333;color:#ddd;");
        return b;
      };
      const btnShot = mkBtn(tr("📷 Aufnehmen"), true);
      const btnCancel = mkBtn(tr("Abbrechen"), false);
      const done = (result) => {
        try { stream.getTracks().forEach((t) => t.stop()); } catch (err) { /* already stopped */ }
        overlay.remove();
        resolve(result);
      };
      btnShot.addEventListener("click", () => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
        canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          done(blob ? new File([blob], "capture.jpg", { type: "image/jpeg" }) : null);
        }, "image/jpeg", 0.92);
      });
      btnCancel.addEventListener("click", () => done("cancel"));
      bar.appendChild(btnCancel);
      bar.appendChild(btnShot);
      overlay.appendChild(video);
      overlay.appendChild(bar);
      document.body.appendChild(overlay);
    });
  }

  _showRecognitionLoading(box) {
    box.querySelector("#wc-recognition-panel").innerHTML =
      `<div class="wc-recog-panel wc-recog-loading">${tr("🔎 Foto wird analysiert…")}</div>`;
  }

  _showRecognitionError(box, code) {
    const msg = ERROR_MESSAGES[code] || tr("Unbekannter Fehler.");
    box.querySelector("#wc-recognition-panel").innerHTML =
      `<div class="wc-recog-panel wc-recog-error">⚠️ ${msg}</div>`;
  }

  _showRecognitionResult(box, resp) {
    const panel = box.querySelector("#wc-recognition-panel");
    if (resp.error) { this._showRecognitionError(box, resp.error); return; }
    if (!resp.result) {
      panel.innerHTML = `<div class="wc-recog-panel wc-recog-empty">${tr("Auf dem Foto wurden keine verwertbaren Informationen erkannt — bitte von Hand ergänzen.")}</div>`;
      return;
    }
    // The REAL form fields (data-key) live in <form id="wc-form">, a sibling
    // of the recognition panel — never inside it. The [data-key] lookups
    // below are always scoped to the form: otherwise
    // box.querySelector('[data-key=...]') would match the panel's checkbox
    // FIRST (it also carries data-key and precedes the form in the DOM) and
    // silently write the value to that checkbox instead of the visible
    // field — which is what made applying (auto or via the button)
    // completely invisible on screen.
    const formEl = box.querySelector("#wc-form");
    const result = resp.result;
    const fields = recognitionFieldList(result);
    const globalConf = confidenceTier(result.confidence_score);
    const rows = fields.map((f) => {
      const tier = confidenceTier(f.confidence);
      const currentEl = formEl && [...formEl.querySelectorAll("[data-key]")].find((el) => el.dataset.key === f.key);
      const alreadyFilled = currentEl && (currentEl.type === "checkbox" ? currentEl.checked : String(currentEl.value || "").trim() !== "");
      return `
        <label class="wc-recog-row">
          <input type="checkbox" class="wc-recog-check" data-key="${f.key}" data-value="${escapeHtml(String(f.value))}" ${alreadyFilled ? "" : "checked"} />
          <span class="wc-recog-field">${escapeHtml(String(f.key))}</span>
          <span class="wc-recog-value">${escapeHtml(String(f.value))}</span>
          <span class="wc-conf-badge ${tier.cls}">${tier.label}</span>
        </label>`;
    }).join("");
    panel.innerHTML = `
      <div class="wc-recog-panel">
        <div class="wc-recog-title">${tr("Ergebnisse der Erkennung")}
          <span class="wc-conf-badge ${globalConf.cls}">${tr("Gesamtkonfidenz:")} ${globalConf.label}</span>
        </div>
        <p class="wc-recog-note">${tr("Felder werden automatisch in das Formular unten übernommen (außer bereits manuell ausgefüllte) — Häkchen anpassen, dann „Übernehmen“. Nichts wird gespeichert, bevor du das Formular abschickst.")}</p>
        <div class="wc-recog-rows">${rows || tr("<em>Keine verwertbaren Felder.</em>")}</div>
        ${fields.length ? `<button type="button" class="wc-btn wc-btn-primary" id="wc-recog-apply">${tr("Ausgewählte Felder übernehmen")}</button>` : ""}
      </div>
    `;
    // Applies to the form the fields currently checked in the panel
    // (key → value from the AI result). Used once automatically below
    // (as soon as the result arrives, without user action), then again on
    // every "Apply" click if the checkbox selection has changed meanwhile.
    const applySelected = (silent) => {
      const selected = [...panel.querySelectorAll(".wc-recog-check:checked")].map((c) => c.dataset.key);
      for (const key of selected) {
        const el = formEl && [...formEl.querySelectorAll("[data-key]")].find((x) => x.dataset.key === key);
        if (!el) continue;
        const value = result[key];
        if (TRI_FIELDS.has(key)) el.value = triStateFromValue(value);
        else el.value = value;
      }
      if (!silent) this._toast(box, `${selected.length} ${tr("Feld(er) übernommen — bitte prüfen und speichern.")}`);
      return selected.length;
    };
    // Immediate automatic application (fix: until now nothing was copied
    // into the form unless the user explicitly clicked "Apply", which made
    // the recognition look useless).
    const appliedCount = applySelected(true);
    if (appliedCount > 0) {
      this._toast(box, `${appliedCount} ${tr("Feld(er) erkannt und automatisch übernommen — bitte prüfen und speichern.")}`);
    }
    const applyBtn = panel.querySelector("#wc-recog-apply");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => applySelected(false));
    }
  }
}

const CARD_CSS = `
  :host { display: block; }
  .wc-card {
    position: relative;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #000);
    border-radius: var(--ha-card-border-radius, 12px);
    padding: 16px;
    padding-top: 20px;
    font-family: var(--paper-font-body1_-_font-family, sans-serif);
    container-type: inline-size;
    overflow: hidden;
  }
  .wc-card::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0; height: 4px;
    background: linear-gradient(90deg, #f2b84b, #d97706 45%, #92400e);
  }
  .wc-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .wc-header-actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .wc-title { font-size: 1.15em; font-weight: 700; letter-spacing: .01em; }
  .wc-tabs { display: flex; gap: 4px; margin-top: 12px; border-bottom: 1px solid var(--divider-color, #ddd); }
  .wc-tab {
    border: none; background: none; color: var(--primary-text-color, #000); opacity: .65; cursor: pointer;
    padding: 8px 4px; font-size: .95em; font-weight: 600; border-bottom: 2px solid transparent; margin-bottom: -1px;
    transition: opacity .15s ease, border-color .15s ease;
  }
  .wc-tab:hover { opacity: .9; }
  .wc-tab-active { opacity: 1; border-bottom-color: #d97706; color: #b45309; }
  .wc-hint { opacity: .75; font-size: .9em; margin-top: 8px; }
  .wc-btn {
    border: 1px solid var(--divider-color, #ccc); background: var(--secondary-background-color, #f2f2f2);
    color: var(--primary-text-color, #000); border-radius: 8px; padding: 8px 14px; cursor: pointer; font-size: .95em;
    transition: border-color .15s ease, background .15s ease;
  }
  .wc-btn:hover { border-color: #d97706; }
  .wc-btn-primary {
    background: linear-gradient(135deg, #d97706, #92400e); color: #fff; border-color: transparent;
    box-shadow: 0 1px 4px rgba(146, 64, 14, .35);
  }
  .wc-btn-primary:hover { background: linear-gradient(135deg, #f2a638, #b45309); }
  .wc-toolbar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
  .wc-toolbar .wc-search { flex: 1 1 200px; }
  .wc-toolbar input, .wc-toolbar select {
    border: 1px solid var(--divider-color, #ccc); border-radius: 8px; padding: 6px 10px; font: inherit;
    background: var(--card-background-color, #fff); color: inherit;
  }
  .wc-toolbar input:focus, .wc-toolbar select:focus { outline: none; border-color: #d97706; }
  .wc-filter-fav { display: flex; align-items: center; gap: 6px; font-size: .9em; white-space: nowrap; }
  .wc-empty { opacity: .7; padding: 24px 8px; text-align: center; font-size: .95em; }
  .wc-grid-tiles {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; margin-top: 14px;
  }
  @container (max-width: 380px) {
    .wc-grid-tiles { grid-template-columns: 1fr; }
  }
  .wc-tile {
    display: flex; flex-direction: column; border: 1px solid var(--divider-color, #ddd); border-radius: 10px;
    overflow: hidden; cursor: pointer; background: var(--secondary-background-color, #fafafa);
    transition: box-shadow .15s ease, transform .15s ease, border-color .15s ease;
  }
  .wc-tile:hover { box-shadow: 0 3px 12px rgba(146, 64, 14, .25); transform: translateY(-1px); border-color: #d97706; }
  .wc-tile-img { width: 100%; height: 120px; object-fit: cover; display: block; background: var(--divider-color, #eee); }
  .wc-tile-img-placeholder {
    display: flex; align-items: center; justify-content: center; font-size: 2.4em;
    background: linear-gradient(135deg, #f2c675, #b45309 65%, #6b3410);
  }
  .wc-tile-body { padding: 8px 10px 10px; display: flex; flex-direction: column; gap: 2px; }
  .wc-tile-name { font-weight: 600; font-size: .95em; }
  .wc-tile-sub { font-size: .82em; opacity: .75; }
  .wc-tile-status { font-size: .78em; opacity: .8; margin-top: 4px; }
  .wc-tile-rating { font-size: .85em; color: #d97706; margin-top: 2px; }

  .wc-fin-list { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; }
  .wc-fin-row {
    display: flex; align-items: center; gap: 10px; border: 1px solid var(--divider-color, #ddd); border-radius: 10px;
    padding: 8px 10px; cursor: pointer; background: var(--secondary-background-color, #fafafa);
    transition: box-shadow .15s ease, border-color .15s ease;
  }
  .wc-fin-row:hover { box-shadow: 0 2px 10px rgba(146, 64, 14, .18); border-color: #d97706; }
  .wc-fin-img { width: 46px; height: 46px; border-radius: 8px; object-fit: cover; flex: 0 0 auto; }
  .wc-fin-img-placeholder {
    display: flex; align-items: center; justify-content: center; font-size: 1.4em;
    background: linear-gradient(135deg, #f2c675, #b45309 65%, #6b3410);
  }
  .wc-fin-body { flex: 1 1 auto; min-width: 0; }
  .wc-fin-name { font-weight: 600; font-size: .95em; }
  .wc-fin-sub { font-size: .82em; opacity: .75; }
  .wc-fin-date { font-size: .8em; opacity: .8; margin-top: 2px; }
  .wc-fin-comment { font-size: .8em; opacity: .7; font-style: italic; margin-top: 2px; }
  .wc-fin-rating { font-size: .85em; color: #d97706; flex: 0 0 auto; white-space: nowrap; }
  .wc-tasting-badge { color: #b45309; opacity: .85; }
.wc-wl-group { font-weight: 700; font-size: .85em; margin: 10px 0 6px; opacity: .85; }
.wc-wl-row { margin-bottom: 6px; }
.wc-wishlist-overview { margin-bottom: 14px; }
.wc-score-badge { font-weight: 700; color: #1d4ed8; white-space: nowrap; }
.wc-tasting-link { color: #1d4ed8; }
.wc-tasting-row { cursor: pointer; }
  .wc-tasting-remove {
    flex: 0 0 auto; padding: 4px 8px; font-size: .9em; line-height: 1; background: none; border-color: transparent;
  }
  .wc-tasting-remove:hover { border-color: #a33; background: rgba(170, 51, 51, .08); }
`;

const MODAL_CSS = `
  * { box-sizing: border-box; }
  .wc-modal-box {
    background: var(--card-background-color, #fff); color: var(--primary-text-color, #000);
    border-radius: 12px; padding: 20px; max-width: 720px; width: 100%; max-height: 90vh; overflow: auto;
    font-family: var(--paper-font-body1_-_font-family, sans-serif);
    border-top: 4px solid #d97706;
  }
  .wc-modal-box { position: relative; }
  .wc-modal-title { margin: 0 0 12px; font-size: 1.2em; padding-right: 44px; }
  /* v2.8.6: base button styles inside the modal — the overlay hangs on <body>,
     outside the card, so CARD_CSS does not reach it. Scoped to .wc-modal-box so
     in-card rules (e.g. .wc-slot-actions .wc-btn below) keep winning by order. */
  .wc-modal-box .wc-btn {
    border: 1px solid var(--divider-color, #ccc); background: var(--secondary-background-color, #f2f2f2);
    color: var(--primary-text-color, #000); border-radius: 10px; padding: 8px 14px; cursor: pointer;
    font: inherit; font-size: .95em;
    transition: border-color .15s ease, background .15s ease, box-shadow .15s ease;
  }
  .wc-modal-box .wc-btn:hover { border-color: #d97706; }
  .wc-modal-box .wc-btn:focus-visible { outline: 2px solid #d97706; outline-offset: 2px; border-color: #b45309; }
  .wc-modal-box .wc-btn-primary {
    background: linear-gradient(135deg, #d97706, #92400e); color: #fff; border-color: transparent;
    box-shadow: 0 1px 4px rgba(146, 64, 14, .35);
  }
  .wc-modal-box .wc-btn-primary:hover { background: linear-gradient(135deg, #f2a638, #b45309); }
  .wc-modal-box .wc-btn-danger {
    border-color: #b3261e; color: #b3261e; background: rgba(179, 38, 30, .08);
  }
  .wc-modal-box .wc-btn-danger:hover { background: rgba(179, 38, 30, .16); border-color: #b3261e; }
  .wc-modal-box .wc-btn-danger:focus-visible { outline: 2px solid #b3261e; outline-offset: 2px; }
  /* v2.8.5/2.8.6: generic X close button top right in every modal — 36px hit area */
  .wc-modal-x {
    position: absolute; top: 12px; right: 12px; z-index: 2;
    width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
    border: none; background: transparent; color: inherit; opacity: .55;
    font-size: 1.1em; line-height: 1; border-radius: 10px; cursor: pointer;
  }
  .wc-modal-x:hover, .wc-modal-x:focus-visible { opacity: 1; background: rgba(127,127,127,.15); }
  .wc-modal-x:focus-visible { outline: 2px solid #d97706; outline-offset: 1px; }
  /* v2.8.5: dirty-confirm bar at the bottom of form modals */
  .wc-modal-confirm {
    display: flex; align-items: center; justify-content: flex-end; gap: 10px; flex-wrap: wrap;
    margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--divider-color, #ddd);
    font-size: .9em; position: sticky; bottom: 0; background: var(--card-background-color, #fff);
  }
  .wc-section { border: 1px solid var(--divider-color, #ddd); border-radius: 10px; margin-bottom: 12px; padding: 10px 14px; }
  .wc-section legend { font-weight: 600; padding: 0 6px; color: #b45309; }
  .wc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
  .wc-field { display: flex; flex-direction: column; gap: 4px; font-size: .85em; }
  .wc-field span { opacity: .8; }
  .wc-field input, .wc-field select, .wc-field textarea {
    border: 1px solid var(--divider-color, #ccc); border-radius: 6px; padding: 6px 8px; font: inherit;
    background: var(--card-background-color, #fff); color: inherit;
  }
  .wc-field input:focus, .wc-field select:focus, .wc-field textarea:focus { outline: none; border-color: #d97706; }
  .wc-field-wide { grid-column: 1 / -1; }
  .wc-field-checkbox { flex-direction: row; align-items: center; gap: 8px; }
  .wc-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 12px; }
  .wc-photo-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }
  .wc-photo-hint { font-size: .8em; opacity: .7; }
  .wc-recog-panel { border: 1px dashed #b45309; border-radius: 10px; padding: 10px 12px; margin-bottom: 14px; font-size: .88em; background: rgba(217, 119, 6, .06); }
  .wc-recog-title { font-weight: 600; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .wc-recog-note { opacity: .75; margin: 6px 0; }
  .wc-recog-row { display: grid; grid-template-columns: auto 140px 1fr auto; align-items: center; gap: 8px; padding: 4px 0; }
  .wc-recog-field { opacity: .7; }
  .wc-conf-badge { font-size: .75em; padding: 2px 8px; border-radius: 999px; white-space: nowrap; }
  .conf-high { background: #1e7e34; color: #fff; }
  .conf-mid { background: #b8860b; color: #fff; }
  .conf-low { background: #a33; color: #fff; }
  .conf-none { background: #888; color: #fff; }
  .wc-toast { background: #a33; color: #fff; border-radius: 8px; padding: 8px 12px; margin-bottom: 10px; font-size: .9em; }
  .wc-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center;
    z-index: 1000; padding: 16px;
  }
  .wc-detail-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .wc-detail-actions { display: flex; gap: 8px; flex-wrap: wrap; }
  /* v2.8.5 responsive: image hugs its content (cap 280px, centered), no wide gray box on mobile */
  .wc-detail-img { width: auto; max-width: min(100%, 280px); height: auto; max-height: 320px; object-fit: contain; border-radius: 10px; margin: 10px auto; display: block; }
  .wc-detail-figure { margin: 0; text-align: center; }
  .wc-detail-figcaption { font-size: .78em; opacity: .7; text-align: center; margin: -4px 0 8px; }
  .wc-detail-img-placeholder {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    height: 180px; font-size: 3em; color: #fff;
    background: linear-gradient(135deg, #f2c675, #b45309 65%, #6b3410);
  }
  .wc-detail-img-placeholder span { font-size: .26em; opacity: .9; }
  .wc-slot-summary { opacity: .8; font-size: .9em; margin: 6px 0; }
  .wc-slots { display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px; }
  .wc-slot {
    border: 1px solid var(--divider-color, #ddd); border-radius: 8px; padding: 6px 10px; font-size: .85em;
  }
  .wc-slot.wc-slot-empty { opacity: .7; border-style: dashed; }
  .wc-slot-row { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 8px; }
  .wc-slot-dot { color: #d97706; font-weight: 700; }
  .wc-slot-place { grid-column: 2; }
  .wc-slot-status { grid-column: 1 / -1; opacity: .75; font-size: .92em; }
  .wc-slot-actions { grid-column: 3; display: flex; gap: 6px; flex-wrap: wrap; justify-self: end; }
  .wc-slot-actions .wc-btn { padding: 4px 10px; font-size: .85em; }
  .wc-slot-remaining-row {
    display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 6px; padding-top: 6px;
    border-top: 1px dashed var(--divider-color, #ddd); font-size: .88em;
  }
  .wc-slot-remaining-label { display: flex; align-items: center; gap: 6px; opacity: .85; }
  .wc-slot-remaining-input { width: 4.5em; padding: 3px 6px; }
  .wc-slot-remaining-save { padding: 3px 10px; font-size: .85em; }
  .wc-detail-row { display: flex; justify-content: space-between; gap: 12px; padding: 3px 0; font-size: .88em; overflow-wrap: anywhere; }
  .wc-detail-label { opacity: .7; }
  /* v2.8.5 responsive: long values (notes, URLs, shop names) wrap cleanly, max line length ~65ch */
  .wc-detail-value { text-align: right; overflow-wrap: anywhere; white-space: pre-wrap; max-width: 65ch; }
  .wc-field, .wc-slot, .wc-stat-bar-row, .wc-recog-row { overflow-wrap: anywhere; }
  .wc-modal-box { hyphens: auto; }
  @media (max-width: 480px) {
    .wc-modal-box { max-height: 92vh; padding: 16px 14px; }
    .wc-detail-value { max-width: 100%; }
  }
  .wc-stat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 10px; margin: 14px 0; }
  .wc-stat-tile {
    border: 1px solid var(--divider-color, #ddd); border-radius: 10px; padding: 10px; text-align: center;
    background: var(--secondary-background-color, #fafafa);
  }
  .wc-stat-num { font-size: 1.4em; font-weight: 700; color: #b45309; }
  .wc-stat-label { font-size: .78em; opacity: .75; margin-top: 2px; }
  .wc-stat-bar-row { display: grid; grid-template-columns: 130px 1fr auto; align-items: center; gap: 8px; padding: 3px 0; font-size: .85em; }
  .wc-stat-bar-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .wc-stat-bar-track { height: 8px; border-radius: 999px; background: var(--divider-color, #eee); overflow: hidden; }
  .wc-stat-bar-fill { display: block; height: 100%; background: linear-gradient(90deg, #f2b84b, #92400e); }
  .wc-stat-bar-count { opacity: .75; min-width: 2ch; text-align: right; }
`;

if (typeof customElements !== "undefined") {
  customElements.define("whisky-card", WhiskyCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "whisky-card",
    name: tr("WhiskyDB — Sammlung"),
    description: tr("Verwaltung deiner Whisky-Sammlung: detaillierte Einträge, Fotoerkennung per KI, Statistiken."),
  });
}

// ── Export for Node tests (see tests/) — no effect in the browser ──────────
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    WHISKY_TYPE_VALUES, CASK_TYPE_SUGGESTIONS, TRI_FIELDS, NUMBER_FIELDS,
    triStateToPayload, triStateFromValue, numberOrUndefined,
    buildWhiskyPayload, confidenceTier, recognitionFieldList,
    applyRecognitionSelection, FORM_SECTIONS, CREATE_ONLY_SECTION,
    escapeHtml, STATUS_ORDER, STATUS_DOT, statusBreakdown, statusSummary,
    metaLine, tileHTML, detailRows, whiskyScoreBadge,
    matchesQuery, matchesStatusFilter, filterWhiskies, breakdownJS,
    computeStats, topBreakdown, finishedEntries, finishedRowHTML,
    tastingRowHTML, mergedTastingEntries,
    TASTING_SOURCES, TASTING_SOURCE_LABELS, SCORE_DIMS, SCORE_WEIGHTS,
    roundQuarterUp, computeTastingScore, tastingScoreBadge,
    whiskyTastingAggregate, sortTastings, filterTastings, possessionKind,
    dramPrice, valueStats, purchaseStats, fmtNum, fmtDate, fmtMoney, convertToBase, _cardSetLocaleContext, _cardLangTag,
    _setCardLang: (l) => { CARD_LANG = l; }, _getCardLang: () => CARD_LANG,
    safeUrl, escapeHtml, swipeDismissDecision,
    WISHLIST_VALUES, WISHLIST_LABELS, whiskyKeyOf, effectiveVerdicts,
    wishlistOverview, wishlistOverviewHTML, buildResearchFillPayload,
  };
}
