// Figurer og regelsider. Brukes både av nettsiden og av trykkutgaven.
const tx = (x, y, t, k = '', a = 'middle') => `<text x="${x}" y="${y}" class="${k}" text-anchor="${a}">${t}</text>`;
const FIG = {
  trapp() {
    const e = ['m', 'dm', 'cm', 'mm'], w = 130, h = 34; let s = '';
    e.forEach((u, i) => { const x = 60 + i * w, y = 44 + i * h; s += `<path class="flate" d="M${x} ${y}h${w}V200H${x}z"/><path class="kant" d="M${x} ${y}h${w}"/>` + tx(x + w / 2, y + 30, u, 'stor');
      if (i < 3) s += `<path class="pil" d="M${x + w - 34} ${y - 12}h52v${h - 8}" marker-end="url(#p1)"/>` + tx(x + w - 8, y - 20, '· 10', 'aks'); });
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Trapp fra meter ned til millimeter. Gang med 10 for hvert trinn ned.">${DEF}${s}${tx(72, 188, 'Ned: gang med 10', 'liten', 'start')}${tx(630, 44, 'Opp: del med 10', 'liten', 'end')}</svg>`;
  },
  rute() {
    let s = ''; for (let i = 1; i < 10; i++) s += `<path class="tynn" d="M${70 + i * 15} 25v150M70 ${25 + i * 15}h150"/>`;
    const X = 380, Y = 65, a = 110, d = 45;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="En kvadratdesimeter er 100 kvadratcentimeter. En kubikkdesimeter er 1000 kubikkcentimeter, som er 1 liter."><rect class="flate" x="70" y="25" width="150" height="150"/>${s}<rect class="aksf" x="70" y="25" width="15" height="15"/><rect class="ramme" x="70" y="25" width="150" height="150"/>${tx(145, 198, '10 cm · 10 cm = 100 cm²', 'liten')}
    <path class="flate2" d="M${X} ${Y}l${d} -${d}h${a}l-${d} ${d}z"/><path class="flate3" d="M${X + a} ${Y}l${d} -${d}v${a}l-${d} ${d}z"/><rect class="flate" x="${X}" y="${Y}" width="${a}" height="${a}"/><path class="ramme" d="M${X} ${Y}h${a}v${a}h-${a}zM${X} ${Y}l${d} -${d}h${a}v${a}l-${d} ${d}M${X + a} ${Y}l${d} -${d}"/>${tx(X + a / 2, Y + 62, '1 L', 'stor')}${tx(X + 78, 198, '10 cm · 10 cm · 10 cm = 1000 cm³', 'liten')}</svg>`;
  },
  per() {
    let s = ''; for (let i = 0; i < 4; i++) { const x = 70 + i * 125; s += `<rect class="${i ? 'flate' : 'aksf'}" x="${x}" y="62" width="125" height="56"/><path class="ramme" d="M${x} 62v56"/>` + tx(x + 62, 97, '2,4 kg', i ? 'mid' : 'mid hvit') + tx(x + 62, 146, '1 m', 'liten'); }
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Et rør delt i fire deler på 1 meter. Hver meter har masse 2,4 kilogram.">${s}<path class="ramme" d="M70 62h500a12 28 0 0 1 0 56H70z"/><path class="maal" d="M70 158v14M570 158v14M70 165h500"/>${tx(320, 192, '4 m · 2,4 kg/m = 9,6 kg', 'mid')}${tx(70, 42, 'Massen per meter er 2,4 kg/m', 'liten', 'start')}</svg>`;
  },
  laere(v = 14.6) {
    const o = 90, k = 10, x = o + v * k, r = v * k / 2; let s = '';
    for (let i = 0; i <= 52; i++) s += `<path class="strek" d="M${o + i * k} 92v-${i % 10 ? (i % 5 ? 9 : 14) : 20}"/>` + (i % 10 || !i ? '' : tx(o + i * k, 68, i, 'skala'));
    return `<svg viewBox="0 0 640 330" role="img" aria-label="Skyvelære som måler en aksel på ${komma(v)} millimeter"><circle class="staal" cx="${o + r}" cy="${106 + r}" r="${r}"/><circle class="staal2" cx="${o + r}" cy="${106 + r}" r="${r * .62}"/><path class="kryss" d="M${o + r - 9} ${106 + r}h18M${o + r} ${97 + r}v18"/>
    <rect class="skinne" x="30" y="50" width="600" height="42"/>${s}<path class="kjeft" d="M30 50h60v210l-14 34q-20 -20 -24 -60L30 120z"/>
    <path class="kjeft" d="M${x} 92h150v26h-92q-28 6 -32 116l-12 60L${x} 262z"/><rect class="hus" x="${x}" y="38" width="150" height="66" rx="5"/><rect class="skjerm" x="${x + 12}" y="48" width="126" height="44" rx="3"/>${tx(x + 104, 80, komma(v) + (Number.isInteger(v) ? ',0' : ''), 'tall', 'end')}${tx(x + 109, 80, 'mm', 'tmm', 'start')}</svg>`;
  },
  sone() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tallinje. Fra 19,8 til 20,2 millimeter er godkjent. Utenfor er ikke godkjent."><rect class="feilf" x="20" y="80" width="150" height="50"/><rect class="flate" x="170" y="80" width="300" height="50"/><rect class="feilf" x="470" y="80" width="150" height="50"/>${tx(95, 111, 'for liten', 'liten')}${tx(245, 111, 'godkjent', 'liten')}${tx(395, 111, 'godkjent', 'liten')}${tx(545, 111, 'for stor', 'liten')}<path class="kant" d="M170 66v78M470 66v78"/><path class="maal" d="M320 66v78"/>${tx(170, 30, 'Nedre grensemål', 'liten')}${tx(170, 54, '19,8 mm', 'mid')}${tx(320, 30, 'Basismål', 'liten')}${tx(320, 54, '20,0 mm', 'mid')}${tx(470, 30, 'Øvre grensemål', 'liten')}${tx(470, 54, '20,2 mm', 'mid')}<path class="pilr" d="M170 165h300"/><path class="kant" d="M170 158v14M470 158v14"/>${tx(320, 194, 'Total toleranse: 0,4 mm', 'mid')}</svg>`;
  }
};
const DEF = '<defs><marker id="p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="pilh" d="M0 0L10 5L0 10z"/></marker></defs>';
const tabell = t => `<table><caption>${t.navn}</caption><thead><tr>${t.topp.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${t.rader.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const regelside = d => `
  <p class="ingress">${d.hvorfor}</p>
  <div class="to"><section class="slik"><h3>Slik gjør du</h3><ol>${d.slik.map(s => `<li>${s}</li>`).join('')}</ol></section><figure>${FIG[d.fig]()}</figure></div>
  <section class="regel"><h3>${d.regelnavn}</h3><ul>${d.regel.map(s => `<li>${s}</li>`).join('')}</ul></section>
  ${d.tab ? `<div class="tab">${KAP.tabeller[d.tab].map(tabell).join('')}</div>` : ''}
  <div class="to eks">${d.eks.map((e, i) => `<section class="eksempel"><h3>Eksempel ${i + 1}</h3><p>${e.o}</p><h4>Løsning</h4>${e.l.map(l => `<p>${l}</p>`).join('')}</section>`).join('')}</div>
  <section class="husk"><h3>Husk</h3><p><s>${d.feil[0]}</s> Dette er feil. ${d.feil[1]}</p></section>`;
const kanjeg = (d, li) => `<section class="kan"><h3>Dette skal du kunne</h3><ul>${d.kan.map(li).join('')}</ul></section>`;
