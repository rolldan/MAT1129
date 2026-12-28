const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('FEIL', e.message)); p.on('requestfailed', r => console.log('mangler', r.url()));
  await p.goto('http://localhost:8123/trykk.html'); await p.evaluate(() => document.fonts.ready); await p.pdf({ path: 'trykk/kapittel-2.pdf', preferCSSPageSize: true, printBackground: true }); await b.close(); })();
