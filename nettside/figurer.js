// Figurer og regelsider. Brukes både av nettsiden og av trykkutgaven.
const tx = (x, y, t, k = '', a = 'middle') => `<text x="${x}" y="${y}" class="${k}" text-anchor="${a}">${t}</text>`;
const FIG = {
  prosjekt() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Fire faser: planlegg, regn, lag og kontroller. Etter kontrollen kan dere gå tilbake og forbedre.">${DEF}${['Planlegg', 'Regn', 'Lag', 'Kontroller'].map((t, i) => { const x = 10 + i * 160; return `<rect class="flate" x="${x}" y="40" width="130" height="70"/><rect class="ramme" x="${x}" y="40" width="130" height="70"/>${tx(x + 65, 83, t, 'mid')}${i < 3 ? `<path class="pil" d="M${x + 132} 75h24" marker-end="url(#p1)"/>` : ''}`; }).join('')}<path class="pil" d="M555 114v40H75v-36" marker-end="url(#p1)"/>${tx(315, 184, 'Forbedre', 'aks')}</svg>`;
  },
  litermaal() {
    const s = (cx, y, r, h, ry) => `<path class="flate" d="M${cx - r} ${y}v${h}a${r} ${ry} 0 0 0 ${2 * r} 0v-${h}z"/><path class="ramme" d="M${cx - r} ${y}v${h}a${r} ${ry} 0 0 0 ${2 * r} 0v-${h}"/><ellipse class="flate2" cx="${cx}" cy="${y}" rx="${r}" ry="${ry}"/><ellipse class="ramme" cx="${cx}" cy="${y}" rx="${r}" ry="${ry}"/>`; let m = '';
    for (let i = 1; i < 10; i++) m += `<path class="maal" d="M155 ${162 - i * 13}h${i % 5 ? 20 : 34}"/>`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Sylinder som rommer 1 liter, med målestreker. Ved siden av står en modell i målestokk 1 til 2.">${s(210, 32, 55, 130, 14)}${m}${tx(198, 102, '5 dL', 'liten', 'start')}<path class="pilr" d="M285 32v130"/>${tx(296, 102, 'h = ?', 'mid', 'start')}${tx(210, 200, 'd = 100 mm, 1 L', 'mid')}${s(460, 97, 27.5, 65, 7)}<path class="pilr" d="M500 97v65"/>${tx(511, 136, 'halve høyden', 'liten', 'start')}${tx(460, 200, 'modell 1 : 2', 'mid')}</svg>`;
  },
  pakke() {
    const X = 60, Y = 70, w = 180, h = 72, d = 50;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Eske på 20 ganger 15 ganger 8 centimeter med bånd på langs og på tvers. Ved siden av ligger papiret på 48 ganger 32 centimeter."><path class="flate2" d="M${X} ${Y}l${d} -${d}h${w}l-${d} ${d}z"/><path class="flate3" d="M${X + w} ${Y}l${d} -${d}v${h}l-${d} ${d}z"/><rect class="flate" x="${X}" y="${Y}" width="${w}" height="${h}"/><path class="baand" d="M${X + w / 2} ${Y + h}V${Y}l${d} -${d}M${X + d / 2} ${Y - d / 2}h${w}v${h}"/><path class="ramme" d="M${X} ${Y}h${w}v${h}h-${w}zM${X} ${Y}l${d} -${d}h${w}v${h}l-${d} ${d}M${X + w} ${Y}l${d} -${d}"/><path class="baand" d="M${X + w / 2 + d / 2} ${Y - d / 2}c-44 -40 -56 6 0 0c56 6 44 -40 0 0"/>${tx(X + w / 2, 168, '20 cm', 'mid')}${tx(X + w + 34, 138, '15 cm', 'mid', 'start')}${tx(X - 8, 112, '8 cm', 'mid', 'end')}<rect class="flate2" x="400" y="24" width="210" height="140"/><rect class="ramme" x="400" y="24" width="210" height="140"/><path class="pilr" stroke-dasharray="6 4" d="M400 50h210M400 138h210M465 24v140M500 24v140M566 24v140M601 24v140"/>${tx(505, 100, 'papir', 'mid')}${tx(505, 188, '48 cm · 32 cm', 'mid')}</svg>`;
  },
  utbrett() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Utbrettet kasse. Bunnen er 300 ganger 200 millimeter, og sidene er 80 millimeter høye. Fire kvadrater er klippet bort i hjørnene."><path class="flate" d="M212 10h150v40h40v100h-40v40h-150v-40h-40v-100h40z"/><rect class="flate2" x="212" y="50" width="150" height="100"/><path class="ramme" d="M212 10h150v40h40v100h-40v40h-150v-40h-40v-100h40z"/><path class="pilr" stroke-dasharray="6 4" d="M212 50h150v100h-150z"/><path class="tynn2" d="M172 10h40v40h-40zM362 10h40v40h-40zM172 150h40v40h-40zM362 150h40v40h-40z"/>${tx(287, 96, 'bunn', 'mid')}${tx(287, 122, '300 · 200', 'liten')}${tx(287, 36, '80', 'liten')}${tx(420, 36, 'klippes bort', 'liten', 'start')}${tx(420, 106, 'brettelinjer er stiplet', 'aks', 'start')}${tx(420, 178, 'mål i mm', 'liten', 'start')}</svg>`;
  },
  holder() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Mobilholder sett fra siden. Mobilen heller 70 grader fra bordet. Et spor er litt bredere enn platen."><path class="maal" d="M30 180h300"/><path class="flate" d="M110 180h140L161 34z"/><path class="ramme" d="M110 180h140L161 34z"/><path class="flate3" d="M94 178l-13 -5L142 6l13 5z"/><path class="ramme" d="M94 178l-13 -5L142 6l13 5z"/><path class="pil" d="M146 180a36 36 0 0 0 -24 -34"/>${tx(154, 168, '70°', 'mid', 'start')}${tx(180, 40, 'mobil', 'liten', 'start')}<path class="flate" d="M400 40h84v70h32v-70h84v130H400z"/><path class="ramme" d="M400 40h84v70h32v-70h84v130H400z"/><rect class="flate3" x="488" y="14" width="24" height="92"/><rect class="ramme" x="488" y="14" width="24" height="92"/>${tx(500, 142, 'spor 4,1 mm', 'mid')}${tx(524, 26, 'plate 4,0 mm', 'liten', 'start')}</svg>`;
  },
  stake() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Konus med høyde 60 millimeter. Sokkelen er 50 millimeter bred. De øverste 40 millimeterne er koniske og ender på 46 millimeter. Hullet er 22 millimeter bredt og 25 millimeter dypt."><path class="flate3" d="M250 180v-52L255 24h110l5 104v52z"/><rect class="hvitf" x="283" y="24" width="54" height="65"/><path class="ramme" d="M250 180v-52L255 24h110l5 104v52zM283 24v65h54v-65"/><path class="maal" stroke-dasharray="10 5" d="M310 12v176"/><path class="maal" d="M250 128h120" stroke-dasharray="4 4"/><path class="pilr" d="M410 24v156M210 24v104"/>${tx(420, 108, '60 mm', 'mid', 'start')}${tx(200, 82, '40 mm', 'mid', 'end')}${tx(310, 204, 'Ø 50', 'mid')}${tx(376, 20, 'Ø 46', 'mid', 'start')}<path class="pil" d="M330 60h170"/>${tx(506, 66, 'hull Ø 22', 'aks', 'start')}</svg>`;
  },
  presse() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Pneumatisk presse. Luft med 6 bar trykker på et stempel med diameter 40 millimeter og gir en kraft nedover.">${DEF}<path class="ramme" d="M150 200h260M170 200V20h60M390 200V20h-60"/><rect class="flate" x="230" y="14" width="100" height="58"/><rect class="flate2" x="230" y="84" width="100" height="36"/><rect class="flate3" x="230" y="72" width="100" height="12"/><rect class="flate3" x="272" y="84" width="16" height="70"/><rect class="flate3" x="250" y="154" width="60" height="12"/><path class="ramme" d="M230 14h100v106H230zM230 72h100v12H230zM272 84v70h16v-70M250 154h60v12h-60z"/><rect class="aksf2" x="240" y="184" width="80" height="16"/><path class="pil" d="M445 40H338" marker-end="url(#p1)"/><path class="pil" d="M350 130v48" marker-end="url(#p1)"/>${tx(280, 50, '6 bar', 'mid')}${tx(455, 46, 'trykkluft', 'aks', 'start')}${tx(400, 96, 'stempel Ø 40', 'mid', 'start')}${tx(400, 160, 'kraft F = p · A', 'mid', 'start')}</svg>`;
  },
  gir3() { return FIG.gir(12, 36, ['Tre ganger så mange', 'tenner: en tredel', 'av turtallet']); },
  modellbil() {
    const bil = (x, y, s, n) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="flate" d="M0 70V44l46 -8L82 6h92l42 30 34 6v28z"/><path class="flate2" d="M92 14h32v22H64zM132 14h38l30 22h-68z"/><path class="ramme" vector-effect="non-scaling-stroke" d="M0 70V44l46 -8L82 6h92l42 30 34 6v28z"/>${[52, 202].map(c => `<circle class="dekkf" cx="${c}" cy="70" r="${n}"/><circle class="ramme" vector-effect="non-scaling-stroke" cx="${c}" cy="70" r="${n}"/><circle class="hvitf" cx="${c}" cy="70" r="8"/>`).join('')}</g>`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="En bil på 4,50 meter og en modell på 250 millimeter i målestokk 1 til 18.">${bil(20, 36, 1.44, 18)}<path class="pilr" d="M20 182h360"/>${tx(200, 204, '4,50 m', 'mid')}${bil(470, 108, .48, 18)}<path class="pilr" d="M470 162h120"/>${tx(530, 186, '250 mm', 'mid')}${tx(530, 90, '1 : 18', 'aks')}</svg>`;
  },
  folie() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Servicebil fra siden med en stripe på 3,2 meter og en logo på 600 ganger 300 millimeter."><path class="flate2" d="M70 160V34q0 -12 12 -12h330q14 0 24 14l40 54 62 14q12 4 12 16v40z"/><path class="ramme" d="M70 160V34q0 -12 12 -12h330q14 0 24 14l40 54 62 14q12 4 12 16v40z"/><path class="hvitf" d="M392 38h28l36 50h-64z"/><path class="ramme" d="M392 38h28l36 50h-64zM380 22v138"/><path class="aksf2" d="M92 132l10 -18h400l-10 18z"/><rect class="aksf" x="180" y="46" width="84" height="42"/>${tx(222, 74, 'LOGO', 'mid').replace('class="', 'class="hvit ')}${[150, 460].map(c => `<circle class="dekkf" cx="${c}" cy="162" r="25"/><circle class="ramme" cx="${c}" cy="162" r="25"/><circle class="hvitf" cx="${c}" cy="162" r="10"/>`).join('')}${tx(305, 156, 'stripe 3,2 m', 'mid')}${tx(275, 60, '600 mm ·', 'liten', 'start')}${tx(275, 82, '300 mm', 'liten', 'start')}</svg>`;
  },
  rull() {
    const n = (x, k) => `<path class="flate3" d="M${x - 5 * k} 180V64l${-6 * k} -9v-20l${7 * k} 8v10h${8 * k}v-10l${7 * k} -8v20l${-6 * k} 9V180z"/><path class="ramme" d="M${x - 5 * k} 180V64l${-6 * k} -9v-20l${7 * k} 8v10h${8 * k}v-10l${7 * k} -8v20l${-6 * k} 9V180z"/>`; let a = '', b = '';
    for (let i = 0; i < 8; i++) { a += n(151 + i * 42, .7 + i * .08); if (i) b += `<path class="maal" stroke-dasharray="6 4" d="M${130 + i * 42} 100v84"/>`; }
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Verktøyrull på 360 ganger 300 millimeter med åtte lommer til fastnøkler."><rect class="flate" x="130" y="16" width="336" height="168"/>${a}<rect class="flate2" x="130" y="100" width="336" height="84"/>${b}<path class="ramme" d="M130 16h336v168H130zM130 100h336"/><path class="baand" d="M466 60c40 -6 40 20 76 8"/><path class="pilr" d="M112 16v168M480 100v84"/>${tx(102, 106, '300', 'mid', 'end')}${tx(492, 148, '150', 'mid', 'start')}${tx(298, 206, '360 mm, 8 lommer', 'mid')}${tx(552, 74, 'reim', 'liten', 'start')}</svg>`;
  },
  baat() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tank på 80 ganger 50 ganger 30 centimeter, og en rute på 75 nautiske mil til Løkken."><path class="flate2" d="M50 74l44 -44h150l-44 44z"/><path class="flate3" d="M200 74l44 -44v66l-44 44z"/><rect class="flate" x="50" y="74" width="150" height="66"/><path class="ramme" d="M50 74h150v66H50zM50 74l44 -44h150v66l-44 44M200 74l44 -44"/><rect class="aksf2" x="86" y="34" width="26" height="18"/>${tx(125, 166, '80 cm', 'mid')}${tx(230, 134, '50 cm', 'mid', 'start')}${tx(44, 113, '30', 'mid', 'end')}${tx(125, 194, 'tank, modell 1 : 5', 'liten')}<path class="flate" d="M330 0h310v210H330z"/><path class="pil" stroke-dasharray="9 7" d="M380 32C400 100 500 90 580 172"/><circle class="aksf2" cx="380" cy="32" r="8"/><circle class="aksf" cx="580" cy="172" r="8"/>${tx(396, 34, 'start', 'mid', 'start')}${tx(564, 194, 'Løkken', 'mid', 'end')}${tx(500, 80, '75 nautiske mil', 'mid', 'start').replace('x="500"', 'x="488"')}<path class="aksf2" d="M424 104h62l-12 18h-40z"/><path class="ramme" d="M448 104V78l20 22h-20"/></svg>`;
  },
  salg() {
    const X = v => 90 + v * 12, Y = v => 172 - v / 2400 * 146; let s = '';
    for (let i = 0; i <= 40; i += 10) s += `<path class="tynn" d="M${X(i)} 26v146"/>` + tx(X(i), 194, i, 'liten'); for (const v of [800, 1600, 2400]) s += `<path class="tynn" d="M90 ${Y(v)}h480"/>` + tx(80, Y(v) + 6, v, 'liten', 'end');
    return `<svg class="rutenett" viewBox="0 0 640 210" role="img" aria-label="Inntekt og kostnad i kroner for antall solgte. Linjene møtes ved omtrent 17 solgte.">${s}<path class="ramme" d="M90 18v154h490"/><path class="pil" d="M${X(0)} ${Y(800)}L${X(40)} ${Y(1280)}"/><path class="kant" d="M${X(0)} ${Y(0)}L${X(40)} ${Y(2400)}"/><circle class="aksf" cx="${X(800 / 48)}" cy="${Y(1000)}" r="7"/>${tx(X(17) - 6, Y(1000) - 16, 'i null ved 17', 'mid', 'end')}${tx(X(34), Y(2400) + 8, 'inntekt', 'mid', 'end')}${tx(X(40) - 4, Y(1280) + 26, 'kostnad', 'aks', 'end')}${tx(98, 16, 'kr', 'liten', 'start')}${tx(632, 194, 'solgte', 'liten', 'end')}</svg>`;
  },
  // Regneark. Første rad er overskrifter. Kolonnene heter A, B, C ...
  ark(rader = [['Vare', 'Antall', 'Pris (kr)', 'Sum (kr)'], ['Bolt', '40', '12', '=B2*C2'], ['Mutter', '60', '6', '=B3*C3'], ['Skive', '50', '5', '=B4*C4'], ['Sum', '', '', '=SUMMER(D2:D4)']], merk = '') {
    // Siste kolonne er bredere, for der står formlene
    const n = rader[0].length, w = 580 / (n + .4), X = k => 50 + k * w, B = k => k === n - 1 ? w * 1.4 : w, h = Math.min(34, 200 / (rader.length + 1)); let s = '';
    for (let k = 0; k < n; k++) s += `<rect class="flate3" x="${X(k)}" y="4" width="${B(k)}" height="${h}"/>` + tx(X(k) + B(k) / 2, 4 + h / 2 + 6, 'ABCDEF'[k], 'liten');
    rader.forEach((r, i) => {
      const y = 4 + (i + 1) * h; s += `<rect class="flate3" x="14" y="${y}" width="36" height="${h}"/>` + tx(32, y + h / 2 + 6, i + 1, 'liten');
      r.forEach((c, k) => { const f = c.startsWith('=') || merk === 'ABCDEF'[k] + (i + 1); s += `<rect class="${f ? 'flate' : 'hvitf'}" x="${X(k)}" y="${y}" width="${B(k)}" height="${h}"/>` + tx(X(k) + 9, y + h / 2 + 6, c, i && !f ? 'liten' : 'liten fet', 'start'); });
    });
    const H = (rader.length + 1) * h; let l = `M14 4v${H}M630 4v${H}`; for (let i = 0; i <= rader.length + 1; i++) l += `M14 ${4 + i * h}H630`; for (let k = 0; k < n; k++) l += `M${X(k)} 4v${H}`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Regneark. ${rader.map((r, i) => `Rad ${i + 1}: ${r.filter(Boolean).join(', ')}`).join('. ')}.">${s}<path class="celle" d="${l}"/></svg>`;
  },
  laas() { return FIG.ark([['Mva.', '1,25', ''], ['', '', ''], ['Vare', 'Uten mva.', 'Med mva.'], ['Rør', '400', '=B4*$B$1'], ['Beslag', '120', '=B5*$B$1']], 'B1'); },
  graf() {
    const X = v => 90 + v * 60, Y = v => 172 - v / 3200 * 150; let s = '';
    for (let i = 0; i <= 8; i++) s += `<path class="tynn" d="M${X(i)} 22v150"/>` + tx(X(i), 194, i, 'liten'); for (const v of [1000, 2000, 3000]) s += `<path class="tynn" d="M90 ${Y(v)}h480"/>` + tx(80, Y(v) + 6, v, 'liten', 'end');
    return `<svg class="rutenett" viewBox="0 0 640 210" role="img" aria-label="Grafene til f av x lik 500 pluss 300 x og g av x lik 400 x. De skjærer hverandre i punktet 5, 2000.">${s}<path class="ramme" d="M90 14v158h490"/><path class="kant" d="M${X(0)} ${Y(500)}L${X(8)} ${Y(2900)}"/><path class="pil" d="M${X(0)} ${Y(0)}L${X(8)} ${Y(3200)}"/><circle class="aksf" cx="${X(5)}" cy="${Y(2000)}" r="7"/>${tx(X(5) + 12, Y(2000) + 22, '(5, 2000)', 'mid', 'start')}${tx(X(8) + 8, Y(2900) + 14, 'f', 'mid', 'start')}${tx(X(8) + 8, Y(3200) + 2, 'g', 'mid', 'start')}${tx(98, 16, 'kr', 'liten', 'start')}${tx(618, 194, 'timer', 'liten', 'end')}</svg>`;
  },
  fire() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Fire steg: les, planlegg, regn og svar.">${DEF}${[['1', 'Les', 'Hva vet jeg?'], ['2', 'Planlegg', 'Hvilken formel?'], ['3', 'Regn', 'Vis utregningen'], ['4', 'Svar', 'Enhet og setning']].map(([n, a, b], i) => { const x = 16 + i * 156; return `<rect class="flate" x="${x}" y="52" width="140" height="108"/><rect class="ramme" x="${x}" y="52" width="140" height="108"/><circle class="aksf" cx="${x + 70}" cy="52" r="19"/>${tx(x + 70, 60, n, 'mid hvit')}${tx(x + 70, 106, a, 'stor')}${tx(x + 70, 138, b, 'liten')}`; }).join('')}</svg>`;
  },
  tid() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Eksamen varer i fire timer. Del 1 er den første timen på papir. Del 2 er de neste tre timene.">${FIG.biter(40, 60, 64, [[140, 'Del 1', 'aksf'], [420, 'Del 2', 'flate']])}${[0, 1, 2, 3, 4].map(i => `<path class="maal" d="M${40 + i * 140} 124v14"/>` + tx(40 + i * 140, 160, i, 'mid')).join('')}${tx(110, 44, '1 time på papir', 'liten')}${tx(390, 44, '3 timer på papir, med hjelpemidler', 'liten')}${tx(320, 192, 'Timer', 'liten')}</svg>`;
  },
  steg() {
    const b = (x, o, u) => `<rect class="flate" x="${x}" y="58" width="132" height="84"/><rect class="ramme" x="${x}" y="58" width="132" height="84"/>` + tx(x + 66, 94, o, 'mid') + tx(x + 66, 124, u, 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Oppgaven deles i steg: volum 282,7 kubikkcentimeter, masse 2,205 kilogram, og 25 aksler på omtrent 55 kilogram.">${DEF}${b(8, 'Mål', 'd og lengde')}${b(172, 'Volum', '282,7 cm³')}${b(336, 'Masse', '2,205 kg')}${b(500, '25 aksler', '≈ 55 kg')}${[142, 306, 470].map(x => `<path class="pil" d="M${x} 100h26" marker-end="url(#p1)"/>`).join('')}${tx(320, 186, 'Ett steg om gangen', 'liten')}</svg>`;
  },
  // Vannrett stolpe delt i biter: b = [[bredde, tekst, klasse], ...]
  biter(x, y, h, b) { let s = ''; for (const [w, t, k] of b) { s += `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}"/><rect class="ramme" x="${x}" y="${y}" width="${w}" height="${h}"/>` + tx(x + w / 2, y + h / 2 + 7, t, /aksf/.test(k) ? 'mid hvit' : 'mid'); x += w; } return s; },
  overtid() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Vanlig timelønn er 210 kroner. Med 50 prosent overtidstillegg blir det 315 kroner per time.">${tx(40, 24, 'Vanlig time', 'liten', 'start')}${FIG.biter(40, 34, 48, [[340, '210 kr', 'flate']])}${tx(40, 114, 'Overtid med 50 % tillegg', 'liten', 'start')}${FIG.biter(40, 124, 48, [[340, '210 kr', 'flate'], [170, '105 kr', 'aksf']])}${tx(40, 200, '210 kr · 1,50 = 315 kr per time', 'mid', 'start')}</svg>`;
  },
  netto() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Bruttolønn 28 000 kroner delt i nettolønn 21 840 kroner og skatt 6160 kroner.">${tx(40, 24, 'Bruttolønn', 'liten', 'start')}${FIG.biter(40, 34, 48, [[560, '28 000 kr', 'flate']])}${tx(40, 114, 'Nettolønn', 'liten', 'start')}${tx(600, 114, 'Skatt', 'liten', 'end')}${FIG.biter(40, 124, 48, [[436, '21 840 kr = 78 %', 'flate'], [124, '22 %', 'aksf']])}${tx(40, 200, '28 000 kr · 0,78 = 21 840 kr', 'mid', 'start')}</svg>`;
  },
  budsjett() {
    const p = [['Mat', 3500, 4060], ['Transport', 2200, 2050], ['Annet', 1800, 1900]]; let s = '';
    p.forEach(([n, b, r], i) => { const x = 120 + i * 165, h = v => v / 4500 * 120; s += `<rect class="flate3" x="${x}" y="${160 - h(b)}" width="52" height="${h(b)}"/><rect class="aksf2" x="${x + 54}" y="${160 - h(r)}" width="52" height="${h(r)}"/>` + tx(x + 24, 153 - h(b), b, 'liten') + tx(x + 82, 153 - h(r), r, 'liten') + tx(x + 53, 184, n, 'liten'); });
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Budsjett og regnskap i kroner. Mat 3500 og 4060, transport 2200 og 2050, annet 1800 og 1900.">${s}<path class="ramme" d="M90 160h510"/><rect class="flate3" x="380" y="8" width="16" height="16"/>${tx(402, 22, 'Budsjett', 'liten', 'start')}<rect class="aksf2" x="490" y="8" width="16" height="16"/>${tx(512, 22, 'Regnskap', 'liten', 'start')}</svg>`;
  },
  laan() {
    const d = (x0, L, t) => { let s = '', r = 100; L.forEach((a, i) => { const x = x0 + i * 44, ha = a * 3, hr = r * .1 * 3; s += `<rect class="flate" x="${x}" y="${(160 - ha).toFixed(1)}" width="34" height="${ha.toFixed(1)}"/><rect class="aksf" x="${x}" y="${(160 - ha - hr).toFixed(1)}" width="34" height="${hr.toFixed(1)}"/>`; r -= a; }); return s + `<path class="ramme" d="M${x0 - 10} 160h230"/>` + tx(x0 + 104, 186, t, 'mid'); };
    const T = 10 / (1 - 1.1 ** -5), ann = []; let r = 100; for (let i = 0; i < 5; i++) { ann.push(T - r * .1); r -= T - r * .1; }
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Serielån har like store avdrag, og terminbeløpet synker. Annuitetslån har like store terminbeløp, og avdraget øker.">${d(80, [20, 20, 20, 20, 20], 'Serielån')}${d(370, ann, 'Annuitetslån')}<rect class="flate" x="210" y="8" width="16" height="16"/>${tx(232, 22, 'avdrag', 'liten', 'start')}<rect class="aksf" x="330" y="8" width="16" height="16"/>${tx(352, 22, 'renter', 'liten', 'start')}</svg>`;
  },
  kreditt() { return FIG.linje([0, 1, 2, 3, 4, 5].map(n => [n, Math.round(10000 * 1.02 ** (12 * n))]), 'Gjeld i kroner når 10 000 kr vokser med 2 % i måneden', 35000, 10000, 'år'); },
  valuta() {
    const b = (x, o, u) => `<rect class="flate" x="${x}" y="58" width="190" height="84"/><rect class="ramme" x="${x}" y="58" width="190" height="84"/>` + tx(x + 95, 94, o, 'stor') + tx(x + 95, 126, u, 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="80 euro ganger 11,50 er 920 kroner. 920 kroner delt på 11,50 er 80 euro.">${DEF}${b(40, '80 euro', 'utenlandske penger')}${b(410, '920 kr', 'norske kroner')}<path class="pil" d="M240 82h158" marker-end="url(#p1)"/><path class="pil" d="M400 122H242" marker-end="url(#p1)"/>${tx(320, 68, '· 11,50', 'aks')}${tx(320, 148, ': 11,50', 'aks')}${tx(320, 188, 'Kursen er 11,50 kr for 1 euro', 'liten')}</svg>`;
  },
  kalkyle() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Selvkost 8000 kroner. Med 15 prosent fortjeneste 9200 kroner. Med 25 prosent merverdiavgift 11 500 kroner.">${tx(30, 24, 'Selvkost', 'liten', 'start')}${FIG.biter(30, 32, 34, [[400, '8000 kr', 'flate']])}${tx(30, 90, 'Med 15 % fortjeneste', 'liten', 'start')}${FIG.biter(30, 98, 34, [[460, '9200 kr', 'flate']])}${tx(30, 156, 'Med 25 % mva.: 11 500 kr', 'liten', 'start')}${FIG.biter(30, 164, 34, [[460, '9200 kr', 'flate'], [115, '2300 kr', 'aksf']])}</svg>`;
  },
  // Diagrammer. data = [[navn, verdi], ...]. Aksen går fra min til maks med hopp på steg.
  stolper(data = [['Målefeil', 8], ['Riper', 6], ['Feil hull', 4], ['Annet', 2]], navn = 'Antall avvik', maks = 10, steg = 2, min = 0) {
    const Y = v => 170 - (v - min) / (maks - min) * 130, b = 520 / data.length; let s = '';
    for (let v = min; v <= maks; v += steg) s += `<path class="tynn" d="M90 ${Y(v)}h530"/>` + tx(80, Y(v) + 6, komma(v), 'liten', 'end');
    data.forEach(([n, v], i) => { const x = 95 + i * b + b * .2; s += `<rect class="aksf2" x="${x.toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(b * .6).toFixed(1)}" height="${(170 - Y(v)).toFixed(1)}"/>` + tx(x + b * .3, Y(v) - 7, komma(v), 'mid') + tx(x + b * .3, 194, n, 'liten'); });
    return `<svg class="rutenett" viewBox="0 0 640 210" role="img" aria-label="Stolpediagram. ${navn}: ${data.map(d => d[0] + ' ' + komma(d[1])).join(', ')}. Aksen starter på ${komma(min)}.">${s}<path class="ramme" d="M90 40v130h530"/>${tx(90, 22, navn, 'liten', 'start')}</svg>`;
  },
  linje(data = [[0, 100], [10, 75], [20, 60], [30, 50], [40, 45]], navn = 'Temperatur (°C)', maks = 100, steg = 20, xnavn = 'min') {
    const n = data.length - 1, X = i => 90 + i * 500 / n, Y = v => 170 - v / maks * 130; let s = '';
    for (let v = 0; v <= maks; v += steg) s += `<path class="tynn" d="M90 ${Y(v)}h520"/>` + tx(80, Y(v) + 6, komma(v), 'liten', 'end');
    data.forEach(([x], i) => { s += `<path class="tynn" d="M${X(i)} 40v130"/>` + tx(X(i), 194, i === n ? `${x} ${xnavn}` : x, 'liten'); });
    return `<svg class="rutenett" viewBox="0 0 640 210" role="img" aria-label="Linjediagram. ${navn}: ${data.map(d => `${d[0]} ${xnavn} ${d[1]}`).join(', ')}.">${s}<path class="ramme" d="M90 40v130h520"/><path class="kant" d="M${data.map((d, i) => `${X(i)} ${Y(d[1])}`).join('L')}"/>${data.map((d, i) => `<circle class="aksf" cx="${X(i)}" cy="${Y(d[1])}" r="6"/>`).join('')}${tx(90, 22, navn, 'liten', 'start')}</svg>`;
  },
  telling() {
    const t = (x, y, n) => { let s = ''; for (let i = 0; i < n; i++) s += i % 5 === 4 ? `<path class="pil" d="M${x + Math.floor(i / 5) * 62 - 6} ${y + 24}l50 -20"/>` : `<path class="ramme" d="M${x + Math.floor(i / 5) * 62 + i % 5 * 12} ${y}v28"/>`; return s; };
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tellestreker: målefeil 8, riper 6, feil hull 4, annet 2. Til sammen 20.">${[['Målefeil', 8], ['Riper', 6], ['Feil hull', 4], ['Annet', 2]].map(([n, v], i) => tx(60, 40 + i * 40, n, 'mid', 'start') + t(230, 18 + i * 40, v) + tx(470, 40 + i * 40, v, 'stor')).join('')}<path class="ramme" d="M50 172h460"/>${tx(60, 200, 'I alt', 'mid', 'start')}${tx(470, 200, '20', 'stor')}</svg>`;
  },
  trediagram() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Et stolpediagram, et linjediagram og et sektordiagram."><rect class="aksf2" x="50" y="100" width="30" height="60"/><rect class="aksf2" x="95" y="60" width="30" height="100"/><rect class="aksf2" x="140" y="84" width="30" height="76"/><path class="ramme" d="M35 40v120h150"/><path class="ramme" d="M245 40v120h150"/><path class="kant" d="M250 140l45 -30l45 10l45 -65"/><circle class="aksf" cx="295" cy="110" r="5"/><circle class="aksf" cx="340" cy="120" r="5"/><circle class="aksf" cx="385" cy="55" r="5"/><circle class="flate" cx="530" cy="100" r="62"/><path class="aksf2" d="M530 100V38A62 62 0 0 1 530 162z"/><path class="aksf" d="M530 100V162A62 62 0 0 1 471 81z"/><path class="ramme" d="M530 38v124M530 100L471 81"/><circle class="ramme" cx="530" cy="100" r="62"/>${tx(110, 194, 'Sammenligne', 'liten')}${tx(320, 194, 'Utvikling', 'liten')}${tx(530, 194, 'Deler av en helhet', 'liten')}</svg>`;
  },
  kuttet() {
    const d = (x, a, b, t, h) => `<path class="ramme" d="M${x} 36v124h200"/><rect class="aksf2" x="${x + 30}" y="${160 - a}" width="56" height="${a}"/><rect class="aksf2" x="${x + 114}" y="${160 - b}" width="56" height="${b}"/>` + tx(x + 58, 152 - a, '96', 'mid') + tx(x + 142, 152 - b, '100', 'mid') + tx(x - 8, 166, t, 'aks', 'end') + tx(x + 58, 180, 'A', 'liten') + tx(x + 142, 180, 'B', 'liten') + tx(x + 100, 204, h, 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="De samme tallene, 96 og 100, i to diagrammer. Når aksen starter på 92, ser B dobbelt så stor ut. Når den starter på 0, er de nesten like.">${d(70, 50, 100, '92', 'Aksen starter på 92')}${d(390, 96, 100, '0', 'Aksen starter på 0')}</svg>`;
  },
  sentral() {
    const X = v => 70 + (v - 10) * 62, p = [[11, 0], [12, 0], [15, 0], [15, 1], [17, 0]]; let s = '';
    for (let v = 10; v <= 18; v++) s += `<path class="maal" d="M${X(v)} 124v12"/>` + tx(X(v), 158, v, 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Verdiene 11, 12, 15, 15 og 17 på en tallinje. Gjennomsnittet er 14. Medianen og typetallet er 15."><path class="maal" d="M50 130h540"/>${s}${p.map(([v, h]) => `<circle class="aksf2" cx="${X(v)}" cy="${108 - h * 28}" r="12"/>`).join('')}<path class="kant" d="M${X(14)} 60v70"/><path class="pil" d="M${X(15)} 50v18"/>${tx(X(14) - 10, 50, 'gjennomsnitt 14', 'mid', 'end')}${tx(X(15) - 4, 40, 'median og typetall 15', 'aks', 'start')}${tx(X(14), 194, 'Masse i gram', 'liten')}</svg>`;
  },
  spredning() {
    const r = (y, d, n) => tx(60, y + 6, n, 'mid', 'start') + `<path class="maal" d="M190 ${y}h400"/><path class="kant" d="M390 ${y - 26}v52"/>` + d.map(v => `<circle class="aksf" cx="${390 + v * 28}" cy="${y}" r="9"/>`).join('') + `<path class="pilr" d="M${390 + d[0] * 28} ${y + 34}h${(d.at(-1) - d[0]) * 28}"/>`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="To maskiner med samme gjennomsnitt. Maskin A har liten spredning, og maskin B har stor spredning.">${r(50, [-1.6, -.8, 0, .8, 1.6], 'Maskin A')}${r(134, [-6, -3.4, .4, 3, 6], 'Maskin B')}${tx(390, 16, 'samme gjennomsnitt', 'liten')}${tx(390, 200, 'variasjonsbredde', 'liten')}</svg>`;
  },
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
  gir(z1 = 12, z2 = 24, tekst = ['Dobbelt så mange tenner', 'gir halvt turtall']) {
    const h = (cx, cy, r, z, k, o = 0) => { let d = ''; for (let i = 0; i < z; i++) { const a = (i + o) / z * 2 * Math.PI, s = 2 * Math.PI / z, q = (R, v) => `${(cx + R * Math.cos(a + v * s)).toFixed(1)} ${(cy + R * Math.sin(a + v * s)).toFixed(1)}`; d += `${i ? 'L' : 'M'}${q(r - 7, -.3)}L${q(r + 6, -.16)}L${q(r + 6, .16)}L${q(r - 7, .3)}`; } return `<path class="${k}" d="${d}z"/><path class="ramme" d="${d}z"/><circle class="aksf" cx="${cx}" cy="${cy}" r="6"/>`; };
    const r = 90 * z1 / z2, x = 225 - r;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Et lite tannhjul med ${z1} tenner driver et stort tannhjul med ${z2} tenner. ${tekst.join(' ')}.">${h(x, 105, r, z1, 'flate2')}${h(315, 105, 90, z2, 'flate', .5)}${tx(x, 40, 'z₁ = ' + z1, 'mid')}${tx(x, 105 + r + 34, 'n₁', 'mid')}${tx(315, 78, 'z₂ = ' + z2, 'mid')}${tx(315, 140, 'n₂', 'mid')}${tx(432, 82, 'n₁ · z₁ = n₂ · z₂', 'mid', 'start')}${tekst.map((t, i) => tx(432, 116 + i * 22, t, 'liten', 'start')).join('')}</svg>`;
  },
  trapesplate() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Trapesformet plate med parallelle sider 16 og 28 centimeter og høyde 14 centimeter. Et rundt hull har diameter 7,0 centimeter."><path class="flate3" d="M180 170h280L390 30H230z"/><path class="ramme" d="M180 170h280L390 30H230z"/><circle class="hvitf" cx="335" cy="100" r="35"/><circle class="ramme" cx="335" cy="100" r="35"/><path class="pilr" d="M300 100h70M230 18h160M180 186h280"/><path class="pilr" stroke-dasharray="5 4" d="M242 30v140"/>${tx(335, 90, '7,0', 'liten')}${tx(404, 24, '16 cm', 'mid', 'start')}${tx(474, 192, '28 cm', 'mid', 'start')}${tx(252, 124, '14', 'mid', 'start')}${tx(20, 30, 'Mål i cm', 'liten', 'start')}</svg>`;
  },
  hjornekutt() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Kvadratisk plate med side 15 centimeter. I hvert hjørne er det skåret bort en kvart sirkel med radius 3 centimeter."><path class="flate3" d="M264 15h96a32 32 0 0 0 32 32v96a32 32 0 0 0 -32 32h-96a32 32 0 0 0 -32 -32v-96a32 32 0 0 0 32 -32z"/><path class="ramme" d="M264 15h96a32 32 0 0 0 32 32v96a32 32 0 0 0 -32 32h-96a32 32 0 0 0 -32 -32v-96a32 32 0 0 0 32 -32z"/><path class="pilr" d="M232 190h160M392 15l-23 23"/><path class="maal" d="M232 182v16M392 182v16"/>${tx(406, 197, '15 cm', 'mid', 'start')}${tx(402, 26, 'r = 3 cm', 'mid', 'start')}</svg>`;
  },
  konteiner() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Sideflate ABCDE. AB er 2,90 meter, AE er 1,90 meter, ED er 2,40 meter, DC og CB er 2,70 meter. Vinklene ved A og E er rette."><path class="flate" d="M130 170h203L511 50L298 37H130z"/><path class="ramme" d="M130 170h203L511 50L298 37H130z"/><path class="pilr" stroke-dasharray="6 4" d="M333 170L298 37"/><path class="maal" d="M130 156h14v14M130 51h14v-14"/>${tx(116, 190, 'A', 'mid')}${tx(338, 192, 'B', 'mid')}${tx(526, 56, 'C', 'mid')}${tx(298, 26, 'D', 'mid')}${tx(116, 34, 'E', 'mid')}${tx(230, 194, '2,90', 'mid')}${tx(212, 27, '2,40', 'mid')}${tx(120, 110, '1,90', 'mid', 'end')}${tx(410, 32, '2,70', 'mid')}${tx(436, 128, '2,70', 'mid', 'start')}</svg>`;
  },
  trehull() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Et arbeidsstykke på 1300 millimeter med tre hull på rekke. Hull 1 og 2 har diameter 80 millimeter, hull 3 har 130. Fra ytterkanten av hull 1 til ytterkanten av hull 3 er det 800 millimeter. Avstanden mellom hullene er a."><rect class="flate3" x="60" y="55" width="520" height="90"/><rect class="ramme" x="60" y="55" width="520" height="90"/>${[[176, 16, 1], [310, 16, 2], [454, 26, 3]].map(([x, r, n]) => `<circle class="hvitf" cx="${x}" cy="100" r="${r}"/><circle class="ramme" cx="${x}" cy="100" r="${r}"/>` + tx(x, 106, n, 'liten')).join('')}<path class="pilr" d="M60 24h520M160 172h320M192 100h102M326 100h102"/><path class="maal" d="M60 14v36M580 14v36M160 104v78M480 104v78"/>${tx(243, 92, 'a', 'mid')}${tx(377, 92, 'a', 'mid')}${tx(320, 18, '1300 mm', 'mid')}${tx(320, 196, '800 mm', 'mid')}${tx(176, 76, 'Ø80', 'liten')}${tx(310, 76, 'Ø80', 'liten')}${tx(516, 106, 'Ø130', 'liten')}</svg>`;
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
const prosjektside = d => {
  const p = d.prosjekt;
  return `<p class="ingress">${d.hvorfor}</p>
  <div class="to"><section class="slik"><h3>Krav til produktet</h3><ol>${p.krav.map(s => `<li>${s}</li>`).join('')}</ol></section><figure>${FIG[d.fig]()}</figure></div>
  <p class="utstyr skaper"><b>I skaperverkstedet:</b> ${p.skaper}</p>
  <div class="to eks"><section class="regel en"><h3>Matematikk</h3><ul>${p.matte.map(s => `<li>${s}</li>`).join('')}</ul></section><section class="eksempel"><h3>Programfag</h3>${p.fag.map(([f, t]) => `<p><b>${f}:</b> ${t}</p>`).join('')}</section></div>
  <section class="slik arb"><h3>Slik gjør dere</h3><ol>${p.steg.map(s => `<li>${s}</li>`).join('')}</ol></section>
  <p class="utstyr"><b>Dere trenger:</b> ${p.utstyr} <b>Tid:</b> ${p.tid}.</p>
  <section class="husk"><h3>Sikkerhet</h3><p>${p.hms}</p></section>`;
};
const regelside = d => d.prosjekt ? prosjektside(d) : d.idebank ? `<p class="ingress">${d.hvorfor}</p><div class="tab">${d.tabeller.map(tabell).join('')}</div>` : `
  <p class="ingress">${d.hvorfor}</p>
  <div class="to"><section class="slik"><h3>Slik gjør du</h3><ol>${d.slik.map(s => `<li>${s}</li>`).join('')}</ol></section><figure>${FIG[d.fig]()}</figure></div>
  <section class="regel"><h3>${d.regelnavn}</h3><ul>${d.regel.map(s => `<li>${s}</li>`).join('')}</ul></section>
  ${d.tab ? `<div class="tab">${d.tabeller.map(tabell).join('')}</div>` : ''}
  <div class="to eks">${d.eks.map((e, i) => `<section class="eksempel"><h3>Eksempel ${i + 1}</h3><p>${e.o}</p><h4>Løsning</h4>${e.l.map(l => `<p>${l}</p>`).join('')}</section>`).join('')}</div>
  <section class="husk"><h3>Husk</h3><p><s>${d.feil[0]}</s> Dette er feil. ${d.feil[1]}</p></section>`;
const kanjeg = (d, li) => `<section class="kan"><h3>${d.prosjekt || d.idebank ? 'Dette skal dere vise' : 'Dette skal du kunne'}</h3><ul>${d.kan.map(li).join('')}</ul></section>`;
