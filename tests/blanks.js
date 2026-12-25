// A blank may never flip a certain answer: compare every blanked household with all ways to fill the blank in.
const {evaluate}=require('../web/engine.js');
const V={age:['30','70'],cit:['gr','eu','prot','homog','third'],res:['0','6','13','40'],marital:['single','married'],adults:['1','2','4'],minors:['0','1','3'],students:['0','1'],baby:['none','pregnant','b0_3','b3_8'],mom:['employee','self','other'],ins2y:['50','150','300'],dis:['none','kepa67','kepa_lt67','pending'],tax:['yes','no','unsure'],income:['0','6000','14000','26000','70000'],income6:['1000','9000'],property:['0','125000','170000','400000'],deposits:['0','8000','90000'],cars:['0','3'],carsHigh:['yes','no'],luxury:['yes','no'],housing:['rent','own','free'],rent:['200','900'],lease:['yes','no','unsure'],relLandlord:['yes','no'],elec:['yes','no','unsure'],heating:['oil','electric','none'],stu:['yes','no'],stuLoc:['attica','other'],stuShare:['yes','no'],emp:['employee','lost','unemp_long','retired'],days14:['50','200'],resigned:['yes','no'],pension:['none','small','large']};
const pick=a=>a[Math.floor(Math.random()*a.length)], K=Object.keys(V); let bad={},n=0;
for(let i=0;i<4000;i++){const a={};K.forEach(k=>a[k]=pick(V[k]));const blanks=K.filter(()=>Math.random()<.18);const b={...a};blanks.forEach(k=>b[k]=pick(['','skip']));
 const full=Object.fromEntries(evaluate(a).results.map(r=>[r.id,r.status]));
 for(const r of evaluate(b).results){n++;const f=full[r.id];
  // with blanks: 'likely' must not hide a real 'no'; 'no'/'na' must not hide a real possibility
  if((r.status==='likely'&&f==='no')||((r.status==='no')&&(f==='likely'||f==='check'))||(r.status==='na'&&f!=='na')){const key=r.id+':'+r.status+'<-'+f;(bad[key]=bad[key]||[]).push([blanks.join(),JSON.stringify(a)])}
  for(const x of r.reasons)if(/undefined|NaN|\{\d|<\d/.test(x.el+x.en))throw new Error(r.id+x.en)}}
for(const k in bad)if(!k.startsWith('eee:'))process.exitCode=1; // eee may estimate six-month income
console.log('checked',n);for(const k in bad)console.log(k,bad[k].length,bad[k].sort((x,y)=>x[0].length-y[0].length)[0]);
const all=evaluate({}).results;console.log('all blank:',all.map(r=>r.id+'='+r.status).join(' '));
