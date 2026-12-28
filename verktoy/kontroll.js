// Regner ut alle tallsvar på nytt, uavhengig av kap2.js
const { KAP } = require('../nettside/kap2.js'); const π = Math.PI;
const F = {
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
'Aksel i hull':[39.9,39.8,39.9-39.8,40.1-39.6],'Går den alltid inn?':[17.95-17.97,18.05-17.93],'Skiver på rad':[19.5,20.5],'Hull H7 og aksel h6':[20.021,19.987,20.021-19.987]};
let n=0,feil=0,valg=0,aapen=0,nr=[];
for (const d of KAP.deler) for (const o of d.oppg) { const t=o.sp.filter(p=>typeof p.a==='number'); valg+=o.sp.filter(p=>p.v).length; aapen+=o.sp.filter(p=>p.aapen).length;
  for (const p of o.sp) if (p.v && !p.v.includes(p.a)) { feil++; console.log('valg mangler', o.nr) }
  const f = o.tittel==='Volum' ? (o.nr<213?[2500,.75,.4]:[4,2000,350,1.5]) : F[o.tittel]||[];
  if (f.length!==t.length) { feil++; console.log('antall', o.nr, o.tittel, f.length, t.length) }
  t.forEach((p,i)=>{ n++; const s=p.t??Math.max(Math.abs(p.a)*5e-4,1e-9); if (!(Math.abs(f[i]-p.a)<=s+1e-9)) { feil++; console.log('FEIL', o.nr, o.tittel, p.a, f[i]) } }) }
console.log(KAP.deler.map(d=>`${d.nr} ${d.navn}: ${d.oppg[0].nr}-${d.oppg.at(-1).nr}`).join('\n'));
console.log({tallsvar:n,valg,aapen,feil});
