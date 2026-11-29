# Vermögenscockpit – Hinweise für Änderungen

Installierbare Web-App (PWA) für Johanns persönliches Vermögen: Marktlage (Heatmaps, Gewinner/Verlierer),
Produktkorb (Deka-Fonds, ETFs, Zeichnungsprodukte), Recherche, Vergleich und Vermögensanalyse.
Sprache der Oberfläche und aller Texte: Deutsch. Ausgeliefert über GitHub Pages (Branch `main`, Ordner `/`):
https://johannhalms17-design.github.io/vermoegenscockpit/

## Aufbau
- Kein Build-Schritt, keine Abhängigkeiten: `index.html` (Markup + gesamtes CSS), `app.js` (gesamte Logik),
  Textdaten in `meta.js`, `produktkorb.js`, `wissen.js`, `firmen2.js`, `firmen3.js`.
- Marktdaten: `idx.json` (Fonds/Aktien-Übersicht, Wechselkurse, Stand), `heat.json` (Heatmaps), `d/0..47.json`
  (Kursreihen je Wert; Shard = Summe der Zeichencodes des Schlüssels % 48).
- `tools/alles.py` lädt alle Marktdaten neu (Deka, Yahoo; nur Python-Standardbibliothek + `curl`).
  Die GitHub Action `.github/workflows/aktualisieren.yml` führt das alle 6 Stunden aus und committet die Daten.
  Datendateien nicht von Hand bearbeiten.

## Persönliche Daten
- Liegen **nie** im Repository: im Browser (`localStorage`, Schlüssel `kbl-portfolios`) und optional im privaten
  Gist `vermoegenscockpit.json` (Abgleich über GitHub-Token, Dialog unter „☁“). Keine echten Kundendaten,
  Tokens oder persönlichen Zahlen in Code, Commits oder Beispieldaten aufnehmen.
- Datenmodell einer Position: `[ref, investiert, sparrate, tag, letzteAusführung, anzahl, -, -, -, erstkauf,
  stück, -, -, orders]`; Orders `[datum, betrag, kurs, art]` mit Art `k` Kauf, `s` Sparplan, `v` Verkauf,
  `r` Wiederanlage (wird automatisch ab `PF.reinvFrom` erzeugt). Stück und Investiert werden aus den Orders berechnet.
- Budget je Portfolio in `pf.bud` = `{lim:{kat:€}, cats:[[id,name,icon,farbe]], rules:[[händler,kat]], tx:[{k,d,a,p,z,c?}]}`
  (Umsätze aus CSV-Import, Kategorie ohne `c` wird über Regeln/Händlerliste `BUD_RX` bestimmt). Verträge in `pf.vt`;
  die PDFs liegen nur lokal in IndexedDB `vc-vertraege`, nie im Gist.
- Optionales Sync-Passwort (`vc-gh-pass`): Gist-Inhalt dann AES-GCM-verschlüsselt (`{v:2,ts,enc}`).
- Änderungen am Datenmodell müssen alte gespeicherte Stände weiter lesen können (Migration statt Bruch),
  und der Import unter „Auf anderes Gerät übertragen“ muss neue Felder übernehmen.

## Nach jeder Code-Änderung
1. `VERSION` in `sw.js` erhöhen, sonst sehen installierte Apps die Änderung nicht.
2. Lokal prüfen: `python3 -m http.server 8125`, Desktop **und** Handy-Breite (≤ 640 px, untere Navigationsleiste).
3. Committen und nach `main` pushen; GitHub Pages veröffentlicht automatisch.

## Gestaltung
- Dunkelmodus standardmäßig, heller Modus umschaltbar (`data-theme`). Farbige, freundliche Kacheln; nicht düster.
- Handy: kompakte Kopfzeile mit Symbolknöpfen, Navigation als feste Leiste unten, Karten einspaltig.
- Ampelfarben: Rot zu wenig/negativ, Gelb ausgeglichen/Achtung, Grün gut/positiv.
- Keine Logos oder Markennamen von Banken/Sparkassen verwenden.
