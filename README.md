# Vermögenscockpit

Persönliches Vermögens- und Wertpapier-Cockpit als installierbare Web-App (PWA):
Deka-Fonds, ETFs, Zeichnungsprodukte, Aktien, Heatmaps, Vergleich und Vermögensanalyse
(Positionen, Orderbuch, Sparpläne, Notgroschen, Spartöpfe, Ertragskalender, Haushaltsrechnung).

- Kein Build-Schritt: reines HTML/CSS/JavaScript.
- Marktdaten (`idx.json`, `heat.json`, `d/*.json`) werden per GitHub Action alle 6 Stunden aktualisiert (`tools/alles.py`).
- Persönliche Eingaben liegen im Browser und werden optional über ein **privates Gist** zwischen Geräten abgeglichen
  (GitHub-Token mit Berechtigung „Gists: Read and write“, einzugeben über „☁“ oben in der App). Nie im Repository.
- Offline-fähig über `sw.js`. **Bei jeder Code-Änderung `VERSION` in `sw.js` erhöhen.**

## Lokal starten

```bash
python3 -m http.server 8123
```

## Daten manuell aktualisieren

```bash
python3 tools/alles.py
```

## Veröffentlichen

GitHub Pages: Settings → Pages → „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
Danach in Chrome auf Android über ⋮ → „App installieren“.
