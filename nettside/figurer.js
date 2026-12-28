// Figurer og regelsider. Brukes både av nettsiden og av trykkutgaven.
const tx = (x, y, t, k = '', a = 'middle') => `<text x="${x}" y="${y}" class="${k}" text-anchor="${a}">${t}</text>`;
const FIG = {
  rekke() {
    const k = (x, w, t) => `<path class="pilr" d="M${x} 62v12h${w}v-12M${x + w / 2} 74v14"/>` + tx(x + w / 2, 116, t, 'stor');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="4 ganger 2,5 pluss 3 ganger 1,2. Gangestykkene regnes først og blir 10 og 3,6. Summen er 13,6.">${tx(180, 48, '4 · 2,5', 'stor')}${tx(320, 48, '+', 'stor')}${tx(460, 48, '3 · 1,2', 'stor')}${k(120, 120, '10')}${tx(320, 116, '+', 'stor')}${k(400, 120, '3,6')}<path class="pil" d="M160 130v12h320v-12M320 142v16"/>${tx(320, 192, '13,6', 'stor')}${tx(20, 76, 'Først', 'aks', 'start')}${tx(20, 146, 'Så', 'aks', 'start')}</svg>`;
  },
  grader() {
    const X = v => 320 + v * 24; let s = '';
    for (let i = -12; i <= 12; i++) s += `<path class="maal" d="M${X(i)} ${i % 5 ? 112 : 106}v${i % 5 ? 12 : 24}"/>` + (i % 5 ? '' : tx(X(i), 154, String(i).replace('-', '−'), 'mid'));
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tallinje fra minus 12 til 12. Avstanden fra minus 9 til 6 er 15."><rect class="flate" x="${X(-9)}" y="96" width="216" height="44"/><rect class="feilf" x="${X(0)}" y="96" width="144" height="44"/><path class="maal" d="M20 118h600"/>${s}<path class="kant" d="M${X(-9)} 60v80M${X(6)} 60v80"/><path class="pilr" d="M${X(-9)} 66h360"/>${tx(X(-1.5), 50, '9 + 6 = 15', 'stor')}${tx(X(-9), 48, '−9', 'aks')}${tx(X(6), 48, '6', 'aks')}${tx(24, 192, 'Negative tall', 'liten', 'start')}${tx(616, 192, 'Positive tall', 'liten', 'end')}</svg>`;
  },
  brok() {
    const rad = (y, n, k) => [...Array(n)].map((_, i) => `<rect class="${i < k ? 'flate' : 'flate2'}" x="${130 + i * 480 / n}" y="${y}" width="${480 / n}" height="56"/><path class="ramme" d="M${130 + i * 480 / n} ${y}h${480 / n}v56h-${480 / n}z"/>`).join(''), b = (y, t, n) => tx(66, y + 22, t, 'stor') + `<path class="ramme" d="M46 ${y + 30}h40"/>` + tx(66, y + 56, n, 'stor');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tre firedeler dekker like mye som seks åttedeler.">${rad(18, 4, 3)}${rad(110, 8, 6)}${b(14, 3, 4)}${b(106, 6, 8)}<path class="kant" d="M490 8v168"/>${tx(370, 200, 'Tre firedeler er like mye som seks åttedeler', 'liten')}</svg>`;
  },
  blanding() {
    let s = ''; for (let i = 0; i < 4; i++) { const x = 60 + i * 130; s += `<rect class="${i ? 'flate' : 'aksf'}" x="${x}" y="56" width="130" height="64"/><path class="ramme" d="M${x} 56h130v64h-130z"/>` + tx(x + 65, 96, '2 L', i ? 'mid' : 'mid hvit'); }
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Åtte liter delt i fire like deler på 2 liter. Én del er konsentrat, og tre deler er vann.">${s}${tx(125, 40, '1 del konsentrat', 'liten')}${tx(385, 40, '3 deler vann', 'liten')}<path class="maal" d="M60 136v14M580 136v14M60 143h520"/>${tx(320, 176, '4 deler = 8 L', 'mid')}</svg>`;
  },
  veien() {
    const b = (x, o, u) => `<rect class="flate" x="${x}" y="66" width="140" height="84"/><rect class="ramme" x="${x}" y="66" width="140" height="84"/>` + tx(x + 70, 100, o, 'stor') + tx(x + 70, 134, u, 'mid'), p = (x, t) => `<path class="pil" d="M${x} 108h74" marker-end="url(#p1)"/>` + tx(x + 37, 92, t, 'aks');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="5 meter koster 140 kroner. Del på 5: 1 meter koster 28 kroner. Gang med 8: 8 meter koster 224 kroner.">${DEF}${b(20, '5 m', '140 kr')}${p(168, ': 5')}${b(250, '1 m', '28 kr')}${p(398, '· 8')}${b(480, '8 m', '224 kr')}${tx(320, 186, 'Finn 1 først', 'liten')}</svg>`;
  },
  prosent() {
    const X = p => 50 + p * 5.4; let s = ''; for (const p of [0, 25, 50, 75, 100]) s += `<path class="maal" d="M${X(p)} 60v78"/>` + tx(X(p), 48, p + ' %', 'liten') + tx(X(p), 164, p * 8 + ' kr', 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="800 kroner er 100 prosent. 25 prosent av 800 kroner er 200 kroner."><rect class="flate2" x="50" y="70" width="540" height="58"/><rect class="aksf" x="50" y="70" width="135" height="58"/>${s}${tx(117, 106, '200 kr', 'mid hvit')}${tx(320, 198, '25 % av 800 kr = 0,25 · 800 kr = 200 kr', 'mid')}</svg>`;
  },
  endring() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="800 kroner minus 25 prosent er 600 kroner. Vekstfaktoren er 0,75."><rect class="flate" x="130" y="30" width="440" height="48"/>${tx(350, 62, '800 kr = 100 %', 'mid')}<rect class="flate" x="130" y="100" width="330" height="48"/><rect class="feilf" x="460" y="100" width="110" height="48"/><path class="ramme" d="M130 100h440v48h-440zM460 100v48M130 30h440v48h-440z"/>${tx(295, 132, '600 kr = 75 %', 'mid')}${tx(515, 132, '−25 %', 'mid')}${tx(116, 62, 'Før', 'aks', 'end')}${tx(116, 132, 'Etter', 'aks', 'end')}${tx(350, 188, '800 kr · 0,75 = 600 kr', 'mid')}</svg>`;
  },
  rund() {
    const X = i => 60 + i * 52; let s = '';
    for (let i = 0; i <= 10; i++) s += `<path class="maal" d="M${X(i)} ${i % 10 ? 112 : 102}v${i % 10 ? 16 : 36}"/>` + tx(X(i), 162, i % 10 ? i : i ? '17,9' : '17,8', i % 10 ? 'liten' : 'mid');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tallinje fra 17,8 til 17,9. 17,86 ligger nærmest 17,9 og rundes opp."><rect class="flate2" x="${X(0)}" y="94" width="${52 * 4.5}" height="52"/><rect class="flate" x="${X(4.5)}" y="94" width="${52 * 5.5}" height="52"/><path class="maal" d="M${X(0)} 120h520"/>${s}<circle class="aksf" cx="${X(6)}" cy="120" r="9"/>${DEF}<path class="pil" d="M${X(6)} 104V72H${X(10)}v20" marker-end="url(#p1)"/>${tx(X(6), 54, '17,86', 'stor')}${tx(X(2), 196, '0 til 4: rund ned', 'liten')}${tx(X(7.5), 196, '5 til 9: rund opp', 'liten')}</svg>`;
  },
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
  ${d.tab ? `<div class="tab">${d.tabeller.map(tabell).join('')}</div>` : ''}
  <div class="to eks">${d.eks.map((e, i) => `<section class="eksempel"><h3>Eksempel ${i + 1}</h3><p>${e.o}</p><h4>Løsning</h4>${e.l.map(l => `<p>${l}</p>`).join('')}</section>`).join('')}</div>
  <section class="husk"><h3>Husk</h3><p><s>${d.feil[0]}</s> Dette er feil. ${d.feil[1]}</p></section>`;
const kanjeg = (d, li) => `<section class="kan"><h3>Dette skal du kunne</h3><ul>${d.kan.map(li).join('')}</ul></section>`;
