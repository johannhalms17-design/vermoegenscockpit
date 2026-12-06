# Vermögenscockpit – Hinweise für Änderungen

Installierbare Web-App (PWA) für die Arbeit in der Anlageberatung: Marktlage (Heatmaps, Gewinner/Verlierer),
Produktkorb (Deka-Fonds, ETFs, Zeichnungsprodukte), News, Recherche, Vergleich und Konditionen.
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

## Konditionen (Reiter `#konditionen`)
- Depotpreise der Stadtsparkasse München (Klassik, S-Neo, Starter, Kinderdepot) und des DekaBank Depots,
  fest in `app.js` (`KQ` Quellen mit Fassung/Stand, `KDEP`, `KMORE`, `KTIPS`, `kondView`). Werte nur aus den
  offiziellen Preisverzeichnissen übernehmen und bei neuer Fassung `KQ` mit aktualisieren.

## Keine persönlichen Daten
- Die App ist ein Arbeits- und Lernwerkzeug (Markt, Produkte, Recherche, Vergleich). Die frühere Vermögensanalyse
  (Portfolio, Budget, Verträge, Haushaltsrechnung, Gist-Abgleich) wurde bewusst entfernt und soll nicht zurückkommen,
  außer es wird ausdrücklich gewünscht.
- Im Browser gespeichert werden nur Merkliste, Verlauf, Vergleichsauswahl und Design (`localStorage`, Schlüssel `kbl-*`).
- Keine echten Kundendaten, Tokens oder persönlichen Zahlen in Code, Commits oder Beispieldaten aufnehmen.

## Nach jeder Code-Änderung
1. `VERSION` in `sw.js` erhöhen, sonst sehen installierte Apps die Änderung nicht.
2. Lokal prüfen: `python3 -m http.server 8125`, Desktop **und** Handy-Breite (≤ 640 px, untere Navigationsleiste).
3. Committen und nach `main` pushen; GitHub Pages veröffentlicht automatisch.

## Gestaltung
- Dunkelmodus standardmäßig im HUD-Look (Sci-Fi-Assistent): Nachtblau, Cyan-Linien (`--hc1`), Amber-Akzent (`--hc2`),
  Eckmarken an Kacheln, Schriften Orbitron (Überschriften), Rajdhani (Oberfläche), JetBrains Mono (Zahlen).
  CSS-Block „HUD-Look“ am Ende von `index.html`, alles unter `:root[data-theme=dark]`. Keine Marvel-Logos/-Namen/-Figuren.
- Heller Modus umschaltbar (`data-theme`), klassisch hell und freundlich.
- Handy: kompakte Kopfzeile mit Symbolknöpfen, Navigation als feste Leiste unten, Karten einspaltig.
- Ampelfarben: Rot zu wenig/negativ, Gelb ausgeglichen/Achtung, Grün gut/positiv.
- Keine Logos von Banken/Sparkassen verwenden; Institutsnamen nur als Quellenangabe bzw. Produktname (z. B. Konditionen).
