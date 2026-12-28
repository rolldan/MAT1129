// Figurer og regelsider. Brukes både av nettsiden og av trykkutgaven.
const tx = (x, y, t, k = '', a = 'middle') => `<text x="${x}" y="${y}" class="${k}" text-anchor="${a}">${t}</text>`;
const FIG = {
  vekt() {
    const b = (x, y, t, k, w = 44) => `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="34"/><rect class="ramme" x="${x}" y="${y}" width="${w}" height="34"/>` + tx(x + w / 2, y + 24, t, k === 'aksf' ? 'mid hvit' : 'mid');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Vekt i balanse. På venstre side ligger to x og tallet 5. På høyre side ligger 11. Begge sider er like."><path class="kant" d="M100 122h440M320 122v60M270 182h100"/>${b(130, 88, 'x', 'aksf')}${b(178, 88, 'x', 'aksf')}${b(226, 88, '5', 'flate')}${b(400, 88, '11', 'flate', 100)}${tx(320, 34, '2x + 5 = 11', 'stor')}${tx(320, 64, 'Ta bort 5 på begge sider: 2x = 6, så x = 3', 'liten')}${tx(320, 80, '', 'liten')}</svg>`;
  },
  snu() {
    const b = (x, o) => `<rect class="flate" x="${x}" y="60" width="160" height="72"/><rect class="ramme" x="${x}" y="60" width="160" height="72"/>` + o;
    const f = (x, l, o, u) => tx(x + 52, 104, l, 'stor') + tx(x + 112, 88, o, 'stor') + `<path class="ramme" d="M${x + 92} 97h40"/>` + tx(x + 112, 122, u, 'stor');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Formelen s er lik v ganger t. Del med t: v er lik s delt på t. Del med v: t er lik s delt på v.">${DEF}${b(240, tx(320, 106, 's = v · t', 'stor'))}${b(20, f(20, 'v =', 's', 't'))}${b(460, f(460, 't =', 's', 'v'))}<path class="pil" d="M234 96h-44" marker-end="url(#p1)"/><path class="pil" d="M406 96h44" marker-end="url(#p1)"/>${tx(212, 50, 'del med t', 'aks')}${tx(430, 50, 'del med v', 'aks')}${tx(320, 176, 'Gjør det samme på begge sider', 'liten')}</svg>`;
  },
  bremse() {
    const r = (y, v, s) => tx(110, y + 26, v + ' km/h', 'mid', 'end') + `<rect class="flate" x="130" y="${y}" width="${s * 8}" height="38"/><path class="kant" d="M130 ${y}v38"/>` + tx(130 + s * 8 + 10, y + 26, s + ' m', 'mid', 'start');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Bremselengde på tørr vei: 40 kilometer i timen gir 8 meter, 60 gir 18 meter, 80 gir 32 meter og 100 gir 50 meter.">${tx(130, 22, 'Bremselengde på tørr vei', 'liten', 'start')}${r(34, 40, 8)}${r(78, 60, 18)}${r(122, 80, 32)}${r(166, 100, 50)}</svg>`;
  },
  konus() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Konus med stor diameter D, liten diameter d, lengde L og innstillingsvinkel alfa."><rect class="flate3" x="70" y="30" width="70" height="120"/><path class="flate" d="M140 40L460 62v56L140 140z"/><path class="ramme" d="M70 30h70v120h-70zM140 40L460 62v56L140 140z"/><path class="tynn" d="M50 90h470"/><path class="maal" stroke-dasharray="10 5" d="M50 90h470"/><path class="pil" d="M172 43v94M440 61v58"/><path class="pilr" d="M140 172h320"/><path class="maal" d="M140 150v30M460 126v54M140 40h330"/>${tx(186, 82, 'D', 'mid', 'start')}${tx(430, 84, 'd', 'mid', 'end')}${tx(300, 198, 'L', 'mid')}${tx(478, 56, 'α', 'mid', 'start')}</svg>`;
  },
  dreie() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Et rundt emne med diameter d roterer med n omdreininger per minutt mot et skjær. Skjærehastigheten er farten i ytterkanten.">${DEF}<circle class="flate" cx="250" cy="105" r="78"/><circle class="ramme" cx="250" cy="105" r="78"/><circle class="aksf" cx="250" cy="105" r="5"/><path class="pilr" d="M172 105h156"/>${tx(222, 96, 'd', 'mid')}<path class="pil" d="M205 60A64 64 0 0 1 298 63" marker-end="url(#p1)"/>${tx(250, 74, 'n', 'mid')}<path class="flate3" d="M328 105l26 -12h110v40H344z"/><path class="ramme" d="M328 105l26 -12h110v40H344z"/>${tx(410, 119, 'skjær', 'liten')}<path class="pil" d="M334 86V26" marker-end="url(#p1)" transform="rotate(180 334 56)"/>${tx(348, 48, 'vc, farten i ytterkanten', 'aks', 'start')}</svg>`;
  },
  jekk() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Hydraulisk jekk. En liten kraft på det lille stempelet gir samme trykk under det store stempelet og en stor kraft opp.">${DEF}<path class="flate" d="M150 84h50v66h180v-66h150v110H150z"/><path class="ramme" d="M150 50v144h380V50M200 50v100h180V50"/><rect class="flate3" x="150" y="70" width="50" height="14"/><rect class="ramme" x="150" y="70" width="50" height="14"/><rect class="flate3" x="380" y="70" width="150" height="14"/><rect class="ramme" x="380" y="70" width="150" height="14"/><path class="pil" d="M175 16v44" marker-end="url(#p1)"/><path class="pil" d="M455 62V14" marker-end="url(#p1)"/>${tx(188, 34, '300 N', 'mid', 'start')}${tx(470, 38, '6000 N', 'mid', 'start')}${tx(175, 122, '5 cm²', 'liten')}${tx(455, 122, '100 cm²', 'liten')}${tx(290, 178, 'samme trykk overalt', 'liten')}</svg>`;
  },
  gir() {
    const h = (cx, cy, r, z, k, o = 0) => { let d = ''; for (let i = 0; i < z; i++) { const a = (i + o) / z * 2 * Math.PI, s = 2 * Math.PI / z, q = (R, v) => `${(cx + R * Math.cos(a + v * s)).toFixed(1)} ${(cy + R * Math.sin(a + v * s)).toFixed(1)}`; d += `${i ? 'L' : 'M'}${q(r - 7, -.3)}L${q(r + 6, -.16)}L${q(r + 6, .16)}L${q(r - 7, .3)}`; } return `<path class="${k}" d="${d}z"/><path class="ramme" d="${d}z"/><circle class="aksf" cx="${cx}" cy="${cy}" r="6"/>`; };
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Et lite tannhjul med 12 tenner driver et stort tannhjul med 24 tenner. Det store går halvparten så fort.">${h(180, 105, 45, 12, 'flate2')}${h(315, 105, 90, 24, 'flate', .5)}${tx(180, 40, 'z₁ = 12', 'mid')}${tx(180, 134, 'n₁', 'mid')}${tx(315, 78, 'z₂ = 24', 'mid')}${tx(315, 140, 'n₂', 'mid')}${tx(432, 82, 'n₁ · z₁ = n₂ · z₂', 'mid', 'start')}${tx(432, 116, 'Dobbelt så mange tenner', 'liten', 'start')}${tx(432, 138, 'gir halvt turtall', 'liten', 'start')}</svg>`;
  },
  brakett() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Plate på 120 millimeter ganger 80 millimeter med et rundt hull på 40 millimeter."><rect class="flate" x="200" y="20" width="210" height="140"/><circle class="hvitf" cx="305" cy="90" r="35"/><path class="ramme" d="M200 20h210v140h-210z"/><circle class="ramme" cx="305" cy="90" r="35"/><path class="tynn" d="M255 90h100M305 40v100"/><path class="pilr" d="M200 180h210M430 20v140M282 117L328 63"/><path class="maal" d="M200 172v16M410 172v16M422 20h16M422 160h16"/>${tx(305, 204, '120 mm', 'mid')}${tx(450, 97, '80 mm', 'mid', 'start')}${tx(334, 56, 'Ø 40', 'aks', 'start')}</svg>`;
  },
  omkrets() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Rektangel med lengde l og bredde b. Sirkel med radius r og diameter d."><rect class="flate" x="50" y="30" width="230" height="110"/><rect class="kant" fill="none" x="50" y="30" width="230" height="110"/>${tx(165, 22, 'l', 'mid')}${tx(294, 92, 'b', 'mid', 'start')}${tx(165, 178, 'O = 2 · l + 2 · b', 'mid')}<circle class="flate" cx="470" cy="85" r="62"/><circle class="kant" fill="none" cx="470" cy="85" r="62"/><path class="pil" d="M408 85h124"/><path class="pilr" d="M470 85l44 -44"/><circle class="aksf" cx="470" cy="85" r="4"/>${tx(450, 106, 'd', 'mid')}${tx(486, 58, 'r', 'aks', 'end')}${tx(470, 178, 'O = π · d', 'mid')}</svg>`;
  },
  arealer() {
    const h = (x, y, l) => `<path class="pilr" stroke-dasharray="5 4" d="M${x} ${y}v${l}"/>`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Trekant med grunnlinje g og høyde h. Parallellogram med g og h. Trapes med parallelle sider a og b og høyde h. Sirkel med radius r."><path class="flate" d="M20 140h140l-50 -100z"/><path class="ramme" d="M20 140h140l-50 -100z"/>${h(110, 40, 100)}${tx(100, 106, 'h', 'aks', 'end')}${tx(90, 164, 'g', 'mid')}<path class="flate" d="M190 140h110l35 -90h-110z"/><path class="ramme" d="M190 140h110l35 -90h-110z"/>${h(250, 50, 90)}${tx(262, 102, 'h', 'aks', 'start')}${tx(245, 164, 'g', 'mid')}<path class="flate" d="M355 140h130l-30 -90h-65z"/><path class="ramme" d="M355 140h130l-30 -90h-65z"/>${h(420, 50, 90)}${tx(432, 102, 'h', 'aks', 'start')}${tx(420, 164, 'a', 'mid')}${tx(422, 40, 'b', 'mid')}<circle class="flate" cx="568" cy="92" r="50"/><circle class="ramme" cx="568" cy="92" r="50"/><path class="pilr" d="M568 92h50"/>${tx(592, 84, 'r', 'aks')}${tx(90, 196, 'Trekant', 'liten')}${tx(258, 196, 'Parallellogram', 'liten')}${tx(420, 196, 'Trapes', 'liten')}${tx(568, 196, 'Sirkel', 'liten')}</svg>`;
  },
  pytagoras() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Rettvinklet trekant med kateter 4 meter og 3 meter og hypotenus 5 meter."><path class="flate" d="M70 170h180V35z"/><path class="ramme" d="M70 170h180V35z"/><path class="kant" d="M70 170L250 35"/><path class="maal" d="M230 170v-20h20"/>${tx(160, 196, 'katet, 4 m', 'mid')}${tx(262, 108, 'katet, 3 m', 'mid', 'start')}${tx(148, 82, 'hypotenus, c', 'aks', 'end')}${tx(400, 60, 'c² = 4² + 3²', 'mid', 'start')}${tx(400, 100, 'c² = 25', 'mid', 'start')}${tx(400, 146, 'c = 5 m', 'stor', 'start')}</svg>`;
  },
  vinkler() {
    const P = [...Array(6)].map((_, i) => [480 + 84 * Math.cos(Math.PI / 3 * i), 92 + 84 * Math.sin(Math.PI / 3 * i)]), d = P.map(p => p.map(v => +v.toFixed(1)).join(' '));
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Trekant med vinklene 43, 55 og 82 grader. En sekskant er delt i fire trekanter."><path class="flate" d="M40 160h230l-90 -130z"/><path class="ramme" d="M40 160h230l-90 -130z"/>${tx(94, 150, '43°', 'mid')}${tx(224, 150, '55°', 'mid')}${tx(176, 76, '82°', 'mid')}${tx(155, 194, '43° + 55° + 82° = 180°', 'mid')}<path class="flate" d="M${d.join('L')}z"/><path class="ramme" d="M${d.join('L')}z"/><path class="pilr" stroke-dasharray="6 4" d="M${d[3]}L${d[5]}M${d[3]}L${d[0]}M${d[3]}L${d[1]}"/>${tx(480, 204, '4 · 180° = 720°', 'mid')}</svg>`;
  },
  volum() {
    const X = 40, Y = 72, w = 130, h = 80, d = 36;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Boks med lengde l, bredde b og høyde h. Sylinder med radius r og høyde h. Kjegle med radius r og høyde h."><path class="flate2" d="M${X} ${Y}l${d} -${d}h${w}l-${d} ${d}z"/><path class="flate3" d="M${X + w} ${Y}l${d} -${d}v${h}l-${d} ${d}z"/><rect class="flate" x="${X}" y="${Y}" width="${w}" height="${h}"/><path class="ramme" d="M${X} ${Y}h${w}v${h}h-${w}zM${X} ${Y}l${d} -${d}h${w}v${h}l-${d} ${d}M${X + w} ${Y}l${d} -${d}"/>${tx(105, 172, 'l', 'mid')}${tx(196, 146, 'b', 'mid', 'start')}${tx(214, 82, 'h', 'mid', 'start')}
    <path class="flate" d="M280 45v90a55 17 0 0 0 110 0v-90z"/><path class="ramme" d="M280 45v90a55 17 0 0 0 110 0v-90"/><ellipse class="flate2" cx="335" cy="45" rx="55" ry="17"/><ellipse class="ramme" cx="335" cy="45" rx="55" ry="17"/><path class="pilr" d="M335 45h55"/>${tx(360, 40, 'r', 'aks')}${tx(402, 96, 'h', 'mid', 'start')}
    <path class="flate" d="M465 135a60 18 0 0 0 120 0L525 30z"/><path class="ramme" d="M465 135a60 18 0 0 0 120 0L525 30z"/><path class="tynn" d="M465 135a60 18 0 0 1 120 0"/><path class="pilr" stroke-dasharray="5 4" d="M525 30v105h60"/>${tx(515, 100, 'h', 'aks', 'end')}${tx(552, 128, 'r', 'aks')}${tx(110, 200, 'Boks', 'liten')}${tx(335, 200, 'Sylinder', 'liten')}${tx(525, 200, 'Kjegle', 'liten')}</svg>`;
  },
  formlik() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="To formlike plater. Den lille er 20 ganger 12 centimeter. Den store er 50 ganger 30 centimeter. Skaleringsfaktoren er 2,5.">${DEF}<rect class="flate" x="60" y="82" width="100" height="60"/><rect class="ramme" x="60" y="82" width="100" height="60"/>${tx(110, 168, '20 cm', 'mid')}${tx(50, 118, '12 cm', 'liten', 'end')}<path class="pil" d="M190 112h100" marker-end="url(#p1)"/>${tx(240, 96, '· 2,5', 'aks')}<rect class="flate" x="320" y="16" width="250" height="150"/><rect class="ramme" x="320" y="16" width="250" height="150"/>${tx(445, 194, '50 cm', 'mid')}${tx(580, 98, '30 cm', 'liten', 'start')}</svg>`;
  },
  dekk() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Hjul sett fra siden. Diameteren er felgen pluss to sidehøyder."><circle class="dekkf" cx="140" cy="105" r="98"/><circle class="flate2" cx="140" cy="105" r="63"/><circle class="ramme" cx="140" cy="105" r="63"/><circle class="aksf" cx="140" cy="105" r="8"/><path class="pil" d="M77 105h126"/>${tx(140, 90, 'felg', 'aks')}<path class="maal" d="M140 7h180M140 42h120M140 168h120M140 203h180"/><path class="pilr" d="M250 7v35M250 168v35"/><path class="pil" d="M310 7v196"/>${tx(262, 32, 'h', 'mid', 'start')}${tx(262, 194, 'h', 'mid', 'start')}${tx(322, 112, 'D', 'stor', 'start')}${tx(385, 60, 'D = felg + 2 · h', 'mid', 'start')}${tx(385, 118, '205/55 R16', 'stor', 'start')}${tx(385, 150, 'bredde 205 mm', 'liten', 'start')}${tx(385, 174, 'profil 55 %, felg 16 tommer', 'liten', 'start')}</svg>`;
  },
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
