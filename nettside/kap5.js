// Kapittel 5. Alt innholdet til boka og nettsiden ligger her. Forklaring av formatet står i felles.js.
{
const DIA = { v: ['stolpediagram', 'sektordiagram', 'linjediagram'] };
kapittel({
  bilde: () => FIG.stolper(),
  nr: 5, navn: 'Statistikk',
  intro: 'Et verksted teller avvik, måler deler og fører timer. Tallene hjelper bare når du får orden på dem. Her lærer du å lage tabeller og diagrammer, finne gjennomsnitt og se når noen prøver å lure deg med tall.',
  maal: ['samle data og lage frekvenstabell', 'lage og lese diagrammer', 'vurdere om et diagram er riktig framstilt', 'finne sentralmål og spredningsmål'],
  deler: [
  { id: '5-1', kort: 'Frekvenstabeller', nr: '5.1', navn: 'Undersøkelser og frekvenstabeller', rb: 'side 39',
    hvorfor: 'Skal du finne ut hvilke feil som skjer oftest, må du telle på en ordentlig måte.',
    slik: ['Bestem hva du vil finne ut, og hvem eller hva du skal undersøke.', 'Lag klare svaralternativer som ikke overlapper.', 'Tell opp, og skriv antallet i en tabell. Antallet kalles frekvens.', 'Sjekk at summen av frekvensene er lik antall svar.'],
    regelnavn: 'Frekvens',
    regel: ['Frekvens: hvor mange ganger en verdi forekommer.', `Relativ frekvens = ${br('frekvens', 'antall i alt')}. Ofte skrives den i prosent.`, 'Alle de relative frekvensene er til sammen 1, eller 100 %.', 'Kumulativ frekvens: legg sammen nedover i tabellen.'],
    fig: 'telling', tab: 'avvik',
    eks: [
      { o: 'I tabellen er 8 av 20 avvik målefeil. Finn den relative frekvensen.', l: [`${br('8', '20')} = 0,40 = <b>40 %</b>`] },
      { o: 'Hvor mange avvik er målefeil eller riper? Bruk den kumulative frekvensen.', l: ['Kumulativ frekvens for riper: 8 + 6 = <b>14 avvik</b>'] }],
    feil: ['Aldersgrupper: 15–20 år og 20–25 år', 'En på 20 år passer i begge gruppene. Skriv 15–19 år og 20–24 år.'],
    kan: ['lage spørsmål med klare svar', 'lage en frekvenstabell', 'regne ut relativ frekvens', 'forklare kumulativ frekvens'],
    oppg: [
      [1, 'Vernesko til lærlingene', 'Verkstedet skal kjøpe vernesko til 12 lærlinger. Størrelsene er 41, 42, 42, 43, 41, 44, 42, 43, 42, 45, 43, 42.', [['Hva er frekvensen til 42?', 5, '', 'Tallet 42 står 5 ganger.'], ['Hva er frekvensen til 43?', 3, '', 'Tallet 43 står 3 ganger.'], ['Hvor mange trenger større sko enn 43?', 2, 'lærlinger', '44 og 45. Det er 2 lærlinger.']]],
      [1, 'Relativ frekvens', 'Finn den relative frekvensen i prosent.', [['6 av 24 biler', 25, '%', '6 : 24 = 0,25 = 25 %'], ['9 av 30 biler', 30, '%', '9 : 30 = 0,30 = 30 %'], ['12 av 200 deler', 6, '%', '12 : 200 = 0,06 = 6 %']]],
      [1, 'Godt spørsmål?', 'Er svaralternativene gode?', [['Alder på bilen i år: 0–5, 5–10, 10–15', 'Nei', '', 'En bil på 5 år passer i to grupper, og det mangler svar for biler over 15 år.', JN], ['Antall nye dekk: 0, 1, 2, 3 eller flere', 'Ja', '', 'Alle har nøyaktig ett svar som passer.', JN]]],
      [2, 'Verktøy som mangler', 'En telling viser: 9 bits, 6 piper, 3 tenger og 2 meterstokker mangler.', [['Hvor mange ting mangler i alt?', 20, 'ting', '9 + 6 + 3 + 2 = 20'], ['Hvor mange prosent er bits?', 45, '%', '9 : 20 = 0,45'], ['Hva er den kumulative frekvensen etter bits, piper og tenger?', 18, '', '9 + 6 + 3 = 18']]],
      [2, 'Tid på dekkskift', 'Tabellen viser hvor lang tid et dekkskift tok: 0–9 min: 7 biler. 10–19 min: 11 biler. 20–29 min: 5 biler. 30 min eller mer: 2 biler.', [['Hvor mange biler er det i alt?', 25, 'biler', '7 + 11 + 5 + 2 = 25'], ['Hvor mange biler tok mindre enn 20 min?', 18, 'biler', '7 + 11 = 18'], ['Hvor mange prosent er det?', 72, '%', '18 : 25 = 0,72']]],
      [2, 'Fra prosent til antall', '60 lærlinger svarte på hva de helst vil jobbe med. 35 % svarte «bil», 40 % «industri» og resten «sveising».', [['Hvor mange svarte «bil»?', 21, 'lærlinger', '60 · 0,35 = 21'], ['Hvor mange prosent svarte «sveising»?', 25, '%', '100 − 35 − 40 = 25'], ['Hvor mange svarte «sveising»?', 15, 'lærlinger', '60 · 0,25 = 15']]],
      [3, 'Hvem spør du?', 'Du vil vite hvor mange på skolen som vil ha lengre åpningstid på verkstedet.', [['Hvorfor er det dumt å bare spørre dem som er på verkstedet nå?', null, '', 'De som er der, bruker verkstedet mye. De svarer kanskje annerledes enn resten av skolen. Utvalget bør trekkes tilfeldig.', { aapen: true }], ['Du spør 40 av 320 elever. Hvor mange prosent er det?', 12.5, '%', '40 : 320 = 0,125'], ['28 av de 40 vil ha lengre åpningstid. Hvor mange elever tyder det på i hele skolen?', 224, 'elever', '28 : 40 = 0,70 og 320 · 0,70 = 224']]],
      [3, 'Hull i tabellen', 'I en tabell med relativ frekvens er A 0,30, B 0,45 og C ukjent. Det finnes bare A, B og C.', [['Hva er den relative frekvensen til C?', 0.25, '', '1 − 0,30 − 0,45 = 0,25'], ['Frekvensen til B er 36. Hvor mange er det i alt?', 80, '', '36 : 0,45 = 80'], ['Hva er frekvensen til C?', 20, '', '80 · 0,25 = 20']]]
    ] },
  { id: '5-2', kort: 'Diagrammer', tettOppg: true, nr: '5.2', navn: 'Diagrammer', rb: 'side 40',
    hvorfor: 'Et godt diagram viser på et øyeblikk det du må lete etter i en tabell.',
    slik: ['Velg diagram: stolper for å sammenligne, sektor for deler av en helhet, linje for utvikling over tid.', 'Sett navn og enhet på aksene.', 'Start den loddrette aksen på 0 når du bruker stolper.', 'Gi diagrammet en tittel som sier hva det viser.'],
    regelnavn: 'Hvilket diagram passer?',
    regel: ['Stolpediagram: sammenligne grupper.', 'Linjediagram: se utvikling over tid.', `Sektordiagram: vise deler av en helhet. Vinkel = ${br('frekvens', 'antall i alt')} · 360°`, 'Histogram: målinger i grupper med like bredder. Stolpene står inntil hverandre.'],
    fig: 'trediagram',
    eks: [
      { o: '9 av 30 biler er elbiler. Hvor stor vinkel får elbilene i et sektordiagram?', l: [`${br('9', '30')} · 360° = 0,30 · 360° = <b>108°</b>`] },
      { o: 'Du har målt strømbruken hver måned i et år. Hvilket diagram velger du?', l: ['Tallene viser utvikling over tid.', 'Et <b>linjediagram</b> passer best.'] }],
    feil: ['40 % gir en vinkel på 40°', 'Hele sirkelen er 360°, ikke 100°. 40 % er 0,40 · 360° = 144°.'],
    kan: ['velge riktig diagram', 'lese av et diagram', 'regne ut vinkler i et sektordiagram', 'lage diagram i et regneark'],
    oppg: [
      [1, 'Les stolpene', 'Diagrammet viser antall reparasjoner per dag.', [['Hvor mange reparasjoner var det på onsdag?', 9, '', 'Stolpen for onsdag går opp til 9.'], ['Hvilken dag var det færrest?', 'mandag', '', 'Mandag har den laveste stolpen, 4.', { v: ['mandag', 'tirsdag', 'torsdag', 'fredag'] }], ['Hvor mange var det i hele uka?', 32, '', '4 + 6 + 9 + 8 + 5 = 32']], () => FIG.stolper([['Man', 4], ['Tir', 6], ['Ons', 9], ['Tor', 8], ['Fre', 5]], 'Reparasjoner', 10, 2)],
      [1, 'Velg diagram', 'Hvilket diagram passer best?', [['Temperaturen i en ovn hvert tiende minutt', 'linjediagram', '', 'Dette er utvikling over tid.', DIA], ['Hvordan 100 kr av en regning er delt på deler, arbeid og mva.', 'sektordiagram', '', 'Dette er deler av en helhet.', DIA], ['Antall biler av fem ulike merker', 'stolpediagram', '', 'Du skal sammenligne grupper.', DIA]]],
      [1, 'Vinkel i sektor', 'Finn vinkelen.', [['50 %', 180, '°', '0,50 · 360 = 180'], ['25 %', 90, '°', '0,25 · 360 = 90'], ['10 %', 36, '°', '0,10 · 360 = 36']]],
      [2, 'Tida på verkstedet', 'En arbeidsdag på 8 timer går til: 5 timer maskin, 2 timer montering og 1 time rydding. Finn vinklene i et sektordiagram.', [['Maskin', 225, '°', '5 : 8 · 360 = 225'], ['Montering', 90, '°', '2 : 8 · 360 = 90'], ['Rydding', 45, '°', '1 : 8 · 360 = 45']]],
      [2, 'Olje som kjøles', 'Diagrammet viser temperaturen i en olje.', [['Hva var temperaturen etter 20 min?', 60, '°C', 'Les av på 20 min.'], ['Hvor mye sank temperaturen de første 10 minuttene?', 25, '°C', '100 − 75 = 25'], ['Når sank temperaturen fortest?', 'De første 10 min', '', 'Der er linja brattest.', { v: ['De første 10 min', 'Fra 10 til 20 min', 'De siste 10 min'] }]], () => FIG.linje()],
      [2, 'Fra vinkel til prosent', 'I et sektordiagram over 40 verktøy er en sektor 126°.', [['Hvor mange prosent er det?', 35, '%', '126 : 360 = 0,35'], ['Hvor mange verktøy er det?', 14, 'verktøy', '40 · 0,35 = 14']]],
      [3, 'Histogram', 'Lengden på 50 bolter er målt. 39,0–39,4 mm: 4 bolter. 39,5–39,9 mm: 19 bolter. 40,0–40,4 mm: 21 bolter. 40,5–40,9 mm: 6 bolter.', [['Hvor mange prosent er 40,0 mm eller lengre?', 54, '%', '(21 + 6) : 50 = 0,54'], ['Kan du se på tabellen hvor lang den lengste bolten er?', 'Nei', '', 'Du vet bare at den er fra 40,5 mm til 40,9 mm.', JN], ['Hvorfor står stolpene i et histogram inntil hverandre?', null, '', 'Gruppene følger etter hverandre på en tallinje. Det er ingen hull mellom dem.', { aapen: true }]]],
      [3, 'Lag det selv', 'Et verksted hadde 24 oppdrag i januar, 30 i februar, 27 i mars og 39 i april.', [['Hvor mange oppdrag var det i alt?', 120, 'oppdrag', '24 + 30 + 27 + 39 = 120'], ['Hvor stor vinkel får april i et sektordiagram?', 117, '°', '39 : 120 · 360 = 117'], ['Lag et diagram i regneark. Hvilket valgte du, og hvorfor?', null, '', 'Linjediagram eller stolpediagram viser utviklingen godt. Sektordiagram viser bare andelen hver måned har.', { aapen: true }]]]
    ] },
  { id: '5-3', kort: 'Kritisk lesing', nr: '5.3', navn: 'Vurdere diagrammer kritisk', rb: 'side 41',
    hvorfor: 'Riktige tall kan gi feil inntrykk. Du må se forskjellen før du tror på reklamen.',
    slik: ['Les tittelen. Hva skal diagrammet vise?', 'Se på den loddrette aksen. Starter den på 0?', 'Se på den vannrette aksen. Er avstanden mellom årene lik?', 'Finn tallene, og regn ut den virkelige forskjellen.'],
    regelnavn: 'Vanlige triks',
    regel: ['Aksen starter ikke på 0, så en liten forskjell ser stor ut.', 'Akser uten tall eller enhet.', 'Ujevne hopp på aksen, for eksempel 2015, 2020, 2021.', 'Bare de tallene som passer, er tatt med.', 'Figurer som vokser i både bredde og høyde.', 'Få personer er spurt, eller vi får ikke vite hvor mange.'],
    fig: 'kuttet',
    eks: [
      { o: 'Merke A varer 96 timer og merke B 100 timer. I diagrammet er stolpen til B dobbelt så høy. Hva er galt?', l: ['Aksen starter på 92 og ikke på 0.', `B varer bare ${br('4', '96')} ≈ <b>4 % lenger</b>.`] },
      { o: '«9 av 10 anbefaler produktet.» Hva bør du spørre om?', l: ['Hvor mange er spurt, og hvem er de?', 'Er det 10 kunder som fikk produktet gratis, sier det lite.'] }],
    feil: ['Stolpen er dobbelt så høy, så tallet er dobbelt så stort', 'Det stemmer bare når aksen starter på 0. Les alltid tallene.'],
    kan: ['finne ut hvor aksen starter', 'regne ut den virkelige forskjellen', 'finne ujevne akser', 'forklare hvorfor et diagram gir feil inntrykk'],
    oppg: [
      [1, 'Se på aksen', 'Diagrammet viser prisen i kroner på to drillmaskiner.', [['Hva koster drill A?', 1040, 'kr', 'Les av tallet over stolpen.'], ['Hvor starter den loddrette aksen?', 1000, 'kr', 'Det nederste tallet på aksen er 1000.'], ['Er drill B dobbelt så dyr som drill A?', 'Nei', '', '1080 kr er bare litt mer enn 1040 kr.', JN]], () => FIG.stolper([['Drill A', 1040], ['Drill B', 1080]], 'Pris i kroner', 1100, 20, 1000)],
      [1, 'Hva er trikset?', 'Hva er galt?', [['Årene på aksen er 2010, 2020, 2021 og 2022, med lik avstand mellom.', 'Ujevne hopp', '', 'Det er 10 år mellom de to første, men bare 1 år mellom de andre.', { v: ['Ujevne hopp', 'Mangler enhet', 'For få spurte'] }], ['«80 % er fornøyd», og 5 personer er spurt.', 'For få spurte', '', '80 % av 5 er bare 4 personer.', { v: ['Ujevne hopp', 'Mangler enhet', 'For få spurte'] }]]],
      [1, 'Virkelig forskjell', 'Hvor mange prosent har tallet økt?', [['Fra 500 til 510', 2, '%', '10 : 500 = 0,02'], ['Fra 80 til 84', 5, '%', '4 : 80 = 0,05']]],
      [2, 'Reklame for olje', 'En reklame sier at en ny olje gir 25 % mindre slitasje. I testen sank slitasjen fra 0,08 mm til 0,06 mm.', [['Stemmer 25 %?', 'Ja', '', '0,02 : 0,08 = 0,25', JN], ['Hvor mange millimeter er forskjellen?', 0.02, 'mm', '0,08 − 0,06 = 0,02'], ['Skyvelæret kan vise 0,02 mm feil. Hva betyr det for resultatet?', null, '', 'Forskjellen er like stor som målefeilen. Testen er for usikker til å si at oljen er bedre.', { aapen: true }]]],
      [2, 'Ulykker på to arbeidsplasser', 'Firma A har 12 skader og 400 ansatte. Firma B har 6 skader og 100 ansatte.', [['Hvor mange prosent skader er det i firma A?', 3, '%', '12 : 400 = 0,03'], ['Hvor mange prosent er det i firma B?', 6, '%', '6 : 100 = 0,06'], ['Hvor er det størst risiko for skade?', 'Firma B', '', 'Firma B har færre skader, men dobbelt så stor andel.', { v: ['Firma A', 'Firma B'] }]]],
      [2, 'Figurer som vokser', 'Salget er doblet. I et diagram vises det med en oljetønne som er tegnet dobbelt så høy og dobbelt så bred.', [['Hvor mange ganger så stort areal har den nye tegningen?', 4, 'ganger', '2 · 2 = 4'], ['Hvilket inntrykk gir det?', 'For stor økning', '', 'Arealet er fire ganger så stort, men salget er bare doblet.', { v: ['For stor økning', 'For liten økning', 'Riktig økning'] }]]],
      [3, 'Kuttet akse', 'Et stolpediagram starter på 40. Stolpe A viser 50, og stolpe B viser 60.', [['Hvor mange ganger så høy ser stolpe B ut?', 2, 'ganger', '(60 − 40) : (50 − 40) = 20 : 10 = 2'], ['Hvor mange prosent større er B i virkeligheten?', 20, '%', '10 : 50 = 0,20']]],
      [3, 'Skriv om overskriften', 'En avis skriver: «Eksplosiv vekst i katalysatortyverier.» Tallene er 41 saker i fjor og 45 i år.', [['Hvor mange prosent er økningen? Rund av til én desimal.', 9.8, '%', '4 : 41 · 100 % ≈ 9,8 %', { t: 0.06 }], ['Skriv en bedre overskrift.', null, '', 'For eksempel: «Fire flere katalysatortyverier enn i fjor». Overskriften bør vise hvor stor endringen er.', { aapen: true }]]]
    ] },
  { id: '5-4', kort: 'Sentralmål', nr: '5.4', navn: 'Sentralmål', rb: 'side 41 og 42',
    hvorfor: 'Ett tall kan si noe om mange målinger. Men du må velge riktig tall.',
    slik: ['Gjennomsnitt: Legg sammen alle verdiene, og del på hvor mange det er.', 'Median: Skriv verdiene i stigende rekkefølge, og finn den midterste.', 'Er det to i midten, tar du gjennomsnittet av dem.', 'Typetall: Finn verdien som forekommer flest ganger.'],
    regelnavn: 'Tre sentralmål',
    regel: [`Gjennomsnitt = ${br('summen av verdiene', 'antall verdier')}`, 'Median: den midterste verdien når tallene står i rekkefølge.', 'Typetall: verdien det er flest av.', 'Et veldig høyt eller lavt tall endrer gjennomsnittet mye, men medianen lite.'],
    fig: 'sentral',
    eks: [
      { o: 'Fem deler veier 12 g, 15 g, 11 g, 15 g og 17 g. Finn gjennomsnitt, median og typetall.', l: ['Sum: 70 g, og 70 : 5 = <b>14 g</b>', 'I rekkefølge: 11, 12, <b>15</b>, 15, 17', 'Median <b>15 g</b> og typetall <b>15 g</b>'] },
      { o: 'I en tabell er det 3 dager med 2 feil og 7 dager med 1 feil. Finn gjennomsnittet.', l: ['3 · 2 + 7 · 1 = 13 feil', '13 : 10 dager = <b>1,3 feil per dag</b>'] }],
    feil: ['Medianen av 9, 2, 5 er 2, fordi 2 står i midten', 'Du må sortere først: 2, 5, 9. Medianen er 5.'],
    kan: ['regne ut gjennomsnitt', 'finne medianen', 'finne typetallet', 'velge sentralmål som passer'],
    oppg: [
      [1, 'Gjennomsnitt', 'Finn gjennomsnittet.', [['4, 6, 8, 10', 7, '', '28 : 4 = 7'], ['12, 15, 18', 15, '', '45 : 3 = 15'], ['2, 3, 3, 5, 7', 4, '', '20 : 5 = 4']]],
      [1, 'Median', 'Finn medianen.', [['7, 3, 9, 4, 5', 5, '', 'Sortert: 3, 4, 5, 7, 9'], ['10, 2, 6, 8', 7, '', 'Sortert: 2, 6, 8, 10. (6 + 8) : 2 = 7'], ['1, 1, 2, 50, 3', 2, '', 'Sortert: 1, 1, 2, 3, 50']]],
      [1, 'Typetall', 'Finn typetallet.', [['8, 10, 10, 12, 13', 10, '', '10 står to ganger.'], ['M6, M8, M8, M10, M8, M6', 'M8', '', 'M8 står tre ganger.', { v: ['M6', 'M8', 'M10'] }]]],
      [2, 'Feil per dag', 'Et verksted fører feil i 20 dager. 0 feil: 8 dager. 1 feil: 6 dager. 2 feil: 4 dager. 3 feil: 2 dager.', [['Hvor mange feil er det i alt?', 20, 'feil', '0 · 8 + 1 · 6 + 2 · 4 + 3 · 2 = 20'], ['Finn gjennomsnittet per dag.', 1, 'feil', '20 : 20 = 1'], ['Finn medianen.', 1, 'feil', 'Dag nummer 10 og 11 i sortert rekkefølge har begge 1 feil.'], ['Finn typetallet.', 0, 'feil', '0 feil er vanligst, med 8 dager.']]],
      [2, 'Lønn i en liten bedrift', 'Seks ansatte tjener 480 000 kr, 490 000 kr, 500 000 kr, 510 000 kr, 520 000 kr og 1 400 000 kr.', [['Finn gjennomsnittet.', 650000, 'kr', '3 900 000 : 6 = 650 000'], ['Finn medianen.', 505000, 'kr', '(500 000 + 510 000) : 2 = 505 000'], ['Hvilket mål beskriver en vanlig ansatt best?', 'median', '', 'Bare én av seks tjener mer enn gjennomsnittet.', { v: ['gjennomsnitt', 'median'] }]]],
      [2, 'Måling av aksel', 'Du måler 24,98 mm, 25,02 mm, 25,01 mm, 24,97 mm og 25,02 mm.', [['Finn gjennomsnittet.', 25, 'mm', '125,00 : 5 = 25,00', { t: 0.001 }], ['Finn medianen.', 25.01, 'mm', 'Sortert: 24,97, 24,98, 25,01, 25,02, 25,02', { t: 0.001 }]]],
      [3, 'Tallet som mangler', 'Gjennomsnittet av fem målinger er 40 mm. Fire av dem er 38 mm, 41 mm, 42 mm og 39 mm.', [['Hva er summen av alle fem?', 200, 'mm', '5 · 40 = 200'], ['Hva er den femte målingen?', 40, 'mm', '200 − 160 = 40']]],
      [3, 'To skift', 'Dagskiftet har 12 ansatte og lager i gjennomsnitt 50 deler hver. Kveldsskiftet har 8 ansatte og lager 40 deler hver.', [['Hvor mange deler blir laget i alt?', 920, 'deler', '12 · 50 + 8 · 40 = 600 + 320 = 920'], ['Hva er gjennomsnittet for alle 20?', 46, 'deler', '920 : 20 = 46'], ['Hvorfor er svaret ikke 45?', null, '', 'Det er flere på dagskiftet. Derfor trekker de gjennomsnittet mot 50.', { aapen: true }]]]
    ] },
  { id: '5-5', kort: 'Spredning', nr: '5.5', navn: 'Spredningsmål', rb: 'side 42',
    hvorfor: 'To maskiner kan ha samme gjennomsnitt, men den ene lager jevne deler og den andre bommer hele tiden. Spredningen viser forskjellen.',
    slik: ['Finn den største og den minste verdien.', 'Trekk den minste fra den største. Da har du variasjonsbredden.', 'Skriv verdiene i et regneark eller i GeoGebra.', 'Bruk kommandoen for standardavvik, og sammenlign.'],
    regelnavn: 'Spredning',
    regel: ['Variasjonsbredde = største verdi − minste verdi', 'Standardavvik: omtrent hvor langt verdiene ligger fra gjennomsnittet.', 'Lite standardavvik betyr jevne verdier. Stort standardavvik betyr stor spredning.', 'Regneark: =STDAV.P(A1:A5)', 'GeoGebra: Standardavvik({1, 2, 3})'],
    fig: 'spredning',
    eks: [
      { o: 'Fem mål er 9,8 mm, 10,1 mm, 10,0 mm, 10,3 mm og 9,9 mm. Finn variasjonsbredden.', l: ['10,3 mm − 9,8 mm = <b>0,5 mm</b>'] },
      { o: 'Finn standardavviket til 4, 6 og 8 med regneark.', l: ['Skriv tallene i A1, A2 og A3.', '=STDAV.P(A1:A3) gir <b>1,63</b>'] }],
    feil: ['Samme gjennomsnitt betyr at maskinene er like gode', 'Se på spredningen også. Den med minst spredning gir de jevneste delene.'],
    kan: ['finne variasjonsbredden', 'finne standardavviket digitalt', 'forklare hva standardavviket sier', 'sammenligne to sett med målinger'],
    oppg: [
      [1, 'Variasjonsbredde', 'Finn variasjonsbredden.', [['3, 8, 5, 12, 7', 9, '', '12 − 3 = 9'], ['20,1 mm, 19,8 mm, 20,0 mm, 20,3 mm', 0.5, 'mm', '20,3 − 19,8 = 0,5'], ['−4 °C, 2 °C, 7 °C', 11, '°C', '7 − (−4) = 11']]],
      [1, 'Hvem er jevnest?', 'Velg det settet som har minst spredning.', [['Sett A: 10, 10, 11, 9. Sett B: 5, 15, 2, 18.', 'Sett A', '', 'Tallene i sett A ligger tett.', { v: ['Sett A', 'Sett B'] }], ['Maskin 1 har standardavvik 0,08 mm. Maskin 2 har 0,02 mm.', 'Maskin 2', '', 'Lavest standardavvik gir jevnest deler.', { v: ['Maskin 1', 'Maskin 2'] }]]],
      [1, 'Bruk regneark', 'Finn standardavviket med STDAV.P. Rund av til to desimaler.', [['10, 12, 14, 16, 18', 2.83, '', '=STDAV.P gir 2,83', { t: 0.006 }], ['5, 5, 5, 5', 0, '', 'Alle tallene er like, så det er ingen spredning.', { t: 0.001 }]]],
      [2, 'To maskiner', 'Maskin A: 50,1 mm, 49,9 mm, 50,0 mm, 50,0 mm. Maskin B: 50,6 mm, 49,4 mm, 50,3 mm, 49,7 mm.', [['Finn gjennomsnittet for maskin A.', 50, 'mm', '200 : 4 = 50'], ['Finn gjennomsnittet for maskin B.', 50, 'mm', '200 : 4 = 50'], ['Finn variasjonsbredden for maskin B.', 1.2, 'mm', '50,6 − 49,4 = 1,2'], ['Kravet er (50,0 ± 0,2) mm. Hvilken maskin kan brukes?', 'Maskin A', '', 'Alle delene fra maskin B er utenfor kravet.', { v: ['Maskin A', 'Maskin B'] }]]],
      [2, 'Standardavvik på aksler', 'Fem aksler måler 20,02 mm, 19,98 mm, 20,01 mm, 19,99 mm og 20,00 mm. Bruk regneark.', [['Finn gjennomsnittet.', 20, 'mm', '100 : 5 = 20', { t: 0.001 }], ['Finn standardavviket. Rund av til tre desimaler.', 0.014, 'mm', '=STDAV.P gir 0,014', { t: 0.0006 }]]],
      [2, 'Leveringstid', 'Leverandør A bruker 4, 5, 5, 6 og 5 dager. Leverandør B bruker 1, 9, 2, 8 og 5 dager.', [['Finn gjennomsnittet for leverandør B.', 5, 'dager', '25 : 5 = 5'], ['Finn standardavviket for leverandør A. Rund av til to desimaler.', 0.63, 'dager', '=STDAV.P gir 0,63', { t: 0.006 }], ['Finn standardavviket for leverandør B. Rund av til to desimaler.', 3.16, 'dager', '=STDAV.P gir 3,16', { t: 0.006 }]]],
      [3, 'Én måling er feil', 'Du måler 30,1 mm, 29,9 mm, 30,0 mm, 30,2 mm og 39,8 mm. Den siste er skrevet feil. Den skulle vært 29,8 mm.', [['Hva er variasjonsbredden med feilen?', 9.9, 'mm', '39,8 − 29,9 = 9,9'], ['Hva er den uten feilen?', 0.4, 'mm', '30,2 − 29,8 = 0,4'], ['Hvor mye endrer gjennomsnittet seg når feilen rettes?', 2, 'mm', '(39,8 − 29,8) : 5 = 2']]],
      [3, 'Stabil prosess', 'En maskin lager deler med gjennomsnitt 60,00 mm og standardavvik 0,03 mm. Kravet er (60,0 ± 0,1) mm.', [['Hvor langt fra gjennomsnittet er tre standardavvik?', 0.09, 'mm', '3 · 0,03 = 0,09'], ['Er gjennomsnittet pluss tre standardavvik innenfor kravet?', 'Ja', '', '60,09 mm er mindre enn 60,1 mm.', JN], ['Gjennomsnittet flytter seg til 60,05 mm. Hvorfor er det et problem?', null, '', 'Da er gjennomsnittet pluss tre standardavvik 60,14 mm. Noen deler blir for store, selv om spredningen er den samme.', { aapen: true }]]]
    ] }
  ],
  tabeller: { avvik: [{ navn: 'Avvik på ett verksted i én måned', topp: ['Type avvik', 'Frekvens', 'Relativ frekvens', 'Kumulativ frekvens'], rader: [['Målefeil', '8', '40 %', '8'], ['Riper', '6', '30 %', '14'], ['Feil hull', '4', '20 %', '18'], ['Annet', '2', '10 %', '20']] }] },
  oppdrag: { type: 'skjema', navn: 'Verkstedoppdrag: Hvem måler jevnest?', kort: 'mål samme del og sammenlign spredning',
    intro: 'Tre elever måler den samme delen fem ganger hver med skyvelære. Ingen får se de andres tall før alle er ferdige.',
    steg: ['Velg en del på 20 til 60 mm. Merk hvor den skal måles.', 'Hver elev måler fem ganger. Ta skyvelæret av mellom hver gang.', 'Finn gjennomsnittet og variasjonsbredden for hver elev.', 'Lag et diagram i regneark som viser forskjellen.', 'Skriv inn målingene her og sjekk.'],
    rad: 'Elev', antall: 3, felt: [['a', 'Navn', 'text'], ['p', 'Måling 1', 'decimal'], ['q', 'Måling 2', 'decimal'], ['r', 'Måling 3', 'decimal'], ['s', 'Måling 4', 'decimal'], ['t', 'Måling 5', 'decimal']], kol: ['Snitt', 'Bredde'],
    regn: x => { const m = [x.p, x.q, x.r, x.s, x.t]; if (m.some(v => !(v > 0))) return null; const g = m.reduce((a, b) => a + b) / 5, s = Math.sqrt(m.reduce((a, b) => a + (b - g) ** 2, 0) / 5); return `Gjennomsnitt ${komma(+g.toFixed(3))} mm, variasjonsbredde ${komma(+(Math.max(...m) - Math.min(...m)).toFixed(3))} mm og standardavvik ${komma(+s.toFixed(3))} mm.`; },
    snakk: ['Hvem hadde minst spredning? Hva gjorde eleven for å få det til?', 'Kan en elev ha liten spredning, men likevel måle feil?'] }
});
}
