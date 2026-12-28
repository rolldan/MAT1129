# MAT1129

Lærebok og nettside i matematikk 1P-Y for vg1 teknologi- og industrifag.

Elevsiden: https://rolldan.github.io/MAT1129/

- `nettside/` er nettsiden. Åpne `index.html` i en nettleser. Hvert kapittel har sin egen fil, for eksempel `kap0.js`. Formatet er forklart i `felles.js`.
- `nettside/trykk.html?kap=0` er trykkutgaven av ett kapittel, og `?kap=alle` er hele boka.
- `nettside/pdf/` har ferdige PDF-er.
- `verktoy/kontroll.js` regner ut alle tallsvarene i fasiten på nytt: `node verktoy/kontroll.js`

Nytt kapittel: Lag `kapN.js`, og legg fila til i `index.html` og `trykk.html`.

`verktoy/pdf.js` lager PDF-ene, og `verktoy/test.js` prøver alle oppgavene på nettsiden. Begge trenger Playwright og en lokal server:

```
npm install playwright && npx playwright install chromium
python3 -m http.server 8123 --directory nettside
node verktoy/pdf.js        # alt, eller for eksempel: node verktoy/pdf.js 3 alle
```

Skriften er Barlow, med lisensen i `nettside/fonter/OFL.txt`.
