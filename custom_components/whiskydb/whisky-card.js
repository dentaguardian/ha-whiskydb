// WhiskyDB — Lovelace card
// Independent project derived from Millésime (github.com/Redsklns/ha-millesime,
// MIT license): same architectural style (vanilla Web Component, Shadow DOM,
// template-string rendering), whisky-only vocabulary. Multilingual UI (12
// languages); AI label recognition goes to any OpenAI-compatible endpoint
// (default: Mistral) instead of Gemini.
//
// The pure functions (DOM-free) are exported at the end of the file so they
// can be tested with Node (see tests/), without a browser or HA.

const DOMAIN = "whiskydb";
const VERSION = "1.8.1";

// ── i18n: multilingual UI (German source strings) ──
// Language dictionaries: German source string -> translation.
// Fallback chain in tr(): language -> English -> German (source).
const CARD_I18N = {
"en": {
  "% verbleibend": "% remaining",
  "(Einstellungen → Apps → Home Assistant → Berechtigungen → Kamera). ": "(Settings → Apps → Home Assistant → Permissions → Camera). ",
  "<em>Keine verwertbaren Felder.</em>": "<em>No usable fields.</em>",
  "API-Key ungültig oder vom Anbieter abgelehnt.": "API key invalid or rejected by the provider.",
  "Abbrechen": "Cancel",
  "Abfülljahr": "Bottling year",
  "Abgang": "Finish",
  "Aktualisieren": "Update",
  "Aktueller geschätzter Wert": "Current estimated value",
  "Alkoholgehalt (% vol)": "Alcohol content (% vol)",
  "Alle Arten": "All types",
  "Alle Status": "All statuses",
  "Alle Typen": "All types",
  "Alle Verdicts": "All verdicts",
  "Allgemeine Notizen": "General notes",
  "Als leer markieren": "Mark as empty",
  "Alter (Jahre)": "Age (years)",
  "Analysiert das Etikett per KI — prüfe die Ergebnisse, bevor du speicherst.": "Analyses the label with AI — check the results before saving.",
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
  "Ø": "Ø",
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
  "% verbleibend": "% restante",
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
  "Ø": "Ø",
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
  "% verbleibend": "% restante",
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
  "Ø": "Ø",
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
  "% verbleibend": "% rimanente",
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
  "Ø": "Ø",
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
  "% verbleibend": "% 残量",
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
  "Ø": "Ø",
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
  "% verbleibend": "% 남음",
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
  "Ø": "Ø",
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
  "% verbleibend": "% remaining",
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
  "Ø": "Ø",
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
  "% verbleibend": "% pozostało",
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
  "Ø": "Ø",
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
  "% verbleibend": "% restante",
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
  "Ø": "Ø",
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
  "% verbleibend": "剩余 %",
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
  "Ø": "Ø",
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
  "% verbleibend": "剩餘 %",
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
  "Ø": "Ø",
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
}
};

let CARD_LANG = "de";

// Normalizes HA language tags ("pt-br" -> "pt-BR", "zh" -> "zh-Hans", ...).
function _cardNormalizeLang(tag) {
  if (!tag) return "";
  const t = String(tag).toLowerCase().replace(/_/g, "-");
  return {"pt-br": "pt-BR", "zh-cn": "zh-Hans", "zh-sg": "zh-Hans", "zh-my": "zh-Hans", "zh": "zh-Hans", "zh-tw": "zh-Hant", "zh-hk": "zh-Hant", "zh-mo": "zh-Hant", "zh-hans": "zh-Hans", "zh-hant": "zh-Hant", "es-419": "es", "es-mx": "es", "es-ar": "es", "es-co": "es", "es-cl": "es", "en-us": "en", "en-gb": "en", "en-au": "en", "en-ca": "en", "de-at": "de", "de-ch": "de", "de-lu": "de", "fr-ca": "fr", "fr-be": "fr", "fr-ch": "fr", "nl-be": "nl", "it-ch": "it", "pt-pt": "pt-BR", "pt": "pt-BR"}[t] || t;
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
      if (n !== undefined) payload[key] = n;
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
    return `${Number(t.score_total).toFixed(2)} / 5`;
  }
  const s = computeTastingScore(t);
  if (s) return `${s.total.toFixed(2)} / 5`;
  const r = Number(t.rating);
  if (Number.isFinite(r) && r > 0) return `${r.toFixed(2)} / 5`;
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
function valueStats(whiskies) {
  let purchase = 0, market = 0, marketCount = 0;
  const list = whiskies || [];
  for (const w of list) {
    const n = (w.slots || []).filter((s) => (s.bottle_status || "sealed") !== "finished").length;
    const price = Number(w.price) || 0;
    const cv = Number(w.current_value) || 0;
    if (price > 0) purchase += price * n;
    if (cv > 0) { market += cv * n; marketCount++; }
  }
  purchase = Math.round(purchase * 100) / 100;
  market = Math.round(market * 100) / 100;
  const delta = Math.round((market - purchase) * 100) / 100;
  const deltaPct = purchase > 0 ? Math.round(((market - purchase) / purchase) * 1000) / 10 : null;
  return { purchaseValue: purchase, marketValue: market, marketCount, marketTotal: list.length, delta, deltaPct };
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
      result && result.current_value && result.current_value_source) {
    payload.current_value = result.current_value;
    payload.current_value_source = result.current_value_source;
    payload.current_value_date = result.current_value_date || new Date().toISOString().slice(0, 10);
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
        <div class="wc-fin-sub wc-tasting-badge">${escapeHtml(WISHLIST_LABELS[r.verdict] || r.verdict)}${r.verdict === "only_at_price" && r.wishlist_price !== null && r.wishlist_price !== undefined && r.wishlist_price !== "" ? ` ≤ ${Number(r.wishlist_price).toFixed(2)} €` : ""}${r.tasted_date ? ` · ${tr("Entscheidung vom")} ${escapeHtml(r.tasted_date)}` : ""}</div>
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
  if (agg) return `${tr("Ø")} ${agg.total.toFixed(2)} / 5 (${agg.count})`;
  const r = Number(w.rating);
  if (Number.isFinite(r) && r > 0) return `${r.toFixed(2)} / 5`;
  return "";
}

function tileHTML(w, tastings) {
  const meta = w.whisky_meta || {};
  const line1 = metaLine([meta.region || meta.country, meta.whisky_type]);
  const line2 = metaLine([meta.age ? `${meta.age} ${tr("Jahre")}` : null, meta.abv ? `${meta.abv} %` : null]);
  const tileImg = w.label_image_url || w.image_url || "";
  const img = tileImg
    ? `<img class="wc-tile-img" src="${escapeHtml(tileImg)}" alt="" />`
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
  const date = slot.finished_date ? `${tr("Leer seit")} ${escapeHtml(slot.finished_date)}` : tr("Enddatum unbekannt");
  const kind = possessionKind(w, cellars);
  const kindLabel = kind === "sample" ? tr("Sample") : tr("Flasche");
  const img = w.image_url
    ? `<img class="wc-fin-img" src="${escapeHtml(w.image_url)}" alt="" />`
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
  const date = t.tasted_date ? `${tr("Verkostet am")} ${escapeHtml(t.tasted_date)}` : tr("Datum unbekannt");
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
function computeStats(whiskies) {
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
    value += unit * n;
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
    const s = computeStats(allWhiskies);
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
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.collectionValue} €</div><div class="wc-stat-label">${tr("Wert (aktueller Bestand)")}</div></div>
        <div class="wc-stat-tile"><div class="wc-stat-num">${s.averageAge || "—"}</div><div class="wc-stat-label">${tr("Durchschnittsalter (Jahre)")}</div></div>
      </div>
      <fieldset class="wc-section">
        <legend>💰 ${tr("Wert-Metaebene")}</legend>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Kaufwert (Bestand)")}</span>
          <span class="wc-detail-value">${s.purchaseValue.toFixed(2)} €</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Marktwert (Bestand)")}</span>
          <span class="wc-detail-value">${s.marketValue.toFixed(2)} € · ${tr("davon mit Marktwert")}: ${s.marketCount} / ${s.marketTotal}</span></div>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("Differenz (Markt − Kauf)")}</span>
          <span class="wc-detail-value">${s.delta >= 0 ? "+" : ""}${s.delta.toFixed(2)} €${s.deltaPct !== null ? ` (${s.deltaPct >= 0 ? "+" : ""}${s.deltaPct} %)` : ""}</span></div>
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
    overlay.innerHTML = `<style>${MODAL_CSS}</style><div class="wc-modal-box">${html}</div>`;
    overlay.addEventListener("click", (e) => { if (e.target === overlay) this._closeModal(); });
    document.body.appendChild(overlay);
    this._overlay = overlay;
    return overlay.querySelector(".wc-modal-box");
  }

  _closeModal() {
    if (this._overlay) { this._overlay.remove(); this._overlay = null; }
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
          <span class="wc-detail-value">${tr("Ø")} ${agg.exact.toFixed(2)} → ${agg.total.toFixed(2)} / 5</span></div>
        ${SCORE_DIMS.filter((d) => agg.dims[d.key] !== undefined).map((d) => `
          <div class="wc-detail-row"><span class="wc-detail-label">${d.label}</span>
            <span class="wc-detail-value">${tr("Ø")} ${agg.dims[d.key].toFixed(2)} / 5</span></div>`).join("")}
      </fieldset>` : "";
    // €/dram per bottle with transparent basis (purchase price if present, else market value)
    const dram = dramPrice(w);
    const dramHTML = dram.eurPerDram !== null ? `
      <fieldset class="wc-section">
        <legend>💰 ${tr("Wert pro Dram")}</legend>
        <div class="wc-detail-row"><span class="wc-detail-label">${tr("€/Dram")}</span>
          <span class="wc-detail-value">${dram.eurPerDram.toFixed(2)} € · ${dram.basis === "price" ? tr("Basis: Kaufpreis") : tr("Basis: Marktwert")}</span></div>
      </fieldset>` : "";
    // Label image big in the detail view (v2.5.0): label_image_url preferred,
    // image_url as fallback, clean placeholder when neither is set.
    const detailImg = w.label_image_url || w.image_url || "";
    const img = detailImg
      ? `<figure class="wc-detail-figure"><img class="wc-detail-img" src="${escapeHtml(detailImg)}" alt="${escapeHtml(tr("Etikett"))}" />${w.label_image_url ? `<figcaption class="wc-detail-figcaption">${tr("Etikett")}</figcaption>` : ""}</figure>`
      : `<div class="wc-detail-img wc-detail-img-placeholder" role="img" aria-label="${escapeHtml(tr("Kein Bild hinterlegt"))}">🥃<span>${tr("Kein Bild hinterlegt")}</span></div>`;
    const slotsHTML = (w.slots || []).map((s, idx) => {
      const place = s.rack_id
        ? `${tr("Regal")} ${escapeHtml(s.rack_id)} · ${tr("Platz")} ${Number(s.slot) + 1}`
        : tr("Nicht einsortiert");
      const status = s.bottle_status || "sealed";
      const extra = [];
      if (status === "opened" && s.opened_date) extra.push(`${tr("geöffnet am")} ${escapeHtml(s.opened_date)}`);
      if (status === "opened") extra.push(`${s.remaining_percent != null ? s.remaining_percent : 100}${tr("% verbleibend")}`);
      if (status === "finished" && s.finished_date) extra.push(`${tr("leer seit")} ${escapeHtml(s.finished_date)}`);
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
          `<option value="${o}" ${String(current) === o ? "selected" : ""}>${labels[o] || o}</option>`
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
          <textarea id="${id}" data-key="${f.key}" rows="2">${current || ""}</textarea></label>`;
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
          placeholder="${f.placeholder || ""}" value="${current === 0 ? 0 : (current || "")}" /></label>`;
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
              <input type="number" id="wc-t-${d.key}" step="0.25" min="0" max="5" value="${t[d.key] !== null && t[d.key] !== undefined ? t[d.key] : ""}" /></label>`).join("");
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
              <input type="number" id="wc-t-opened" min="0" step="1" value="${val("opened_minutes")}" /></label>
            <label class="wc-field"><span>${tr("Wiederkauf")}</span>
              <select id="wc-t-wishlist"><option value="">—</option>${WISHLIST_VALUES.map((v) => `<option value="${v}" ${t.wishlist === v ? "selected" : ""}>${escapeHtml(WISHLIST_LABELS[v])}</option>`).join("")}</select></label>
            <label class="wc-field"><span>${tr("Preislimit (€)")}</span>
              <input type="number" id="wc-t-wishlist-price" step="0.01" min="0" value="${val("wishlist_price")}" /></label>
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
              <input type="number" id="wc-t-official-rating" step="0.25" min="0" max="5" value="${val("official_rating")}" /></label>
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
      .map((d) => row(d.label, `${Number(t[d.key]).toFixed(2)} / 5`))
      .join("");
    const officialBlock = t.notes_revealed
      ? `<fieldset class="wc-section"><legend>${tr("Offizielle/externe Noten")}</legend>
          ${row(tr("Offizielle Bewertung (/5)"), t.official_rating != null && t.official_rating !== "" ? `${Number(t.official_rating).toFixed(2)} / 5` : "")}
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
        ${row(tr("Datum"), t.tasted_date)}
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
        ${row(tr("Wiederkauf"), t.wishlist ? WISHLIST_LABELS[t.wishlist] + (t.wishlist === "only_at_price" && t.wishlist_price !== null && t.wishlist_price !== undefined && t.wishlist_price !== "" ? ` ≤ ${Number(t.wishlist_price).toFixed(2)} €` : "") : "")}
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
      const currentEl = formEl && formEl.querySelector(`[data-key="${f.key}"]`);
      const alreadyFilled = currentEl && (currentEl.type === "checkbox" ? currentEl.checked : String(currentEl.value || "").trim() !== "");
      return `
        <label class="wc-recog-row">
          <input type="checkbox" class="wc-recog-check" data-key="${f.key}" data-value="${String(f.value).replace(/"/g, "&quot;")}" ${alreadyFilled ? "" : "checked"} />
          <span class="wc-recog-field">${f.key}</span>
          <span class="wc-recog-value">${f.value}</span>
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
        const el = formEl && formEl.querySelector(`[data-key="${key}"]`);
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
  .wc-modal-title { margin: 0 0 12px; font-size: 1.2em; }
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
  .wc-detail-img { width: 100%; max-height: 320px; object-fit: contain; border-radius: 10px; margin: 10px 0; display: block; background: var(--divider-color, #eee); }
  .wc-detail-figure { margin: 0; }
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
  .wc-detail-row { display: flex; justify-content: space-between; gap: 12px; padding: 3px 0; font-size: .88em; }
  .wc-detail-label { opacity: .7; }
  .wc-detail-value { text-align: right; }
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
    dramPrice, valueStats,
    WISHLIST_VALUES, WISHLIST_LABELS, whiskyKeyOf, effectiveVerdicts,
    wishlistOverview, wishlistOverviewHTML, buildResearchFillPayload,
  };
}
