// Regner ut alle tallsvar og brøksvar på nytt, uavhengig av kapittelfilene
const { KAPITLER } = require('./last.js'); const π = Math.PI;
const snitt = a => a.reduce((x, y) => x + y) / a.length, sd = a => Math.sqrt(snitt(a.map(x => (x - snitt(a)) ** 2))), med = a => { const s = [...a].sort((x, y) => x - y), m = s.length / 2; return m % 1 ? s[m - .5] : (s[m - 1] + s[m]) / 2; };
const ann = (lån, r, n) => { let lav = 0, høy = lån * 2; for (let i = 0; i < 80; i++) { const T = (lav + høy) / 2; let g = lån; for (let k = 0; k < n; k++) g = g * (1 + r) - T; if (g > 0) lav = T; else høy = T; } return lav; };
const DRE = [25.01,24.98,25.03,25.06,25,24.99,25.04,25.02,25.07,25];
const SKO = [41,42,42,43,41,44,42,43,42,45,43,42], DAG = [...Array(8).fill(0),...Array(6).fill(1),...Array(4).fill(2),3,3], LONN = [48e4,49e4,5e5,51e4,52e4,14e5];
const F = { 0: {
'Hva kommer først?':[6+2*5,20-12/4,(6+2)*5,18/3+4],'Desimaltall':[7.4+2.8,15-3.6,2.5*6,8.4/4],'Flytt kommaet':[3.7*10,.45*100,62/10,850/1000],
'Skruer i esker':[5*24,5*24+17],'Vekta på lasset':[6*3.5,4*2.2,6*3.5+4*2.2],'Potens og brøkstrek':[3**2+4,2*5**2,(12+8)/4,30/(2*5)],'Kalkulatoren':[14+6/2,(14+6)/2],
'Lønn':[7.5*5,7.5*5*200,7.5*5*200+2*300],'Kapp og svinn':[4*.65+.02,3-(4*.65+.02),(3-(4*.65+.02))*1000],'Ett regnestykke':[(3*48-12)/6],'Trapesformet plate':[(80+50)*40/2,80+50*40/2,2600-1080],
'Opp og ned':[4-9,-6+10,-3-5,-8+3],'To tegn etter hverandre':[7- -2,5+ -8,-4- -6],'Gange og dele':[3*-5,-4*-6,-20/4,-18/-3],'Kald morgen':[19- -7,-7-5],
'Avvik fra målet':[49.8-50,50.3-50,50-.05],'Driftskontoen':[1200-1850,1200-1850+2000],'Kjøling av en aksel':[-38-22,(-38-22)/20],'Rekkefølge med minus':[-2+3*-4,(-2+5)*-4,10-2*-3],
'Snitt av avvik':[.03-.02-.04+.01-.03,(.03-.02-.04+.01-.03)/5,25+(.03-.02-.04+.01-.03)/5],'Lim i kulda':[4-4*1.5,(4+5)/1.5],
'Del av et tall':[60/4,40*3/5,90*2/3],'Til desimaltall':[1/2,3/4,1/5,7/10],'Forkort':[4/8,6/9,15/20],'Samme nevner':[1/5+3/5,7/8-2/8,3/7+2/7],'Tanken':[60*3/4,60/4],
'Ulike nevnere':[1/2+1/4,3/4-1/8,1/3+1/6],'Nøkler i tommer':[3/8*25.4,5/8*25.4],'Gange og dele brøk':[1/2*3/4,2/3*3/5,(1/2)/(1/4)],'Blandede tall':[7/4,1.5,1.25*25.4],'Olje igjen':[4*2/5,1-2/5,4*3/5],
'To kutt':[3.6*2/3,3.6*2/3*3/4,2/3*3/4],'Hvilket bor er størst?':[3/8-5/16,(3/8-5/16)*25.4],
'Én desimal':[4.3,12.6,.9,8],'To desimaler':[3.15,25.4,.04],'Hele tall':[49,199,1250],'Bolter på tilbud':[40*12,38*12.5],'Opp eller ned?':[Math.ceil(50/8),Math.floor(6/.7),Math.floor(750/40)],
'Avrunding av π':[π*80,3*80,π*80-240],'Tre like biter':[10/3,3*3.33,(10-3*3.33)*100],'Liten feil, mange deler':[40*2.46,40*2.5,40*2.5-40*2.46],
'Holder budsjettet?':[20*90+6*40+5*800,19*88+6*43+4.5*795],'Feil på kalkulatoren':[3*5*8,3.2*4.8*7.8],
}, 1: {
'Hvor mange deler?':[1+4,2+3,1+2+3],'Maling og herder':[10/5,10*4/5,10/5],'Du har konsentratet':[2*3,2*4],'Bolter og muttere':[40*30/20],'Avfetting':[5000/10,5*9/10],'Totaktsolje':[4000/50,100*50/1e3],
'Støp til løftebukk':[240/6,240*2/6,240*3/6],'Messing':[250*.6,250*.4],'Tannhjul':[2*45/15],'For lite herder':[400*2/5,140*5/2,140*7/2],'Sterkere blanding':[12/6,12*5/6,10/4-2],
'Pris per enhet':[150/6,360/4,240/20],'Bremseskiver':[60/5,60/5*8],'Målestokk 1 : 10':[70,25],'Hvilket tilbud?':[210/6,320/10],'Tid per del':[42/3,42/3*10,Math.floor(7*60/14)],'Diesel':[45/600*100,45/600*240],
'Brakett på tegning':[64*5,28*5,15/5],'Finn målestokken':[900/(1500/75)],'Flere hender':[4*6,4*6/3],'Areal i målestokk':[40*30,4*3,1200/12],
'Som desimaltall':[.25,.07,.125,1.5],'Prosent i hodet':[450*.1,36*.5,80*.25,700*.01],'Hvor mange prosent?':[20/50*100,9/36*100,3/60*100],'Drill på salg':[900*.2,900*.8],'Promille':[5/1e3,2000*5/1e3,20/1e3*100],
'Kontroll av deler':[6/240*100],'Merking av bolter':[500*.6,1200*.9],'Rustfritt stål':[25*.18,25*.08,100-26,25*.74],'Fall på rør':[6000*20/1e3,45/3000*1e3],'Svinn på stang':[60*.08,60*.92],'Finn helheten':[60/.3,12/.05],
'Lønnsslipp':[24000*.17,24000*.83,2988/(24000*.83)*100],'Kjøp nok':[92,46/.92],'Frostvæske':[3,5,5/12*100],
'Finn vekstfaktoren':[1.2,1.04,.85,.975],'Les vekstfaktoren':[30,7,40],'Ny pris':[400*1.1,250*.8,1200*1.25],'Endring i prosent':[10/50*100,10/200*100,-20/80*100],'Med og uten mva.':[480*1.25,1500/1.25,1500-1500/1.25],
'Slitt kappeskive':[125-110,15/125*100],'Pris på rør':[9/60*100,69*.9],'Prosent og prosentpoeng':[90-80,10/80*100],'Før rabatten':[840/.7,840/.7-840],'Timelønn':[180*1.05,180*1.05*1.03],
'Opp og ned':[1.2*.8,2500*1.2*.8,(1-1.2*.8)*100],'Verditap på maskin':[200000*.85,200000*.85**3,Math.ceil(Math.log(.5)/Math.log(.85))],'Rabatt på rabatt':[.6*.9,(1-.6*.9)*100],'Like stor økning':[60500/50000,Math.sqrt(60500/50000),(Math.sqrt(60500/50000)-1)*100],
}, 2: {
'Til millimeter':[4*10,12.5*10,.6*1e3,2.35*1e3],'Til meter':[1850/1e3,75/100,90/1e3],'Masse':[3.5e3,.64,1800],
'Velg enhet':[],'Tid':[1.5*60,45/60,2.25*60],'Tommer':[16*25.4,25.4/2,508/25.4],'Kapping':[6e3,Math.floor(6000/450),6000-13*450],
'Sagsnittet teller':[12*453,6000-13*453],'Oljeskift':[(5-4.3)*1e3,Math.floor(208/4.3)],'Eske med bolter':[250*18,(250*18+350)/1e3],
'Feil på stopperen':[62,620-62],'Tre emner':[1240-1236,(1240+1238+1236)/3],'Lass på tilhengeren':[38.5,Math.floor((750-38.5)/47),15*47+38.5],
'Areal':[300,5,200,15000],'Dekkplate':[.8,.5,.4],'Verktøykasse':[30,30],'Plateinnkjøp':[1.25,Math.ceil(5.2/1.25),5*1.25-5.2],
'Tank med kjølevæske':[90*50*40,180,180*.7],'Motorvolum':[1.998,1998/4],'Maling':[.6*.4,.24*24,5.76/8],'Feil i bestillingen':[.36,3.6/.36,36000],
'Kasser i en container':[5.9*2.35*2.39,.6*.4*.4,Math.floor(5.9*2.35*2.39*.75/.096)],'Hydraulikksylinder':[π*2.5**2*40,π*2.5**2*40/1e3,π*2.5**2*40/1e3/6*60],
'Per enhet':[140/5,1080/12,240/8],'Fart':[75,36/3.6,5*3.6],'Aluminium':[27,270,2700],'Firkantstål':[6*3.1,24*.75,18*3.1],'Truck i hallen':[45/15,45/15*3.6],
'Fresing':[240/60,600/240,150],'Fylle tanken':[180/25,180/25*60],'Akselerasjon':[9/3.6,9/3.6/5],'Drivstoff':[24,24*.65,6.5],
'Hvilket metall?':[π*1.5**2*8,480/(π*1.5**2*8)],'To tilbud':[1020/12,440/5,3*30],'Lekkasje':[3*60/20,9*60*24/1e3],
'Usikker måling':[14.5,14.7],'Usikkerhet i prosent':[.1/5*100,.1/200*100],'Fem målinger':[(24.8+25.1+24.9+25+25.2)/5,(25.2-24.8)/2,.2/25*100],
'Trykkmåler':[.18,5.82,6.18],'To verktøy':[12.47-.01,12.5],'Usikkert areal':[199*99,201*101],
'Grensemål':[60.3,59.7,.6],'På grensen':[12.6,12.4],'Toleransetabellen':[.2,90.3,249.5],'Ulike avvik':[30.2,29.9,.3],'Toleranse i prosent':[.2,3.8,4.2],
'Måleserie':[[10.02,9.97,10.06,9.94,10.01].filter(x=>x>=9.95&&x<=10.05).length,10.06-9.94,(10.02+9.97+10.06+9.94+10.01)/5],
'Aksel i hull':[39.9,39.8,39.9-39.8,40.1-39.6],'Går den alltid inn?':[17.95-17.97,18.05-17.93],'Skiver på rad':[19.5,20.5],'Hull H7 og aksel h6':[20.021,19.987,20.021-19.987],
}, 3: {
'Rundt platen':[260,180,120],'Radius og diameter':[18,25],'Teip rundt et rør':[π*60,5*π*60],'Rammer':[4,12,2],'Halvsirkel':[π*5,π*5+10],'Ukjent rør':[440/π],
'Plate med runde hjørner':[2*160+2*60,2*π*20,440+40*π],'Enkle flater':[60*40,80*50/2,360],'Runde skiver':[25*π,16*π],'Beslag':[160,160*50/2],'Plate med fire hull':[6e4,100*π,6e4-400*π],'L-formet plate':[4e3,120*80-4e3],'Kløtsjskive':[30,π*(900-100)],'Runde emner av en plate':[Math.floor(2500/400)*Math.floor(1250/400),18*π*.04,(2.5*1.25-18*π*.04)/3.125*100],'Dobbel diameter':[(20/10)**2],
'Finn hypotenusen':[Math.hypot(3,4),Math.hypot(6,8),Math.hypot(5,12)],'Finn kateten':[Math.sqrt(100-36),Math.sqrt(289-64)],'Stigen':[Math.sqrt(25-1.4**2)],'Diagonal i en plate':[Math.hypot(2.4,1),Math.hypot(2.4,1)*1e3],'Avstand mellom hull':[Math.hypot(45,60)],'Kontroll av en ramme':[Math.hypot(800,600)],'Firkant av rundstål':[30*Math.SQRT2,50/Math.SQRT2],
'Den tredje vinkelen':[70,55],'Vinkelsummer':[180,360,540],'Rett linje og firkant':[55,360-270],'Like vinkler':[180-360/5,180-360/6,180-360/8],'Hull i en flens':[60,45,72],'Skjøt i hjørnet':[45,60],'Taket på hallen':[180-70,45],'Hvor mange kanter?':[30,360/30],
'Oljepanne':[1e3,1],'Kubisk kloss':[64,96],'Sylinder':[90*π],'Stålkloss':[100,780],'Aksel':[200*π,200*π*7.8/1e3],'Overflate av en verktøykasse':[2*(1500+1000+600),.62],'Aluminiumsrør':[π*100*(2.5**2-4),π*225*2.7/1e3],'Trakt og braketter':[π*15**2*30/3/1e3,8*4*.8*7.8*50/1e3],
'Fra tegning til virkelighet':[120,2],'Fra virkelighet til tegning':[8,80],'Forstørret tegning':[20,7],'Velg målestokk':[450,180],'Formlike trekanter':[3,15],'Høyden på krana':[12/1.6,2*12/1.6],'Tre ganger så stor':[9,27],'Plantegning':[1200/50,6*2500/1e4],
'Les koden':[225,45,17],'Felg i millimeter':[381,406.4,457.2],'Sidehøyde':[100,111],'Hele hjulet':[185*.65,381+2*185*.65,π*(381+2*185*.65)],'Runder på veien':[500,5e3],'Alder og last':[14,2025,2460],'Bytte dimensjon':[16*25.4+2*205*.55,(634.5-(16*25.4+2*205*.55))/634.5*100],'Fart og runder':[19,68.4]
}, 4: {
'Ett steg':[8,13,7,18],'To steg':[6,8,5],'x på begge sider':[12/3,15/3,8/4],'Parenteser':[16/2-3,10/2],'Rør i tre deler':[270/3,120],'Likninger med brøk':[(7-2)*4,10/(1/2+1/3),(15-1)/2],'To verksteder':[500/(900-800),4500],
'Sett inn':[210,7.8*20,26],'Fart, tid og strekning':[90,3],'Gjør om tiden først':[30/.5,20/.25,45/.75],'Snu og sett inn':[6,8,445/8.9],'Trekant med ukjent høyde':[60,60/12],'Radius fra areal':[Math.sqrt(50/π),20*Math.sqrt(50/π)],'Grafisk løsning':[(8-2)/2,5,3],
'Bremselengde':[.4*.4*50,18,50],'Pris på jobben':[2100],'Restlån':[4e4,6],'Stopplengde':[18,36,56],'Leie av lift':[4950,Math.floor(7800/750)],'Mål på temperatur':[68,180/1.8],'Fart og bremsespor':[Math.sqrt(144),10*Math.sqrt(2*72)],'Strøm til elbilene':[499,49/(.97-.9)],
'Finn konisiteten':[10,30,5],'Hva betyr 1 : 20?':[1,5],'Innstillingsvinkelen':[Math.atan(10/200)*180/π,Math.atan(4/160)*180/π],'Skaftet':[25,Math.atan(6/300)*180/π],'Finn den lille diameteren':[8,52],'Finn lengden':[12,60],'Vinkelen er kjent':[2*90*Math.tan(2*π/180),45-180*Math.tan(2*π/180)],'Innenfor kravet?':[Math.atan(4.2/160)*180/π],
'Finn turtallet':[3e4/(20*π),12e4/(50*π)],'Finn skjærehastigheten':[π*15,π*12],'Velg trinn':[9e4/(60*π)],'Er farten riktig?':[π*27],'To bor':[25e3/(5*π),25e3/(10*π)],'Slipeskive':[π*.23*6500/60,Math.floor(80*60/(π*.23)/100)*100],'Akselen blir tynnere':[π*32,π*20,1e5/(50*π)],
'Gjør om trykk':[300,2.5,4],'Kraft på areal':[300,1600],'Fra masse til kraft':[981,490.5],'Stempel':[.0025,2e3/.0025/1e3,8],'Trykkluftsylinder':[6e5,6e5*.002],'Jekken':[15,3750,600],'Vakuumløfter':[π*.15**2,1e4*π*.15**2,Math.ceil(280*9.81/(1e4*π*.15**2))],'Lastebil på mykt underlag':[117720,117720/.24/1e3,117720/1.2/1e3],
'Ohms lov':[12,3,24],'Effekt':[2300,60],'Energi':[12,4],'Tåler kursen dette?':[3680,3500/230],'To tannhjul':[150,600],'Strømregningen':[240,360],'Finn antall tenner':[1440*15/360,4],'Girkasse med to trinn':[600,200,(50/20)*(75/25)]
}, 5: {
'Vernesko til lærlingene':[...[42,43].map(x=>SKO.filter(y=>y===x).length),SKO.filter(y=>y>43).length],'Relativ frekvens':[25,30,6],'Verktøy som mangler':[20,45,18],'Tid på dekkskift':[25,18,1800/25],'Fra prosent til antall':[60*.35,25,15],'Hvem spør du?':[40/3.2,28/40*320],'Hull i tabellen':[.25,36/.45,20],
'Les stolpene':[9,32],'Vinkel i sektor':[180,90,36],'Tida på verkstedet':[225,90,45],'Olje som kjøles':[60,25],'Fra vinkel til prosent':[126/3.6,40*126/360],'Histogram':[27/50*100],'Lag det selv':[120,39/120*360],
'Se på aksen':[1040,1e3],'Virkelig forskjell':[2,5],'Reklame for olje':[.02],'Ulykker på to arbeidsplasser':[3,6],'Figurer som vokser':[4],'Kuttet akse':[2,20],'Skriv om overskriften':[400/41],
'Gjennomsnitt':[snitt([4,6,8,10]),snitt([12,15,18]),snitt([2,3,3,5,7])],'Median':[med([7,3,9,4,5]),med([10,2,6,8]),med([1,1,2,50,3])],'Typetall':[10],'Feil per dag':[DAG.reduce((a,b)=>a+b),snitt(DAG),med(DAG),0],'Lønn i en liten bedrift':[snitt(LONN),med(LONN)],'Måling av aksel':[snitt([24.98,25.02,25.01,24.97,25.02]),med([24.98,25.02,25.01,24.97,25.02])],'Tallet som mangler':[200,200-38-41-42-39],'To skift':[920,46],
'Variasjonsbredde':[9,.5,11],'Bruk regneark':[sd([10,12,14,16,18]),0],'To maskiner':[snitt([50.1,49.9,50,50]),snitt([50.6,49.4,50.3,49.7]),1.2],'Standardavvik på aksler':[20,sd([20.02,19.98,20.01,19.99,20])],'Leveringstid':[snitt([1,9,2,8,5]),sd([4,5,5,6,5]),sd([1,9,2,8,5])],'Én måling er feil':[9.9,.4,snitt([30.1,29.9,30,30.2,39.8])-snitt([30.1,29.9,30,30.2,29.8])],'Stabil prosess':[.09]
}, 6: {
'Lønn for uka':[3800,7500],'Overtidstillegg':[280,300,400],'Akkord':[1400,280],'Timelønn og årslønn':[507e3/1950,230*1950,507e3/12],'Lærlinglønn':[.4*48e4,.4*4e4,.1*4e4],'Uke med overtid':[8250,220*(4.5+4),220*(37.5+8.5)],'Mangler det noe?':[3240,(3024/2160-1)*100,216],'Fast lønn eller akkord':[240,75/30],
'Skattetrekk':[3e3,8e3],'Nettolønn':[14400,18600],'Feriepenger':[10200,24480],'Lønnsslippen':[31800,31800*.24,31800*.76],'To satser':[32640,38400,320e3*.018],'Fradrag før skatt':[29500,29500/4,29500*.75],'Hvor mange prosent?':[5300,100-21200/265,24e3/(21200/26500)],'Feriepenger og lønn':[85e3,10200,204e3*.12],
'Resultat':[1500,-800],'Avvik':[300,-300],'Hva koster bilen?':[700,1800,8400+13200],'Regnskap for et prosjekt':[18e3,18800,10],'Sparemål':[2500,8],'Få budsjettet i balanse':[1e3,1000/23],'Bedriften':[6e4,15e3,165e3/.75],
'Rente i ett år':[1500,11e3],'Penger på konto':[1e4*1.03**2,5e3*1.04**3],'Serielån':[2e4,24e3,23e3],'Annuitetslån i regneark':[ann(1e5,.05,5),5*ann(1e5,.05,5),5*ann(1e5,.05,5)-1e5],'Vente eller låne?':[12,3e3],'Billån med månedlig betaling':[ann(2e5,.0075,60),60*ann(2e5,.0075,60),1500,ann(2e5,.0075,60)-1500],'Når er beløpet doblet?':[4e4*1.06**10,Math.ceil(Math.log(2)/Math.log(1.06))],
'Avbetaling':[500,24*449-9e3],'Rente per måned':[90,360],'Gjeld som vokser':[8160,8e3*1.02**6,8e3*1.02**12],'Forbrukslån':[42300,12300,41],'Purring og inkasso':[985,38500/600],'Bare minstebeløpet':[200,9900],'Råd til en venn':[(1.019**12-1)*100],
'Til kroner':[580,1224],'Fra kroner':[2320/11.6,510/10.2],'Kurs for 100':[1.55,124],'Deler fra Tyskland':[39*11.8,135*11.8,1950-135*11.8],'Med mva.':[2100,2625],'Finn kursen':[11.5,13.39],'Kursen endrer seg':[4e3*11.97-4e3*11.4,(11.97/11.4-1)*100],'Deler fra Sverige':[2940/1.05,2205,2],
'Selvkost':[3e3,2800],'Legg til mva.':[1250,4500],'Ta bort mva.':[2e3,700],'Fortjeneste':[4800,6e3,1200],'Port til verkstedet':[1530,1530+420+5400,7350*1.375],'Svinn i kalkylen':[43.2,2592],'Fra pris til fortjeneste':[12e3,20,13500/1.25-1e4],'Hvor mange må du lage?':[300,20,9e3]
}, 7: {
'Løs i CAS':[28/4,8/.4,28/4],'Les punktet':[3,450],'Statistikk med liste':[snitt([12.1,11.8,12,12.3,11.8]),med([12.1,11.8,12,12.3,11.8]),sd([12.1,11.8,12,12.3,11.8])],'Leie av testmaskin':[100/.4,199+125],'Snu med CAS':[6e4/(30*π)],'Når er tanken tom?':[240/15,150/15],'Gjerde rundt roboten':[21,5,25],
'Hva blir svaret?':[30,10,12,1.5],'Potens og parentes':[10,5,7],'Kopier nedover':[270],'Bestilling':[540,380,20*25+12*45+4*95],'Tell og rund av':[4,3,snitt([3,5,3,4,3,5,2,3]),3.14],'Finn feilen i arket':[60,150],'Areal av sirkler':[100*π],
'Lås riktig celle':[1350],'Uten lås':[0],'Tall til AVDRAG':[36,.5],'Finn terminbeløpet':[ann(6e4,.005,36),36*ann(6e4,.005,36),36*ann(6e4,.005,36)-6e4],'Kalkyle i arket':[4e3,5e3],'Låneplan':[15e3,18e3,[90,75,60,45,30,15].reduce((a,b)=>a+b)*50]
}, 8: {
'Finn det du trenger':[45*.07,45*.07*21],'Finn feilen i løsningen':[500*π],'Avrunding underveis':[Math.round(63*π)*200,200*63*π,Math.round(63*π)*200-200*63*π],
'Rask regning':[30,20,70,8],'Gjør om til enheten':[320,.45,2500,1.5],'Tre likninger':[7,9,8],'Blanding og toleranse':[8,35.3],'Plate og ramme':[200,2400,2200],'Fire målinger':[snitt([14,18,15,17]),med([14,18,15,17]),4],'Fart uten kalkulator':[1/3,90,75],'Pris og prosent':[880,800*1.1*.9],
'Rør på tilbud':[2086,2086*.9,2086*.9*1.25],'Turtall på fresen':[4e4/(16*π)],'Oljetank':[π*.36*1500,π*.36*1500*.88,π*.36*1500/35],'Skråstag':[Math.hypot(3.2,1.8),10+Math.hypot(3.2,1.8),2.5*(10+Math.hypot(3.2,1.8))],'Verktøy på lån':[24*Math.round(ann(24e3,.01,24)),24*Math.round(ann(24e3,.01,24))-24e3,240],'Kjøpe eller leie':[45e3/750,2.4],'Kvalitet på dreiebenken':[DRE.filter(x=>x>=24.95&&x<=25.05).length,snitt(DRE),sd(DRE)],
'Enheter og regning':[1350,200,6],'Prosent':[300,900],'Fundament til presse':[15,45],'Lasterampe':[5],'Grensemål':[47.8],'Likning og formel':[7,4],'Målestokk 1 : 20':[180,20],'Maskinen står stille':[60,30],
'Verktøykassa':[50*30+100*20+60*20,4700*.2*7.8/1e3,30],'Lønn og skatt':[195*165,195*165*.77,43200],'Dreiing av aksel':[11e4/(65*π),Math.atan(6/240)*180/π],'Nye hjul':[16*25.4+258,1e6/(π*(16*25.4+258))],'Trykk i sylinder':[16*π,12e6*π*.04**2/1e3,12e6*π*.04**2/9.81/1e3],'To lån':[38400,3e5*.07,4*Math.round(ann(12e4,.07,4))-12e4],'Tilbud til en kunde':[12*(3.5*78+1.5*520)+1500,(12*(3.5*78+1.5*520)+1500)*1.18*1.25],
'Pant for flasker':[(60-8*3)/2],'Kraftverket':[1e9/1e6],'Overvekt på bagasjen':[270/3*8,2750*106.9/123.9],'Toget hjem':[.37+4.5+250,539/599*100,250/2.5],'Volum og blandingsforhold':[2*2/5,2*3/5,π*2.75**2*8,150/(π*2.75**2)],'Sparekontoen':[5e3*1.04**27],'Bredbånd':[190/8],'Skihopp':[60+1.8*16.5+58.5],'Elbilen til Erika':[850*2],'Mikrometeret':[1/100],'Biler på parkeringsplassen':[32/80*100,80-.6*80-3/8*80],'Kart over Bergen':[3e5/5e4,Math.hypot(4,3),Math.hypot(4,3)*5e4/1e5],
'Konteineren':[Math.hypot(1.9,.5),2*((2.9+2.4)/2*1.9+Math.hypot(1.9,.5)*Math.sqrt(2.7**2-(1.9**2+.25)/4)/2)],'Lønna til Elias':[110*140+17*210,(110*140+17*210)*.68],'Kjøpe egen bolig':[5*785e3,28e5*.15,(28e5*.15-24e4)/5e3],

'Leie av sparkesykkel':[8+3*4,(53-8)/3],'Hvilket metall er akselen av?':[15+6e-3,15-12e-3],'Akslingene til Ola og Mari':[17.5-.15],'Aksling i rustfritt stål':[71.15,70.85],'Stålplate og tetthet':[20*10*.5,20*10*.5*7.8],'Pasningen Ø200 H7/f5':[200+46e-3,200,200-5e-2,200-7e-2],
'Lærlinglønn':[.3,.4,.55,.75].map(x=>4e5*x/1650),'Tank for skjæreolje':[8*5*2.5,80/4*10/.4],'Aksel i toleranseklasse h5':[8e4/(15*π),.1/50*100],'Aluminiumplate med hull':[36*π,339/1950*100],'Austenitt i anleggsrør':[100-18-8-12.7-2-.5,π*3.5**2*100],'Slipeskiven':[π*345*2000/6e4,20*6e4/(π*1700)],'Moped og bil':[40/4,(110551-110509)/38*60,8/60*60-8/80*60],
'Skruer og bor':[4*8*10,24500/(9*π),32500/(254*π)],'Stolper i betong':[π*.75**2*6,3000/(π*7.5**2)],'Førerkortet til Chris':[3300+1580+5950+8500+8*850,12*2321-25e3],'Oljetank av rustfritt stål':[π*9*8.5,2*π*3*8.5+18*π],'Erik kjører til jobb':[(1/58-1/65)*18*60],'Innstilling av fresen':[8e4/(34*π),π*33*.58],'Hamsterhjulet':[π*.95**2*2.5,15/7,Math.ceil(15/7/.75)*249,Math.hypot(3,2.3)],'Med elbil til Bodø':[7*20*5.5,700/(10+16/60)]
}, 9: {
'Fordel tiden':[4,11,3],'Materialliste':[3*89+2*45+59,416*1.1],'Måletabell':[.4,[.4,.3,.1].filter(x=>x<=.3).length],'Budsjett mot regnskap':[84,14],'Fire på laget':[3],
'Finn høyden':[1e3,25*π,1e4/(25*π)],'Målestrekene':[10,1e3/(25*π)],'Modellen i 1 : 2':[50,5e3/(25*π),1e3/8],'Vei vannet':[15,1.5],'Diameteren ble feil':[π*4.95**2*12.73,1e4/(π*4.95**2)-1e4/(25*π)],'Hvor mye plast?':[106,π*(5.3**2-25)*(40/π)+π*5.3**2*.3,1.24*(π*(5.3**2-25)*(40/π)+π*5.3**2*.3)],'Hvilken form er best?':[1e3/(16*π),32*π+2e3/4],
'Esken':[2.4,2*(300+160+120)],'Papiret':[48,32,48*32],'Båndet':[56,46,142],'Overlappen i prosent':[376,37600/1160],'Er hjørnet rett?':[Math.hypot(20,15)],'En rull til hele klassen':[Math.floor(70/32)*Math.floor(200/48),3,(1-8*1536/14e3)*100],'Dobbel størrelse':[4,8],
'Platen før bretting':[460,360,256],'Masse og volum':[30*20+2*30*8+2*20*8,1400*.15*7.8/1e3,4.8],'Kontroll med diagonal':[Math.hypot(300,200),1.9],'Høyden ble feil':[1.2],'Bruk platen godt':[Math.floor(2000/460)*Math.floor(1000/360),Math.floor(2000/360)*Math.floor(1000/460)],'Størst mulig kasse':[5*30**2,7*26**2,[1,2,3,4,5,6,7,8,9,10].reduce((a,x)=>x*(40-2*x)**2>a*(40-2*a)**2?x:a)],
'Vinklene i støtten':[20,20],'Sporet':[4.2,4.1,3.9],'Tiden på laseren':[70,35],'Tre prøvebiter':[.08],'Masse':[61.6,61.6*1.19],'Holdere til klassen':[Math.floor(600/110)*Math.floor(400/140),Math.floor(600/140)*Math.floor(400/110),15],'Høyden på støtten':[Math.hypot(45,120),Math.atan(120/45)*180/π],
'Velg turtallet':[15e4/(50*π),6e4/(22*π)],'Konusen':[10,Math.atan(4/80)*180/π],'Emnet':[π*37.5,π*37.5*2.7],'Kontroll av hullet':[.3,π*1.21*2.5],'Kontroll av konusen':[Math.atan(3.6/80)*180/π],'Hvor mye blir spon?':[π/3*(25+23+4.6**2),π/3*(25+23+4.6**2)+π*12.5-π*1.21*2.5,(1-(π/3*(25+23+4.6**2)+π*12.5-π*1.21*2.5)/(π*37.5))*100],
'Kraften i sylinderen':[4*π,6e5*4e-4*π,2e5*4e-4*π],'Luft i sylinderen':[40*π,.4*π],'Målt kraft':[68*9.81,6808.1/(6e5*4e-4*π)*9.8],'Graf over kraften':[447,447/4],'Velg sylinder':[25,20*Math.sqrt(25/π)],
'Diameterne':[24,72,48],'Utvekslingen':[3,40],'Printetiden':[40,60],'Tell omdreininger':[10,10],'Akselavstanden':[48],'Masse og fyll':[π*3.6**2*.8*1.24,π*3.6**2*.8*1.24*.4,π*3.6**2*.8*1.24*.4*.25],'Ny girkasse':[60,12,48],
'Budsjettet':[1280,2400,1120],'Når går dere i null?':[48,Math.ceil(800/48)],'Hva hvis dere skulle hatt lønn?':[20,52],'Kontroll av serien':[7.5,37],'Regnskapet':[2040,760,-360],'Hvilken pris er best?':[48*38-800,26*58-800],'Rekker dere det?':[7.5],
'Et feste på 3D-printeren':[100,90,9],'Laserkutter eller 3D-printer?':[40,405,6.75],'Tegninger på stor printer':[Math.floor(3e4/841),420/35],'Kø ved printeren':[30,Math.ceil(24*75/60/2/6)],
'Målene på modellen':[250,100,150],'Hjulet':[205*.55,16*25.4+410*.55,(16*25.4+410*.55)/18],'Bunnplaten':[82.8,82.8*1.19],'Kontroll av lengden':[.6,248.5*18],'Farten ned rampen':[1.25,4.5,2e3/(35*π)],'Tanken i liten utgave':[18**3,5e4/18**3],'Hva koster printen?':[15.5,.66,.99],
'Utkastet i 1 : 10':[32,18,1800],'Folie til hele bilen':[.768,.36,1.128],'Skrå ender':[120,3840],'Skjøtene':[3.97,Math.ceil((3.2-.01)/.99)],'Kontroll av bredden':[1.2,1],'Er bildet skarpt nok?':[6e4/25.4,12*25.4],'Tilbud til kunden':[1488,1488*1.5],
'Klipp riktig størrelse':[390,330,180],'Lommene':[45,7,1050],'Sting og tid':[350,42],'Er lommene godkjent?':[43,[44,47,42,46].filter(x=>Math.abs(x-45)<=2).length,snitt([44,47,42,46])],'Svinnet':[39*33+39*18,2400,(2400-1989)/24],'Stoff til hele klassen':[3,4.08,4.08*140/24],'Tåler reimen vekten?':[1.4*9.81,150/(1.4*9.81)],
'Tanken':[120,108],'Modellen i 1 : 5':[16,960],'Vei, fart og tid':[75*1.852,5,15*1.852],'Rekker tanken?':[60,144],'Handle i Løkken':[589,1e3/1.55,60*14*1.55],'Fortere fram':[3.75,75,30,50],'Hvor tung blir tanken?':[2*(4000+2400+1500),15800*.3*2.7/1e3,15800*.3*2.7/1e3+108*.84]
} };
const FLERE = { 'Finn feilen 1.1':[10/5], 'Finn feilen 1.2':[300*.05], 'Finn feilen 0.1':[4+6*3], 'Finn feilen 0.2':[-5+12], 'Finn feilen 0.3':[2/3+1/4], 'Volum 2.1':{ 204:[2500,.75,.4], 216:[4,2000,350,1.5] } };
const sfd = (a, b) => b ? sfd(b, a % b) : a, verdi = s => { const m = s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/); return { v: +(m[1] || 0) + m[2] / m[3], kort: sfd(+m[2], +m[3]) === 1 }; };
let n=0,brok=0,feil=0,valg=0,aapen=0;
for (const KAP of KAPITLER) for (const d of KAP.deler) { console.log(`${d.nr} ${d.navn}: ${d.oppg[0].nr}-${d.oppg.at(-1).nr}`);
  for (const o of d.oppg) { const t=o.sp.filter(p=>typeof p.a==='number'||p.bf); valg+=o.sp.filter(p=>p.v).length; aapen+=o.sp.filter(p=>p.aapen).length;
    for (const p of o.sp) if (p.v && !p.v.includes(p.a)) { feil++; console.log('valg mangler', o.nr) }
    const e = FLERE[`${o.tittel} ${d.nr}`], f = Array.isArray(e) ? e : e ? e[o.nr] || [] : F[KAP.nr][o.tittel.replace(/\u00a0/g, ' ')] || [];
    if (f.length!==t.length) { feil++; console.log('antall', o.nr, o.tittel, f.length, t.length) }
    t.forEach((p,i)=>{ if (p.bf) { brok++; const b=verdi(p.a); if (!b.kort || Math.abs(b.v-f[i])>1e-9) { feil++; console.log('FEIL', o.nr, p.a, f[i]) } return }
      n++; const s=p.t??Math.max(Math.abs(p.a)*5e-4,1e-9); if (!(Math.abs(f[i]-p.a)<=s+1e-9)) { feil++; console.log('FEIL', o.nr, o.tittel, p.a, f[i]) } }) } }
console.log({tallsvar:n,brok,valg,aapen,feil}); process.exitCode = feil ? 1 : 0;
