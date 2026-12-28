# MAT1129

Lærebok og nettside i matematikk 1P-Y for vg1 teknologi- og industrifag.

- `nettside/` er nettsiden. Åpne `index.html` i en nettleser. Alt innholdet i kapittel 2 ligger i `kap2.js`.
- `nettside/trykk.html` er trykkutgaven av det samme innholdet.
- `trykk/` har ferdige PDF-er.
- `verktoy/kontroll.js` regner ut alle tallsvarene i fasiten på nytt: `node verktoy/kontroll.js`

`verktoy/pdf.js` lager PDF, og `verktoy/test.js` prøver alle oppgavene på nettsiden. Begge trenger Playwright og en lokal server:

```
npm install playwright && npx playwright install chromium
python3 -m http.server 8123 --directory nettside
node verktoy/pdf.js
```

Skriften er Barlow, med lisensen i `nettside/fonter/OFL.txt`.
