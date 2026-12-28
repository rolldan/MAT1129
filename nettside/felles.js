// Felles for alle kapitlene. Hvert kapittel ligger i sin egen fil og meldes inn med kapittel({...}).
// Oppgave: [nivå, tittel, tekst, [deloppgaver], figur (valgfri funksjon som gir svg)]
// Deloppgave: [spørsmål, svar, enhet, løsning, {t: slingring, v: valg, bf: svaret er en brøk, aapen: true}]
const br = (o, u) => `<span class="br"><span>${o}</span><span>${u}</span></span>`;
const JN = { v: ['Ja', 'Nei'] };
// En del kan ha egne overskrifter i stedet for de tre nivåene: nivaer: ['Del 1', 'Del 2']
const nivaaer = d => d.nivaer || ['Nivå 1: Start', 'Nivå 2: Videre', 'Nivå 3: Utfordring'];
const KAPITLER = [];
// Hardt mellomrom mellom tall og enhet, i forhold som 1 : 4 og i tall som 10 000, så de aldri havner på hver sin linje
const fast = x => typeof x === 'string' ? x.replace(/(\d) (?=(?:[mcdk]?m[²³]?|[kmµ]?g|tonn|[mcd]?L|kr|min|s|bar|timer|tommer|%|‰|µm|°[CF]|kWh|k?W|k?Pa|kN|[VAΩN]|r\/min)(?![a-zæøå]))/g, '$1\u00a0').replace(/(\d) : (?=\d)/g, '$1\u00a0:\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0') : Array.isArray(x) ? x.map(fast) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'id' ? v : fast(v)])) : x;
// Oppgavene nummereres fra 1 i kapittel 0, fra 101 i kapittel 1, fra 201 i kapittel 2 og så videre.
function kapittel(k) {
  k = fast(k); let n = k.nr * 100;
  k.deler.forEach(d => {
    d.tabeller = d.tab ? k.tabeller[d.tab] : null;
    d.oppg = d.oppg.map(([nivaa, tittel, tekst, sp, fig]) => ({ nr: ++n, nivaa, tittel, tekst, fig, sp: sp.map(([q, a, u, l, o]) => ({ q, a, u, l, ...o })) }));
  });
  KAPITLER.push(k);
}
const komma = x => { const [h, d] = String(Math.abs(x)).split('.'); return (x < 0 ? '−' : '') + (h.length > 4 ? h.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : h) + (d ? ',' + d : ''); };
// '3/4' og '1 3/4' vises som brøk med brøkstrek
const visBrok = s => s.replace(/^(?:(\d+) )?(\d+)\/(\d+)$/, (_, h, t, n) => (h || '') + br(t, n));
const fasit = p => p.aapen ? p.l : p.bf ? visBrok(p.a) : typeof p.a === 'number' ? komma(p.a) + (p.u === '°' ? '°' : p.u ? '\u00a0' + p.u : '') : p.a;
