// Nettsiden: menyen, regelsidene, oppgavene med sjekk av svar, og verkstedoppdraget.
{
const LAGER = '1py-tp', bok = 'abcdefgh'; let KAP; const $ = s => document.querySelector(s);
let L = {}; try { L = JSON.parse(localStorage.getItem(LAGER)) || {}; } catch { }
const lagre = () => { try { localStorage.setItem(LAGER, JSON.stringify(L)); } catch { } };
const tall = s => { const t = String(s).replace(/[\s\u00a0]/g, '').replace('−', '-').replace(',', '.'); return /^-?\d*\.?\d+$|^-?\d+\.$/.test(t) ? Number(t) : NaN; };
const trygg = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const alle = d => d.oppg.flatMap(o => o.sp.map((p, i) => ({ p, id: `o${o.nr}${bok[i]}` }))).filter(x => !x.p.aapen);
const klart = d => alle(d).filter(x => L[x.id]?.ok).length;

// Svar som 3/4 eller 1 3/4. Rett verdi på feil form får et hint i stedet for bare «feil».
function brok(p, s) {
  const les = t => { const m = String(t).trim().replace(/\s+/g, ' ').replace(/ ?\/ ?/, '/').match(/^(?:(\d+) )?(\d+)\/(\d+)$/); return m && +m[3] ? { h: +(m[1] || 0), t: +m[2], n: +m[3], v: +(m[1] || 0) + m[2] / m[3] } : null; };
  const x = les(s), f = les(p.a), lik = v => Math.abs(v - f.v) < 1e-9;
  if (!x) return lik(tall(s)) ? [0, 'Verdien stemmer, men skriv svaret som brøk.'] : [null, 'Skriv svaret som brøk, for eksempel 5/6.'];
  if (!lik(x.v)) return [0, 'Ikke ennå. Prøv en gang til, eller se på løsningen.'];
  if (x.h === f.h && x.t === f.t && x.n === f.n) return [1, 'Riktig.'];
  if (!!x.h !== !!f.h) return [0, f.h ? 'Verdien stemmer, men skriv svaret som blandet tall.' : 'Verdien stemmer, men skriv svaret som én brøk.'];
  return [0, 'Verdien stemmer, men brøken kan forkortes.'];
}
function vurder(p, s) {
  if (p.bf) return brok(p, s);
  if (p.v) return s === p.a ? [1, 'Riktig.'] : [0, 'Ikke ennå. Prøv en gang til, eller se på løsningen.'];
  const x = tall(s);
  if (Number.isNaN(x)) return [null, `Skriv bare tallet, for eksempel 12,5.${p.u ? ' Enheten står allerede.' : ''}`];
  const t = p.t ?? Math.max(Math.abs(p.a) * 5e-4, 1e-9);
  if (Math.abs(x - p.a) <= t + 1e-9) return [1, 'Riktig.'];
  if (x === -p.a) return [0, 'Tallet stemmer, men sjekk fortegnet.'];
  for (const k of [10, 100, 1000, 10000, 1e6]) {
    if (Math.abs(x / k - p.a) <= t) return [0, `Sifrene stemmer, men svaret er ${komma(k)} ganger for stort. Sjekk ${p.u ? 'enhetene' : 'kommaet'}.`];
    if (Math.abs(x * k - p.a) <= t) return [0, `Sifrene stemmer, men svaret er ${komma(k)} ganger for lite. Sjekk ${p.u ? 'enhetene' : 'kommaet'}.`];
  }
  if (Math.abs(x - p.a) <= Math.abs(p.a) * .02) return [0, 'Nesten. Sjekk avrundingen, og vent med å runde av til slutt.'];
  return [0, 'Ikke ennå. Se på stegene øverst, og prøv igjen.'];
}

function delspm(o, p, i) {
  const id = `o${o.nr}${bok[i]}`, m = L[id] || {}, q = `${bok[i]}) ${p.q}`;
  const felt = p.aapen ? `<textarea id="${id}">${trygg(m.s)}</textarea>`
    : p.v ? `<select id="${id}"><option value="">Velg</option>${p.v.map(v => `<option${m.s === v ? ' selected' : ''}>${v}</option>`).join('')}</select>`
    : `<input type="text" inputmode="${p.bf || p.a < 0 ? 'text' : 'decimal'}" autocomplete="off" id="${id}" value="${trygg(m.s)}"><span>${p.u}</span>`;
  return `<div class="sp" data-o="${o.nr}" data-i="${i}"><label for="${id}">${q}</label><div class="rad">${felt}${p.aapen ? '' : '<button class="kn" type="button" data-k="sjekk">Sjekk</button>'}<button class="kn lys" type="button" data-k="vis" aria-expanded="false">Vis løsning</button></div><p class="svar ${m.ok ? 'j' : ''}" role="status">${m.ok ? 'Riktig.' : ''}</p><div class="los" hidden>${p.aapen ? '' : `<b>${fasit(p)}</b><br>`}${p.l}</div></div>`;
}
const oppgaver = (d, n) => d.oppg.filter(o => o.nivaa === n).map(o => `<article class="oppg"><div><h3><b>${o.nr}</b>${o.tittel}</h3><p>${o.tekst}</p>${o.fig ? `<figure>${o.fig()}</figure>` : ''}</div><div>${o.sp.map((p, i) => delspm(o, p, i)).join('')}</div></article>`).join('');

const rad = (href, nr, navn, k, n, tekst) => `<a href="#${href}"><span class="nr">${nr}</span><span>${navn}</span><span${n ? ` class="bar"><i style="width:${k / n * 100}%"></i` : ""}></span><small>${tekst || `${k} av ${n} riktig`}</small></a>`;
const sum = (k, f) => k.deler.reduce((s, d) => s + f(d), 0);

function hjem() {
  $('#side').innerHTML = `<section class="helt"><div class="bred"><div><h1>Matematikk for verkstedet</h1><p>Les regelen, se et eksempel, og regn oppgaver på det nivået som passer deg. Du ser med en gang om svaret er riktig.</p><a class="kn" href="#kap-${KAPITLER[0].nr}">Start med kapittel ${KAPITLER[0].nr}</a></div>
    <div class="benk"><div id="laere"></div><label for="skyv">Akselen skal være (20,0 ± 0,5) mm. Dra for å endre den.</label><input type="range" id="skyv" min="18.5" max="21.5" step="0.1" value="20.3"><div class="dom" role="status" id="dom"></div></div></div></section>
    <div class="bred"><h2>Kapitlene</h2><div class="kort">${KAPITLER.map(k => rad(`kap-${k.nr}`, k.nr, k.navn, sum(k, klart), sum(k, d => alle(d).length))).join('')}</div><div class="neste"><a class="kn lys" href="pdf/hele-boka.pdf" target="_blank" rel="noopener">Hele boka som PDF</a></div></div>`;
  const vis = () => { const v = Number($('#skyv').value), ok = v >= 19.5 && v <= 20.5; $('#laere').innerHTML = FIG.laere(v); $('#dom').innerHTML = `<span>Grensemål: 19,5 mm og 20,5 mm</span><strong class="${ok ? 'j' : 'n'}">${ok ? 'Godkjent' : v < 19.5 ? 'For liten, ikke godkjent' : 'For stor, ikke godkjent'}</strong>`; };
  $('#skyv').oninput = vis; vis();
}

function kapside() {
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1><span class="nr">${KAP.nr}</span>${KAP.navn}</h1></div><p class="ingress">${KAP.intro}</p>
    <div class="kort">${KAP.deler.map(d => rad(d.id, d.nr, d.navn, klart(d), alle(d).length)).join('')}${rad(`oppdrag-${KAP.nr}`, '✓', KAP.oppdrag.navn, 0, 0, KAP.oppdrag.kort)}</div>
    <div class="neste"><a class="kn" href="#${KAP.deler[0].id}">Start med ${KAP.deler[0].nr}</a><a class="kn lys" href="pdf/kapittel-${KAP.nr}.pdf" target="_blank" rel="noopener">Kapittelet som PDF</a></div></div>`;
}

function delside(d) {
  const niv = L['niv' + d.id] || 1, i = KAP.deler.indexOf(d), neste = KAP.deler[i + 1];
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1><span class="nr">${d.nr}</span>${d.navn}</h1></div>${regelside(d)}<p>Flere regler og eksempler står i regelboka, ${d.rb}.</p>
    <h2>Oppgaver</h2><div class="niv" role="group" aria-label="${d.nivaer ? 'Velg del' : 'Velg nivå'}">${nivaaer(d).map((t, j) => `<button type="button" data-n="${j + 1}" aria-pressed="${j + 1 === niv}">${t}</button>`).join('')}</div><div id="liste">${oppgaver(d, niv)}</div>
    ${kanjeg(d, (k, j) => `<li><label><input type="checkbox" id="k${d.id}-${j}" ${L[`k${d.id}-${j}`] ? 'checked' : ''}>${k}</label></li>`)}
    <div class="neste"><a class="kn" href="#${neste ? neste.id : `oppdrag-${KAP.nr}`}">Neste: ${neste ? neste.navn : KAP.oppdrag.navn.split(':')[0]}</a><a class="kn lys" href="#kap-${KAP.nr}">Til kapittel ${KAP.nr}</a></div></div>`;
  $('.niv').onclick = e => { const n = +e.target.dataset?.n; if (!n) return; L['niv' + d.id] = n; lagre(); document.querySelectorAll('.niv button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === n)); $('#liste').innerHTML = oppgaver(d, n); };
}

// Rammen rundt oppdraget er lik i alle kapitler. Det elevene fyller inn, avhenger av typen.
function oppdrag() { ({ maaling, handel, blanding, skjema })[KAP.oppdrag.type](KAP.oppdrag); }

function handel(O) {
  const felt = [['v', 'Vare', 'text'], ['a', 'Antall', 'decimal'], ['p', 'Pris (kr)', 'decimal'], ['s', 'Overslag (kr)', 'decimal']], id = (f, i) => `h${f}${i}`;
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1>${O.navn}</h1></div><p class="ingress">${O.intro}</p><section class="slik"><h3>Slik gjør dere</h3><ol>${O.steg.map(s => `<li>${s}</li>`).join('')}</ol></section>
    <div class="handel">${[1, 2, 3, 4, 5].map(i => `<fieldset><legend>Vare ${i}</legend>${felt.map(([f, n, m]) => `<label for="${id(f, i)}">${n}<input type="text" inputmode="${m}" autocomplete="off" id="${id(f, i)}" value="${trygg(L[id(f, i)])}"></label>`).join('')}</fieldset>`).join('')}</div>
    <p>Regn ut selv først. Trykk på knappen når dere vil sjekke.</p><p style="margin-top:12px"><button class="kn" id="regn" type="button">Vis resultatet</button></p><div id="res" role="status"></div>
    <section class="husk" style="margin-top:24px"><h3>Snakk sammen</h3>${O.snakk.map(s => `<p>${s}</p>`).join('')}</section><div class="neste"><a class="kn lys" href="#kap-${KAP.nr}">Til kapittel ${KAP.nr}</a></div></div>`;
  $('#regn').onclick = () => {
    const kr = x => komma(Number(x.toFixed(2))) + ' kr';
    const r = [1, 2, 3, 4, 5].map(i => ({ navn: L[id('v', i)] || `Vare ${i}`, a: tall(L[id('a', i)] ?? ''), p: tall(L[id('p', i)] ?? ''), s: tall(L[id('s', i)] ?? '') })).filter(x => ![x.a, x.p, x.s].some(Number.isNaN));
    if (!r.length) { $('#res').innerHTML = '<p class="svar n">Fyll inn antall, pris og overslag for minst én vare.</p>'; return; }
    const N = r.reduce((s, x) => s + x.a * x.p, 0), S = r.reduce((s, x) => s + x.s, 0), D = Number((S - N).toFixed(2));
    $('#res').innerHTML = `<div class="rull"><table><thead><tr><th>Vare</th><th>Overslag</th><th>Nøyaktig</th></tr></thead><tbody>${r.map(x => `<tr><td>${trygg(x.navn)}</td><td>${kr(x.s)}</td><td>${kr(x.a * x.p)}</td></tr>`).join('')}<tr><td><b>Sum</b></td><td><b>${kr(S)}</b></td><td><b>${kr(N)}</b></td></tr></tbody></table></div><p class="svar">${D ? `Overslaget var ${kr(Math.abs(D))} for ${D > 0 ? 'høyt' : 'lavt'}.` : 'Overslaget traff nøyaktig.'}</p>`;
  };
}

function blanding(O) {
  const felt = [['n', 'Produkt', 'text'], ['s', 'Deler stoff', 'decimal'], ['v', 'Deler vann eller annet', 'decimal'], ['m', 'Ferdig blanding (L)', 'decimal'], ['l', 'Vårt svar, stoff (L)', 'decimal']], id = (f, i) => `b${f}${i}`;
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1>${O.navn}</h1></div><p class="ingress">${O.intro}</p><section class="slik"><h3>Slik gjør dere</h3><ol>${O.steg.map(s => `<li>${s}</li>`).join('')}</ol></section>
    <div class="handel fem">${[1, 2, 3].map(i => `<fieldset><legend>Blanding ${i}</legend>${felt.map(([f, n, m]) => `<label for="${id(f, i)}">${n}<input type="text" inputmode="${m}" autocomplete="off" id="${id(f, i)}" value="${trygg(L[id(f, i)])}"></label>`).join('')}</fieldset>`).join('')}</div>
    <p>Regn ut selv først. Trykk på knappen når dere vil sjekke.</p><p style="margin-top:12px"><button class="kn" id="regn" type="button">Sjekk svarene</button></p><div id="res" role="status"></div>
    <section class="husk" style="margin-top:24px"><h3>Snakk sammen</h3>${O.snakk.map(s => `<p>${s}</p>`).join('')}</section><div class="neste"><a class="kn lys" href="#kap-${KAP.nr}">Til kapittel ${KAP.nr}</a></div></div>`;
  $('#regn').onclick = () => {
    const r = [1, 2, 3].map(i => ({ navn: L[id('n', i)] || `Blanding ${i}`, ...Object.fromEntries(['s', 'v', 'm', 'l'].map(f => [f, tall(L[id(f, i)] ?? '')])) })).filter(x => x.s > 0 && x.v > 0 && x.m > 0 && !Number.isNaN(x.l));
    if (!r.length) { $('#res').innerHTML = '<p class="svar n">Fyll inn forholdet, mengden og svaret deres for minst én blanding.</p>'; return; }
    const liter = x => komma(Number(x.toFixed(3))) + ' L';
    $('#res').innerHTML = r.map(x => { const a = x.m * x.s / (x.s + x.v), ok = Math.abs(x.l - a) <= a * .02; return `<p class="svar ${ok ? 'j' : 'n'}">${trygg(x.navn)}: ${ok ? `Riktig. ${liter(a)} stoff og ${liter(x.m - a)} vann eller annet.` : Math.abs(x.l - x.m * x.s / x.v) <= a * .02 ? 'Ikke ennå. Husk å telle med alle delene når du finner én del.' : 'Ikke ennå. Finn først hvor mange deler det er til sammen.'}</p>`; }).join('');
  };
}

// Et skjema med noen felt per rad. O.regn får én rad og gir en setning, eller null hvis noe mangler.
function skjema(O) {
  const id = (f, i) => `x${KAP.nr}${f}${i}`, rader = [...Array(O.antall)].map((_, i) => i + 1);
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1>${O.navn}</h1></div><p class="ingress">${O.intro}</p><section class="slik"><h3>Slik gjør dere</h3><ol>${O.steg.map(s => `<li>${s}</li>`).join('')}</ol></section>
    <div class="handel" style="--felt:${O.felt.length}">${rader.map(i => `<fieldset><legend>${O.rad} ${i}</legend>${O.felt.map(([f, n, m]) => `<label for="${id(f, i)}">${n}<input type="text" inputmode="${m}" autocomplete="off" id="${id(f, i)}" value="${trygg(L[id(f, i)])}"></label>`).join('')}</fieldset>`).join('')}</div>
    <p>Regn ut selv først. Trykk på knappen når dere vil sjekke.</p><p style="margin-top:12px"><button class="kn" id="regn" type="button">Vis resultatet</button></p><div id="res" role="status"></div>
    <section class="husk" style="margin-top:24px"><h3>Snakk sammen</h3>${O.snakk.map(s => `<p>${s}</p>`).join('')}</section><div class="neste"><a class="kn lys" href="#kap-${KAP.nr}">Til kapittel ${KAP.nr}</a></div></div>`;
  $('#regn').onclick = () => {
    const svar = rader.map(i => { const x = Object.fromEntries(O.felt.map(([f, , m]) => [f, m === 'text' ? L[id(f, i)] : tall(L[id(f, i)] ?? '')])), t = O.regn(x); return t && `<p class="svar"><b>${trygg(x.a || `${O.rad} ${i}`)}:</b> ${t}</p>`; }).filter(Boolean);
    $('#res').innerHTML = svar.join('') || '<p class="svar n">Fyll ut alle feltene i minst én rad.</p>';
  };
}

function maaling(O) {
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1>${O.navn}</h1></div><p class="ingress">${O.intro}</p><section class="slik"><h3>Slik gjør dere</h3><ol>${O.steg.map(s => `<li>${s}</li>`).join('')}</ol></section>
    <div class="krav"><label for="basis">Basismål (mm)<input type="text" inputmode="decimal" id="basis" value="${trygg(L.basis)}"></label><label for="tol">Toleranse, ± (mm)<input type="text" inputmode="decimal" id="tol" value="${trygg(L.tol)}"></label></div>
    <div class="maal10">${[...Array(10)].map((_, i) => `<label for="m${i}">Del ${i + 1}<input type="text" inputmode="decimal" id="m${i}" value="${trygg(L['m' + i])}"></label>`).join('')}</div>
    <p>Regn ut selv først. Trykk på knappen når dere vil sjekke.</p><p style="margin-top:12px"><button class="kn" id="regn" type="button">Vis resultatet</button></p><div id="res" role="status"></div>
    <section class="husk" style="margin-top:24px"><h3>Snakk sammen</h3>${O.snakk.map(s => `<p>${s}</p>`).join('')}</section><div class="neste"><a class="kn lys" href="#kap-${KAP.nr}">Til kapittel ${KAP.nr}</a></div></div>`;
  $('#regn').onclick = () => {
    const b = tall(L.basis ?? ''), t = tall(L.tol ?? ''), m = [...Array(10)].map((_, i) => tall(L['m' + i] ?? '')).filter(x => !Number.isNaN(x));
    if (Number.isNaN(b) || !(t > 0) || m.length < 2) { $('#res').innerHTML = '<p class="svar n">Fyll inn basismål, toleranse og minst to målinger.</p>'; return; }
    const r = x => komma(Number(x.toFixed(3))), ned = b - t, opp = b + t, inne = x => x >= ned - 1e-9 && x <= opp + 1e-9, ok = m.filter(inne).length;
    const lo = Math.min(ned, ...m) - t / 2, hi = Math.max(opp, ...m) + t / 2, X = v => 30 + (v - lo) / (hi - lo) * 580, hoy = {};
    $('#res').innerHTML = `<div class="tallene"><span>Største: ${r(Math.max(...m))} mm</span><span>Minste: ${r(Math.min(...m))} mm</span><span>Gjennomsnitt: ${r(m.reduce((a, c) => a + c) / m.length)} mm</span><span>Godkjent: ${ok} av ${m.length}, ${r(Number((ok / m.length * 100).toFixed(1)))} %</span></div>
      <svg viewBox="0 0 640 230" role="img" aria-label="Målingene på en tallinje med grensemål"><rect class="flate" x="${X(ned)}" y="20" width="${X(opp) - X(ned)}" height="150"/><path class="kant" d="M${X(ned)} 20v150M${X(opp)} 20v150"/><path class="maal" d="M20 170h600"/>${m.map(v => { const k = Math.round(X(v) / 9); hoy[k] = (hoy[k] || 0) + 1; return `<circle cx="${X(v)}" cy="${170 - 11 * hoy[k]}" r="6" fill="var(${inne(v) ? '--dyp' : '--or'})"/>`; }).join('')}${tx(X(ned), 194, r(ned) + ' mm', 'liten')}${tx(X(opp), 194, r(opp) + ' mm', 'liten')}${tx(320, 220, 'Blått felt er godkjent. Oransje målinger er utenfor.', 'liten')}</svg>`;
  };
}

function rute() {
  const h = location.hash.slice(1);
  KAP = KAPITLER.find(k => [`kap-${k.nr}`, `oppdrag-${k.nr}`, ...k.deler.map(d => d.id)].includes(h));
  const d = KAP?.deler.find(x => x.id === h), punkter = KAP ? [[`kap-${KAP.nr}`, `Kapittel ${KAP.nr}`], ...KAP.deler.map(x => [x.id, `${x.nr} ${x.kort}`]), [`oppdrag-${KAP.nr}`, 'Oppdrag']] : KAPITLER.map(k => [`kap-${k.nr}`, `Kap. ${k.nr}`]);
  $('#meny').innerHTML = punkter.map(([i, t]) => `<a href="#${i}"${i === h ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  d ? delside(d) : !KAP ? hjem() : h.startsWith('oppdrag') ? oppdrag() : kapside();
  $('#meny [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  scrollTo(0, 0);
}
const spm = el => { const s = el.closest('.sp'), o = KAP.deler.flatMap(d => d.oppg).find(o => o.nr === +s.dataset.o); return [s, o.sp[+s.dataset.i]]; };
function sjekk(el) { const [s, p] = spm(el), f = s.querySelector('input,select'), ut = s.querySelector('.svar'); if (!f.value.trim()) { ut.className = 'svar n'; ut.textContent = 'Skriv et svar først.'; return; } const [ok, t] = vurder(p, f.value); ut.className = 'svar ' + (ok ? 'j' : 'n'); ut.textContent = t; if (ok !== null) { L[f.id] = { s: f.value, ok: !!ok }; lagre(); } }
$('#side').addEventListener('click', e => { const k = e.target.dataset?.k; if (k === 'sjekk') sjekk(e.target); if (k === 'vis') { const b = e.target.closest('.sp').querySelector('.los'); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Vis løsning' : 'Skjul løsning'; e.target.setAttribute('aria-expanded', !b.hidden); } });
$('#side').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.sp input')) sjekk(e.target); });
$('#side').addEventListener('input', e => { const f = e.target; if (f.type === 'checkbox') L[f.id] = f.checked; else if (/^o\d/.test(f.id)) { L[f.id] = { s: f.value, ok: false }; const u = f.closest('.sp').querySelector('.svar'); u.textContent = ''; } else if (/^(m\d|basis|tol|[hb][vapsnml]\d|x\d[a-z]\d+)$/.test(f.id)) L[f.id] = f.value; else return; lagre(); });
let klar = 0; $('#nullstill').onclick = e => { if (!klar) { klar = 1; e.target.textContent = 'Trykk en gang til for å slette alt'; setTimeout(() => { klar = 0; e.target.textContent = 'Slett svarene mine'; }, 4000); return; } L = {}; lagre(); klar = 0; e.target.textContent = 'Svarene er slettet'; rute(); };
addEventListener('hashchange', rute); rute();
}
