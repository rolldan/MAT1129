// Kapittel 7. Alt innholdet til boka og nettsiden ligger her. Forklaring av formatet står i felles.js.
{
const F = (...v) => ({ v });
kapittel({
  bilde: () => FIG.ark(),
  nr: 7, navn: 'Digitale verktøy',
  intro: 'GeoGebra og regneark gjør det kjedelige arbeidet for deg. Du må vite hva du skal skrive inn, og om svaret er rimelig. Her lærer du kommandoene du trenger i faget og på jobb. Fra våren 2027 har du ikke datamaskin på eksamen, men du kan få spørsmål om formler i et regneark.',
  maal: ['løse likninger og finne skjæringspunkt i GeoGebra', 'skrive formler i et regneark', 'kopiere formler uten feil', 'vise fremgangsmåten når du har brukt digitale verktøy'],
  deler: [
  { id: '7-1', kort: 'GeoGebra', nr: '7.1', navn: 'GeoGebra', rb: 'side 49',
    hvorfor: 'GeoGebra kan løse likninger, tegne grafer og regne statistikk. Du får svaret raskt, men du må lese det riktig.',
    slik: ['Velg vindu: CAS for likninger, grafikkfelt for grafer.', 'Skriv kommandoen. Bruk punktum som desimaltegn og * for gange.', 'Trykk på ≈ hvis du vil ha svaret som desimaltall.', 'Ta skjermbilde, og skriv svaret med enhet i en setning.'],
    regelnavn: 'Kommandoer',
    regel: ['Løse likning: Løs(3x + 5 = 20)', 'Snu formel: Løs(p = F / A, A)', 'Skjæringspunkt: Skjæring(f, g)', 'Nullpunkt: Nullpunkt(f)', 'Lage liste: l = {4, 7, 9}', 'Statistikk: Gjennomsnitt(l), Median(l), Standardavvik(l)'],
    fig: 'graf',
    eks: [
      { o: 'Verksted A tar 500 kr pluss 300 kr per time. Verksted B tar 400 kr per time. Når koster de det samme?', l: ['Skriv f(x) = 500 + 300x og g(x) = 400x.', 'Skjæring(f, g) gir punktet (5, 2000).', 'De koster det samme ved <b>5 timer</b>. Da er prisen 2000 kr.'] },
      { o: 'Løs 0,25x + 12 = 30 i CAS.', l: ['Skriv Løs(0.25x + 12 = 30).', 'Svar: <b>x = 72</b>'] }],
    feil: ['Løs(0,25x = 5)', 'GeoGebra leser ikke komma som desimaltegn. Skriv 0.25x.'],
    kan: ['løse en likning i CAS', 'snu en formel i CAS', 'finne skjæringspunktet mellom to grafer', 'regne ut gjennomsnitt og standardavvik'],
    oppg: [
      [1, 'Hvilken kommando?', 'Velg riktig kommando.', [['Du skal løse likningen 4x − 7 = 21.', 'Løs(4x − 7 = 21)', '', 'Skriv hele likningen inne i parentesen.', F('Løs(4x − 7 = 21)', 'Nullpunkt(21)', 'Skjæring(4x, 21)')], ['Du skal finne punktet der grafene til f og g møtes.', 'Skjæring(f, g)', '', 'Kommandoen gir både x og y.', F('Nullpunkt(f)', 'Skjæring(f, g)', 'Median(f, g)')]]],
      [1, 'Løs i CAS', 'Bruk Løs.', [['4x − 7 = 21', 7, '', 'Løs(4x − 7 = 21) gir x = 7'], ['0,4x + 3 = 11', 20, '', 'Løs(0.4x + 3 = 11) gir x = 20'], ['6x + 2 = 2x + 30', 7, '', 'Løs(6x + 2 = 2x + 30) gir x = 7']]],
      [1, 'Les punktet', 'Skjæring(f, g) gir (3, 450). x er timer, og y er kroner.', [['Etter hvor mange timer er prisene like?', 3, 'timer', 'x er det første tallet i punktet.'], ['Hva er prisen da?', 450, 'kr', 'y er det andre tallet i punktet.']]],
      [2, 'Statistikk med liste', 'Skriv l = {12.1, 11.8, 12.0, 12.3, 11.8} i GeoGebra.', [['Finn Gjennomsnitt(l).', 12, '', 'Summen er 60, og 60 : 5 = 12'], ['Finn Median(l).', 12, '', 'Sortert: 11,8, 11,8, 12,0, 12,1, 12,3'], ['Finn Standardavvik(l). Rund av til to desimaler.', 0.19, '', 'GeoGebra gir 0,19.', { t: 0.006 }]]],
      [2, 'Leie av testmaskin', 'Et verksted leier en testmaskin. Avtale A koster 199 kr i måneden og 0,50 kr per minutt i bruk. Avtale B koster 99 kr i måneden og 0,90 kr per minutt. Tegn begge i GeoGebra.', [['Hvor mange minutter gir samme pris?', 250, 'min', '199 + 0,50x = 99 + 0,90x gir x = 250'], ['Hva er prisen da?', 324, 'kr', '199 + 0,50 · 250 = 324'], ['Hvilken avtale er billigst for 100 minutter?', 'Avtale B', '', 'A: 249 kr. B: 189 kr.', F('Avtale A', 'Avtale B')]]],
      [2, 'Snu med CAS', 'Løs(v = π * d * n / 1000, n) snur formelen for skjærehastighet.', [['Finn n når v = 60 og d = 30. Rund av til nærmeste hele.', 637, '', '1000 · 60 : (π · 30) ≈ 637', { t: 1.5 }], ['Hva må du skrive for å finne d i stedet?', 'Løs(v = π * d * n / 1000, d)', '', 'Det siste i parentesen er bokstaven du vil finne.', F('Løs(v = π * d * n / 1000, d)', 'Løs(d)', 'Løs(d = 1000)')]]],
      [3, 'Når er tanken tom?', 'En tank inneholder T(x) = 240 − 15x liter etter x minutter.', [['Hva gir Nullpunkt(T)?', 16, '', '240 − 15x = 0 gir x = 16'], ['Hva betyr svaret?', 'Tanken er tom etter 16 min', '', 'Nullpunktet er der grafen treffer x-aksen. Da er det 0 liter igjen.', F('Tanken er tom etter 16 min', 'Det er 16 L igjen', 'Det renner ut 16 L per minutt')], ['Når er det 90 L igjen?', 10, 'min', 'Løs(240 − 15x = 90) gir x = 10']]],
      [3, 'Gjerde rundt roboten', 'Du har 20 m sikkerhetsgjerde og skal lage et rektangel rundt en robot. Den ene siden er x meter. Arealet er A(x) = x · (10 − x).', [['Hva er arealet når x = 3?', 21, 'm²', '3 · 7 = 21'], ['Tegn grafen. For hvilken x er arealet størst?', 5, 'm', 'Toppen av grafen er i (5, 25).'], ['Hva er det største arealet?', 25, 'm²', '5 · 5 = 25']]]
    ] },
  { id: '7-2', kort: 'Formler i regneark', nr: '7.2', navn: 'Formler i regneark', rb: 'side 49',
    hvorfor: 'I et regneark kan du endre ett tall og få alt regnet ut på nytt. Det krever at du skriver formler, ikke bare svar.',
    slik: ['Skriv overskrifter i første rad. Ta med enhet.', 'Skriv ett tall i hver celle, uten enhet.', 'Start hver formel med =. Klikk på cellene du vil bruke.', 'Dra formelen nedover for å kopiere den.'],
    regelnavn: 'Formler i norsk Excel',
    regel: ['Summere: =SUMMER(B2:B6)', 'Gjennomsnitt: =GJENNOMSNITT(B2:B6)', 'Median og typetall: =MEDIAN(…) og =MODUS(…)', 'Største og minste: =STØRST(…) og =MIN(…)', 'Telle: =ANTALL.HVIS(B2:B10; 3)', 'Rot og avrunding: =ROT(81) og =AVRUND(B2; 1)', 'Gange er *, dele er / og potens er ^', 'Kolon betyr «til og med». Semikolon skiller tall i formelen.'],
    fig: 'ark',
    eks: [
      { o: 'Hvilken formel gir summen i D2 i regnearket?', l: ['Antall står i B2 og pris i C2.', '<b>=B2*C2</b> gir 40 · 12 = 480'] },
      { o: 'Hvilken formel gir summen av hele kolonne D?', l: ['<b>=SUMMER(D2:D4)</b> gir 480 + 360 + 250 = 1090'] }],
    feil: ['Skrive «12 kr» i cellen', 'Da leser regnearket det som tekst og kan ikke regne. Skriv 12, og sett kr i overskriften.'],
    kan: ['skrive en formel som bruker celler', 'bruke SUMMER og GJENNOMSNITT', 'kopiere en formel nedover', 'finne feilen når svaret er galt'],
    oppg: [
      [1, 'Hva blir svaret?', 'B2 er 8, B3 er 12 og B4 er 10.', [['=SUMMER(B2:B4)', 30, '', '8 + 12 + 10 = 30'], ['=GJENNOMSNITT(B2:B4)', 10, '', '30 : 3 = 10'], ['=STØRST(B2:B4)', 12, '', 'Det største tallet er 12.'], ['=B3/B2', 1.5, '', '12 : 8 = 1,5']]],
      [1, 'Velg formel', 'Hva skal du skrive?', [['Kvadratroten av 144', '=ROT(144)', '', 'Svaret blir 12.', F('=ROT(144)', '=144^2', '=ROT144')], ['Gjennomsnittet av C2 til C9', '=GJENNOMSNITT(C2:C9)', '', 'Kolon betyr til og med.', F('=GJENNOMSNITT(C2;C9)', '=GJENNOMSNITT(C2:C9)', '=C2:C9/8')]]],
      [1, 'Potens og parentes', 'Hva viser cellen?', [['=3^2+1', 10, '', '9 + 1 = 10'], ['=(4+6)/2', 5, '', '10 : 2 = 5'], ['=4+6/2', 7, '', '4 + 3 = 7']]],
      [2, 'Kopier nedover', 'D2 inneholder =B2*C2. Du drar formelen ned til D5.', [['Hva står det i D4?', '=B4*C4', '', 'Radnummeret øker med 1 for hver rad.', F('=B2*C2', '=B4*C4', '=D2*2')], ['B4 er 6 og C4 er 45. Hva viser D4?', 270, '', '6 · 45 = 270']]],
      [2, 'Bestilling', 'Regnearket viser en bestilling. Summen skal stå i kolonne D.', [['Hva blir D3?', 540, 'kr', '12 · 45 = 540'], ['Hva blir D4?', 380, 'kr', '4 · 95 = 380'], ['Hva gir =SUMMER(D2:D4)?', 1420, 'kr', '500 + 540 + 380 = 1420']], () => FIG.ark([['Vare', 'Antall', 'Pris (kr)', 'Sum (kr)'], ['Skruer', '20', '25', '500'], ['Profil', '12', '45', ''], ['Maling', '4', '95', '']])],
      [2, 'Tell og rund av', 'Cellene B2 til B9 er 3, 5, 3, 4, 3, 5, 2 og 3.', [['=ANTALL.HVIS(B2:B9; 3)', 4, '', 'Tallet 3 står fire ganger.'], ['=MODUS(B2:B9)', 3, '', 'Tallet 3 forekommer oftest.'], ['=GJENNOMSNITT(B2:B9)', 3.5, '', '28 : 8 = 3,5'], ['=AVRUND(3,14159; 2)', 3.14, '', 'To desimaler.']]],
      [3, 'Finn feilen i arket', 'Noen har skrevet =SUMMER(B2;B6) for å summere B2 til B6. Cellene er 10, 20, 30, 40 og 50.', [['Hva viser cellen?', 60, '', 'Semikolon betyr bare B2 og B6: 10 + 50 = 60'], ['Hva skulle svaret vært?', 150, '', '=SUMMER(B2:B6) = 150'], ['Hvordan kunne du oppdaget feilen uten å se på formelen?', null, '', 'Gjør et overslag. Fem tall på rundt 30 skal gi rundt 150, ikke 60.', { aapen: true }]]],
      [3, 'Areal av sirkler', 'A2 er diameteren i millimeter. Arealet skal stå i B2.', [['Hvilken formel er riktig?', '=PI()*(A2/2)^2', '', 'Diameteren må deles på 2 før du opphøyer i andre.', F('=PI()*A2^2', '=PI()*(A2/2)^2', '=PI()*A2/2^2')], ['Hva blir B2 når A2 er 20? Rund av til hele kvadratmillimeter.', 314, 'mm²', 'π · 10² ≈ 314', { t: 0.6 }]]]
    ] },
  { id: '7-3', kort: 'Regneark i praksis', nr: '7.3', navn: 'Regneark i praksis', rb: 'side 49',
    hvorfor: 'Et tilbud, et budsjett eller en låneplan er raskt å lage når arket er bygd opp riktig.',
    slik: ['Sett faste tall, som timepris, mva. og rente, i egne celler øverst.', 'Bruk $ når en celle ikke skal endre seg når du kopierer.', 'Sjekk én rad med kalkulator.', 'Vis formlene når du leverer. I Excel velger du Formler og Vis formler.'],
    regelnavn: 'Lås celler og regn med lån',
    regel: ['=B4*$B$1: B4 endrer seg når du kopierer. B1 er låst.', 'Terminbeløp: =AVDRAG(rente; antall terminer; −lån)', 'Månedlig betaling: Del årsrenta på 12, og bruk antall måneder.', 'Diagram: Merk tallene, og velg Sett inn og Diagram.'],
    fig: 'laas',
    eks: [
      { o: 'B1 er 1,25, vekstfaktoren for mva. Hvilken formel gir prisen med mva. i C4, slik at du kan kopiere den?', l: ['<b>=B4*$B$1</b>', 'I C5 blir den =B5*$B$1. Låsen holder på B1.'] },
      { o: 'Du låner 150 000 kr i 4 år med 8 % rente og betaler hver måned. Finn terminbeløpet.', l: ['=AVDRAG(8%/12; 48; −150000)', 'Regnearket gir omtrent <b>3662 kr</b>.'] }],
    feil: ['=AVDRAG(8%; 48; −150000) for månedlig betaling', 'Da regner arket med 8 % rente hver måned. Skriv 8%/12.'],
    kan: ['låse en celle med $', 'bygge opp en kalkyle', 'bruke AVDRAG', 'vise formlene i en besvarelse'],
    oppg: [
      [1, 'Lås riktig celle', 'Timeprisen står i B1. Timene står i B4, B5 og B6.', [['Hvilken formel kan du kopiere nedover?', '=B4*$B$1', '', 'Timene skal endre seg, og timeprisen skal stå fast.', F('=B4*B1', '=$B$4*B1', '=B4*$B$1')], ['B1 er 450 og B5 er 3. Hva viser C5?', 1350, '', '3 · 450 = 1350']]],
      [1, 'Uten lås', 'C4 er =B4*B1 uten $. Du kopierer den til C5.', [['Hva står det i C5?', '=B5*B2', '', 'Begge cellene flytter seg én rad ned.', F('=B5*B1', '=B5*B2', '=B4*B1')], ['B2 er tom. B5 er 7. Hva viser C5?', 0, '', 'En tom celle regnes som 0.']]],
      [1, 'Tall til AVDRAG', 'Du låner 60 000 kr i 3 år med 6 % årsrente og betaler hver måned.', [['Hvor mange terminer er det?', 36, '', '3 · 12 = 36'], ['Hva er renta per måned i prosent?', 0.5, '%', '6 : 12 = 0,5']]],
      [2, 'Finn terminbeløpet', 'Bruk AVDRAG. Rund av til hele kroner.', [['60 000 kr i 3 år med 6 % årsrente og månedlig betaling', 1825, 'kr', '=AVDRAG(6%/12;36;−60000) gir 1825,32', { t: 1.5 }], ['Hvor mye betaler du til sammen?', 65711, 'kr', '36 · 1825,32 ≈ 65 711', { t: 25 }], ['Hvor mye er renter?', 5711, 'kr', '65 711 − 60 000 = 5711', { t: 25 }]]],
      [2, 'Kalkyle i arket', 'Selvkost er 3200 kr i B2. Fortjenesten er 25 % i B3, og mva. er 25 % i B4.', [['Hvilken formel gir prisen uten mva.?', '=B2*(1+B3)', '', '25 % lagres som 0,25 i arket.', F('=B2+B3', '=B2*(1+B3)', '=B2*B3')], ['Hva blir den?', 4000, 'kr', '3200 · 1,25 = 4000'], ['Hva blir prisen med mva.?', 5000, 'kr', '4000 · 1,25 = 5000']]],
      [2, 'Hva blir mest synlig?', 'Du har målt 30 deler og vil vise resultatet.', [['Du vil vise om målingene endrer seg fra første til siste del. Hvilket diagram velger du?', 'linjediagram', '', 'Rekkefølgen betyr noe, så et linjediagram passer.', F('linjediagram', 'sektordiagram')], ['Kravet er 12,0 ± 0,1. Hvilken formel teller deler som er for store?', '=ANTALL.HVIS(B2:B31; ">12,1")', '', 'Øvre grensemål er 12,1.', F('=ANTALL.HVIS(B2:B31; ">12,1")', '=ANTALL.HVIS(B2:B31; 12,1)', '=STØRST(B2:B31)')]]],
      [3, 'Låneplan', 'Et serielån på 90 000 kr betales ned på 6 år med ett avdrag i året. Renta er 5 %. Lag planen i regneark.', [['Hvor stort er avdraget?', 15000, 'kr', '90 000 : 6 = 15 000'], ['Hva betaler du i år 3?', 18000, 'kr', 'Restlånet er 60 000. 15 000 + 60 000 · 0,05 = 18 000'], ['Hvor mye betaler du i renter til sammen?', 15750, 'kr', '(90 000 + 75 000 + 60 000 + 45 000 + 30 000 + 15 000) · 0,05 = 15 750']]],
      [3, 'Vis hva du har gjort', 'Du har løst en oppgave i regneark.', [['Hva bør være med i besvarelsen?', null, '', 'Arket med overskrifter og enheter, formlene du har brukt, og et svar skrevet som en setning. Bare et tall er ikke nok.', { aapen: true }], ['Du bytter mva. fra 25 % til 15 % i én celle, og hele tilbudet endrer seg. Hvorfor virker det?', null, '', 'Formlene viser til cellen med mva. De regnes på nytt når tallet i cellen endres.', { aapen: true }]]]
    ] }
  ],
  oppdrag: { type: 'skjema', navn: 'Verkstedoppdrag: Timeliste i regneark', kort: 'bygg et ark som regner for deg',
    intro: 'Lag en timeliste for tre dager i praksis. Regnearket skal finne lønna for hver dag og for alle dagene til sammen.',
    steg: ['Sett timelønna i en egen celle øverst.', 'Lag kolonner for dag, timer, overtid og lønn.', 'Skriv én formel for lønn, og kopier den nedover. Lås cellen med timelønna.', 'Bruk SUMMER til å finne lønna for alle dagene.', 'Sjekk tallene her. Er de like, virker arket.'],
    rad: 'Dag', antall: 3, felt: [['a', 'Hvilken dag', 'text'], ['l', 'Timelønn (kr)', 'decimal'], ['t', 'Vanlige timer', 'decimal'], ['o', 'Overtid, 50 % (timer)', 'decimal']], kol: ['Lønn (kr)'],
    regn: x => x.l > 0 && x.t >= 0 && x.o >= 0 ? `${komma(+(x.l * x.t + x.l * 1.5 * x.o).toFixed(2))} kr i bruttolønn.` : null,
    snakk: ['Hva må dere endre hvis timelønna øker?', 'Hvordan kan dere se at en formel er kopiert feil?'] }
});
}
