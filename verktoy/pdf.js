// Lager nettside/pdf/kapittel-N.pdf for alle kapitlene.
const { chromium } = require('playwright'), path = require('path'), { KAPITLER } = require('./last.js');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', e => console.log('FEIL', e.message)); p.on('requestfailed', r => console.log('mangler', r.url()));
  for (const k of KAPITLER) {
    await p.goto(`http://localhost:8123/trykk.html?kap=${k.nr}`); await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(__dirname, `../nettside/pdf/kapittel-${k.nr}.pdf`), preferCSSPageSize: true, printBackground: true });
  }
  await b.close();
})();
