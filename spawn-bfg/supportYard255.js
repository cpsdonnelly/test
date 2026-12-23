import {bore} from "./hullPorts.js"
// XR 06:55–74. Local patrol boats, orbital watches and surface emplacements.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const detailRange=[.25,1],shader=material()
export function support(m,lod,k){build(m,g=>{
 const iron=[.36,.045,251],black=[.2,.026,253],steel=[.56,.045,242],silver=[.79,.022,223],red=[.51,.168,26],gold=[.805,.121,78],stone=[.57,.029,85],copper=[.68,.129,50],fine=lod>=.55
 g.metalness(.37);g.roughness(.48)
 const box=(c,x,y,z,w,h,d,b=.012)=>{g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],Math.min(b,w*.22,h*.22,d*.22))}
 const tube=(c,x,y,z,d,r,t=r,n=10)=>{g.color(...c);g.cylinder([x,y,z],[x,y,z+d],r,t,n)}
 const seat=(c,y,h,r,t=r,n=12,x=0,z=0)=>{g.color(...c);g.cylinder([x,y,z],[x,y+h,z],r,t,n)}
 const around=(n,fn)=>{for(let i=0;i<n;i++){g.save();g.rotate(0,i*2*Math.PI/n,0);fn(i);g.restore()}}
 const sides=[-1,1]
 if(k==='fire503'){box(iron,0,0,0,.48,.31,.86,.055);box(red,0,.16,-.24,.35,.12,.32,.035);for(const a of sides){tube(copper,a*.292,.04,-.34,.64,.143);for(let i=0;i<4;i++)tube(gold,a*.292,.04,-.29+.165*i,.033,.154);tube(black,a*.144,0,.29,.19,.115);tube(silver,a*.144,0,.44,.04,.12)}return}
 function lance(x,y,z,w,h,d){
  g.save();g.translate(x,y,z);g.scale(w,h,d)
  box(iron,0,0,.018,.187,.166,.21,.025);box(red,0,.084,.018,.163,.029,.175);box(gold,0,.1,-.025,.166,.014,.027)
  tube(black,0,0,-.213,.153,.062);tube(silver,0,0,-.44,.254,.034,.041)
  for(let i=0;i<(fine?5:2);i++)tube(copper,0,0,-.206+.026*i,.014,.068)
  tube(gold,0,0,-.32,.02,.047);tube(black,0,0,-.461,.099,.045)
  for(const a of sides){g.color(...steel);g.hull([.034,.057].flatMap(s=>[[a*s,.06,-.498],[a*s,.06,-.355],[a*s,-.05,-.355],[a*s,-.05,-.435]]))}
  box(silver,0,.055,-.425,.112,.018,.145);box(gold,0,.062,-.484,.114,.017,.023);tube(red,0,0,-.465,.007,.029)
  g.restore()
 }
 function twin(x,y,z,w,h,d){
  g.save();g.translate(x,y,z);g.scale(w,h,d)
  seat(gold,-.106,.044,.111,.11,10);box(iron,0,0,0,.206,.145,.177,.026);box(silver,0,.072,0,.18,.034,.141);box(red,0,.087,.026,.16,.022,.046)
  for(const a of sides){tube(steel,.052*a,0,-.239,.164,.031,.043,8);tube(silver,.052*a,0,-.252,.038,.04,.04,8);if(fine)tube(black,.052*a,0,-.255,.01,.025,.025,8)}g.restore()
 }
 function rack(y,z,dy,d){
  box(iron,0,y,z,.57,.38*dy,d,.033)
  box(red,0,y+.19*dy,z,.52,.055*dy,d*.95)
  for(const x of [-.17,0,.17]){
   box(silver,x,y+.222*dy,z,.113,.029,d*.75)
   if(k==="otorp"){for(const b of sides)bore(g,x,y+b*.081*dy,.066,.066*dy,()=>z-d/2);continue}
   for(const b of sides){g.save();g.translate(x,y+b*.081*dy,z-d/2);g.scale(1,dy,1);tube(steel,0,0,-.085,.094,.079);tube(gold,0,0,-.096,.026,.081);tube(black,0,0,-.1,.009,.063);if(fine)tube(red,0,0,-.112,.013,.018,.046);g.restore()}
  }
 }
 if(k==='sysesc'||k==='dmon'){
  const heavy=k==='dmon',w=heavy?.72:.49
  box(iron,0,-.062,.048,w,.445,.674,.068);box(silver,0,.112,.027,w+.016,.109,.654,.034);box(gold,0,.04,.034,w+.021,.028,.63)
  box(steel,0,-.288,.026,w*.54,.124,.557,.031)
  for(const a of sides){
   const edge=[[0,-.45],[.073,-.441],[w*.44,-.378],[w*.59,-.283],[w*.53,-.211]]
   const f=([x,z],y)=>[x*a*(1-y*.25),y,z+y*.086]
   g.color(...red);g.hull([...edge.flatMap(p=>[f(p,.128),f(p,-.243)]),[0,.128,-.199],[0,-.243,-.226]])
   for(let i=1;i<edge.length;i++)for(const y of [.123,-.237]){g.color(...gold);g.cylinder(f(edge[i-1],y),f(edge[i],y),.014,.014,7)}
   if(heavy){twin(.309*a,.253,-.123,1.23,1,.64);box(steel,.316*a,.244,.062,.246,.191,.161,.023);twin(.316*a,.427,.057,1.17,.96,.57)}
   else box(red,.241*a,-.02,.158,.172,.319,.254,.04)
   for(let j=0;j<3;j++)box(steel,a*(w*.5+.004),-.039,.209+j*.055,.109,.356,.041)
   const x=w*.265*a; tube(steel,x,-.065,.337,.119,w*.193,w*.24);tube(gold,x,-.065,.449,.021,w*.245);tube(black,x,-.065,.467,.022,w*.184)
   g.save();g.emissive(.8,.105,218,1.6);tube(silver,x,-.065,.487,.009,w*.119);g.restore()
  }
  if(heavy){box(iron,0,-.166,-.332,.256,.295,.176,.035);lance(0,-.208,-.338,1.24,1.25,.485);box(red,0,.179,-.079,.227,.057,.255);box(gold,0,.211,-.075,.06,.019,.222)}
  else twin(0,.269,-.146,1.68,1.16,.94)
  box(steel,0,.242,.183,w*.79,.187,.147,.023);box(gold,0,.328,.184,w*.92,.044,.125);box(black,0,.368,.185,w*.82,.046,.099);box(silver,0,.41,.185,w*.89,.045,.123)
  for(const x of [-1,0,1])box(gold,x*w*.265,.368,.134,w*.172,.027,.01)
  seat(gold,.43,.069,.043,.009,8,0,.189)
  if(fine)for(let j=0;j<4;j++)box(iron,0,.164,.281+j*.026,w*.55,.034,.018)
 }else if(['lplat','wplat','otorp'].includes(k)){
  const macro=k==='wplat'
  seat(iron,-.489,.272,.076,.352);seat(gold,-.322,.04,.255,.282);seat(steel,-.238,.186,.395,.446);seat(gold,-.067,.049,.452);seat(iron,-.018,.072,.45,.406)
  around(6,i=>{
   box(red,0,-.112,-.394,.189,.215,.109,.027);box(silver,0,-.012,-.39,.212,.042,.108)
   if(fine)for(const x of [-.054,0,.054])box(gold,x,-.094,-.451,.023,.051,.012)
   if(macro)twin(0,.157,-.323,.86,1.15,.703)
   else box(steel,0,.053,-.346,.105,.041,.124)
  })
  seat(silver,.048,.049,.291,.263);seat(gold,.094,.026,.243);seat(black,.12,.049,.215)
  if(macro){seat(steel,.157,.152,.176,.106,8);seat(gold,.309,.035,.115);seat(red,.344,.14,.103,.006,8)}
  else if(k==='lplat'){seat(steel,.163,.119,.183,.155,10);lance(0,.337,.09,1.56,1.52,1.17)}
  else rack(.302,-.024,.91,.463)
 }else if(k==='relicVault'||k==='surfaceGun'){
  const vault=k==='relicVault'
  seat(stone,-.49,.12,.5,.47,8);seat(black,-.37,.055,.465,.465,8);seat(copper,-.315,.035,.46,.43,8)
  if(vault){
   seat(iron,-.28,.37,.275,.245,8);seat(gold,.09,.04,.267,.267,8);seat(red,.13,.21,.26,.113,8);seat(gold,.34,.04,.115,.115,8);seat(silver,.38,.11,.07,.005,8)
   around(4,()=>{
    box(stone,0,-.13,-.321,.132,.32,.15,.02);box(gold,0,.04,-.321,.15,.035,.17)
    seat(iron,.055,.183,.08,.068,8,0,-.321);seat(gold,.238,.026,.081,.075,8,0,-.321);seat(red,.264,.165,.072,.003,8,0,-.321)
    box(black,0,-.115,-.4,.081,.219,.015);box(gold,0,-.11,-.412,.02,.17,.011);box(gold,0,-.09,-.413,.07,.02,.011)
    g.rotate(0,Math.PI/4,0);box(copper,0,-.16,-.249,.151,.246,.06);box(black,0,-.16,-.28,.112,.229,.015)
    g.emissive(.89,.145,56,1.7);box(gold,0,-.123,-.292,.055,.134,.012);g.emissive(0,0,0,0)
   })
  }else{
   seat(iron,-.28,.282,.411,.369,12);seat(steel,.002,.055,.39,.37,12);seat(gold,.057,.018,.356,.356,12)
   around(3,()=>{box(red,0,-.095,-.378,.24,.204,.084);twin(0,.169,-.21,1.16,1.07,1.1)})
   seat(black,.074,.19,.138,.107,8);seat(copper,.264,.068,.11,.071,8);seat(silver,.332,.096,.039,.012,8)
  }
 }else if(k==='supplyDepot'){
  seat(black,-.28,.3,.238,.263,8);seat(copper,-.3,.073,.19,.228,8)
  seat(steel,0,.095,.274,.256,8);seat(gold,.095,.024,.25,.25,8)
  seat(iron,.119,.145,.16,.135,8);seat(red,.264,.115,.136,.053,8)
  seat(gold,.38,.078,.039,.018,8)
  around(2,()=>{
   box(iron,0,-.041,-.32,.252,.187,.29,.025);box(gold,0,.047,-.416,.249,.032,.042)
   box(black,0,-.035,-.467,.2,.118,.016);box(silver,0,-.096,-.476,.211,.024,.043)
   twin(0,.144,-.27,1.04,1.15,.877)
   for(const a of sides){
    const x=a*.325,z=-.131
    box(iron,x*.72,-.081,z,.192,.135,.118)
    seat(stone,-.237,.413,.113,.113,12,x,z);seat(red,.176,.059,.113,.068,12,x,z)
    seat(silver,-.291,.054,.064,.113,12,x,z)
    for(const y of [-.209,-.045,.126])seat(copper,y,.03,.121,.121,12,x,z)
    if(fine){box(steel,x+a*.107,-.035,z,.018,.38,.027);box(gold,x,.232,z,.067,.025,.044)}
   }
   g.emissive(.84,.133,77,1.5);for(let i=-2;i<=2;i++)box(gold,i*.036,-.01,-.48,.019,.025,.009);g.emissive(0,0,0,0)
  })
 }else if(k==='abase'){
  box(stone,0,-.382,0,.98,.225,.98,.07);box(iron,0,-.241,.012,.946,.107,.938,.04)
  box(steel,0,-.015,.297,.923,.378,.37,.056)
  for(const x of [-.33,-.11,.11,.33]){
   box(silver,x,.159,.277,.204,.13,.381,.034);box(red,x,.222,.263,.17,.063,.278)
   box(black,x,-.064,.107,.163,.229,.03);box(gold,x,-.156,.077,.165,.038,.061)
   box(black,x,-.182,-.188,.161,.029,.548)
   for(let i=0;i<5;i++)box(i===0?gold:silver,x,-.163,-.42+i*.1,i===0?.148:.02,.013,.049)
  }
  box(iron,0,.298,.349,.189,.201,.122);box(gold,0,.396,.344,.313,.076,.161);box(silver,0,.457,.344,.339,.052,.178)
 }else{
  seat(stone,-.498,.299,.495,.423,8);seat(iron,-.203,.111,.435,.405,8);seat(gold,-.096,.046,.413,.411,8);seat(steel,-.05,.06,.402,.361,8)
  around(8,i=>{box(red,0,-.25,-.414,.118,.409,.135,.022);box(silver,0,-.035,-.411,.125,.054,.139)})
  if(k==='msilo')rack(.198,-.016,1.12,.624)
  else{seat(iron,.006,.155,.317,.286);box(steel,0,.188,.14,.634,.213,.327,.043);for(const x of [-.199,0,.199])lance(x,.317,.172,.99,1.42,1.292)}
 }
})}
