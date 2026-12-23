import {mark} from './forgeMark.js'
import {bore} from './hullPorts.js'
// Navy XR 01 lines 51, 61–66. Bow faces -Z. Keep the foredeck low for the traversing mounts.
import {build} from 'lib/mesh'
export function patrol1373(m,lod,k,forge=false){build(m,g=>{
 const cruiser=k==='fish'||k==='dauntless', slim=['viper','scope','cobra'].includes(k), W=cruiser?1:slim?.73:.89, fine=lod<2
 // Match bare midbody proportions, not the overall height of the bridge or weapons.
 // .535W across the deck shoulders, .49 keel to deck. Keep weapon/bridge height compact.
 if(slim)g.scale(.8,.8,.8) // Destroyers, including sensor Cobra; keep frigate framing and base size.
 if(!cruiser)g.scale(slim?.72:.68,slim?1.38:1.59,1)
 const iron=[.54,.041,237],slate=forge?[.405,.125,26]:[.345,.046,245],pale=[.749,.024,218],gold=[.781,.124,78],wine=[.36,.125,22],red=[.525,.174,29],voidc=[.172,.03,253],milk=[.875,.04,89],ice=[.9,.09,194]
 function box(c,x,y,z,w,h,l,b=.008){g.color(...c);g.box([x-w/2,y-h/2,z-l/2],[x+w/2,y+h/2,z+l/2],b)}
 function shaft(c,x,y,a,b,r,q=r){g.save();g.translate(x,y,0);if(!cruiser)g.scale(1,slim?1.224/1.38:1.156/1.59,1);g.color(...c);g.cylinder([0,0,a],[0,0,b],r,q,fine?12:8);g.restore()}
 function glow(fn){g.save();g.emissive(.78,.115,195,1.45);fn();g.restore()}
 g.metalness(.33);g.roughness(.45)
 // Narrow waist, deep armoured keel, raised aft machinery deck
 box(slate,0,-.075,.096,.46*W,.338,.558,.044);box(iron,0,-.208,.03,.28*W,.19,.544,.047);box(gold,0,-.3,-.01,.077,.024,.455)
 box(iron,0,.071,.059,.535*W,.16,.492,.021);box(pale,0,.143,.04,.43*W,.036,.45);box(slate,0,.166,.026,.222*W,.041,.426)
 // A swept plough made of successive curved shell courses. Gun ports live in the flat central cutout.
 const sword=k==='sword', havoc=k==='nhavoc', falchion=k==='falchion', triple=havoc||falchion, fireHull=triple||k==='firestorm', cleanBow=sword||fireHull
 const half=k==='fish'?.19:k==='viper'?.202:.14, width=(sword?.468:.394)*W
 // Profiles are traced vertically. A broad, straight central facet seats the tube mouths.
 const slope=slim?.273:sword?.335:k==='firestorm'?.274:falchion?.23:.115
 const bow=(x,y)=>{
  const u=Math.max(0,Math.min(1,(y+.307)/.467))
  if(slim)return -.498+slope*u
  if(falchion)return -.487+slope*(u*(1.82-.82*u))
  if(havoc)return -.476+slope*u
  return -.519+slope*Math.pow(u,.48)
 }
 const levels=[-.307,-.273,-.244,-.207,-.16,-.092,-.027,.04,.088,.112,.14,.16]
 const span=slim?.192:falchion?.126:havoc?.146:.04
 function shell(i){
  const y=levels[i], t=(y+.307)/.467,z=bow(0,y),w=width*(.94+.06*t)
  const back=slim?-.163:falchion?-.206:havoc?-.293:-.164
  const pts=[[span,z],[span+(w-span)*.36,z+(back-z)*.063],[span+(w-span)*.81,z+(back-z)*.244],[w,z+(back-z)*.53],[w*.926,back],[0,back]]
  return [[0,y,z],...pts.map(([x,z])=>[x,y,z]),...pts.slice(0,-1).reverse().map(([x,z])=>[-x,y,z])]
 }
 const courses=levels.map((_,i)=>shell(i))
 for(let i=1;i<courses.length;i++){
  const a=courses[i-1],b=courses[i]
  for(let j=0;j<a.length;j++){
   const l=(j+1)%a.length,edge=j===4||j===7
   g.color(...(i===1?gold:i===2?wine:i===10?milk:i===11?gold:edge?wine:red))
   g.quad(a[j],a[l],b[l],b[j])
   if(i===1||i===courses.length-1){const ring=i===1?a:b;g.tri([0,ring[0][1],(ring[0][2]+ring[6][2])*.5],ring[j],ring[l])}
  }
 }
 if(!cleanBow)box(gold,0,.157,-.196,.052,.039,.064)
 // Each station below the waterline uses shared seams rather than filled hull boxes.
 function web(c,x,w,outline){
  g.color(...c)
  const at=(j,s)=>[x+s*w/2,...outline[j]]
  for(let j=0;j<outline.length;j++){
   const q=(j+1)%outline.length
   g.quad(at(j,-1),at(q,-1),at(q,1),at(j,1))
   if(j>0&&q)for(const s of [-1,1])g.tri(at(0,s),at(j,s),at(q,s))
  }
 }
 const aft=havoc?.355:falchion?.325:slim?.352:k==='firestorm'?.318:.291
 const d=havoc?.578:slim?.432:k==='firestorm'?.556:falchion?.468:.39
 web(slate,0,.145,[[-.149,aft+.086],[-.149,aft-.111],[-d+.018,aft-.048],[-d,aft+.032]])
 web(iron,0,.151,[[-.245,aft+.045],[-.245,aft-.061],[-d+.048,aft-.032],[-d+.036,aft+.015]])
 box(gold,0,-d+.015,aft-.008,.155,.025,.071,.004)
 if(!slim&&!triple){
  box(slate,0,-.277,.078,.31,.099,.281,.026)
  box(iron,0,-.327,.083,.238,.032,.246)
 }
 if(triple){
  box(iron,0,.166,-.119,.432,.033,.137)
  if(havoc){
   box(slate,0,-.043,-.237,.412,.372,.182,.021)
   box(iron,0,.122,-.25,.444,.064,.17,.009)
   for(const s of [-1,1]){
    box(iron,s*.217,-.049,-.235,.039,.209,.105,.006)
    box(gold,s*.237,.049,-.235,.014,.021,.108,.003)
   }
   box(gold,0,.172,-.32,.098,.024,.083)
  }
 }
 for(const s of [-1,1]){
  if(fine&&!cleanBow&&cruiser&&k!=='fish'){for(let j=0;j<3;j++)box(gold,s*(.082+j*.041)*W,.164,-.29+j*.011,.032,.02,.017);box(gold,s*(width-.035),-.064,-.314,.032,.39,.044)}
  if(sword){
   // Stepped shoulder armour tapers fore and aft, outside the gun race.
   function cheek(y,h,w,c){
    const pts=[]
    for(const t of [-1,1])for(const [x,z] of [[.135,-.174],[.255,-.16],[.358,-.11],[.367,.076],[.265,.248],[.142,.252]])pts.push([s*x*(w-.028*t),y+h*t,z])
    g.color(...c);g.hull(pts)
   }
   cheek(-.018,.151,1,slate);cheek(.132,.012,.993,gold);cheek(.15,.012,.957,iron)
   for(let i=0;i<4;i++){
    const z=-.131+i*.064
    box(iron,s*.356,-.017,z,.043,.282,.042,.007)
    box(pale,s*.297,.168,z,.108,.021,.043,.004)
   }
  }
  if(forge){
   g.save();g.translate(s*.35*W,.006,.197);g.rotate(0,s*Math.PI/2,0)
   // Preserve circular relief after the original miniature's anisotropic scale.
   g.scale(.081,slim?.259:.224,.305);mark(g);g.restore()
  }
  // Raised aft bridge with slit windows and buttresses
  box(slate,s*.148*W,.213,.216,.089,.155,.115,.018);box(iron,s*.142*W,.269,.214,.069,.125,.056)
  box(iron,s*.229*W,-.015,.294,.228*W,.35,.26,.048);box(pale,s*.244*W,.14,.308,.168*W,.085,.205,.017)
  if(fine)for(let j=0;j<4;j++)box(voidc,s*.238*W,.183,.258+.031*j,.11*W,.01,.017,.002)
  const x=s*.181*W,r=.153*W
  shaft(slate,x,-.049,.345,.449,r*.94,r);shaft(gold,x,-.049,.436,.466,r*1.045);shaft(iron,x,-.049,.465,.49,r,r*1.045);shaft(voidc,x,-.049,.488,.493,.87*r);g.save();g.metalness(0);g.roughness(.44);g.emissive(0.82182,0.14044,69.273,.42);shaft([0.82182,0.14044,69.273],x,-.049,.493,.498,.626*r);g.restore()
  if(!cruiser){
   // Swept engine shoulder, bevelled above and below. Both bells share the drive axis height.
   const cy=-.049,rx=s*.567*W,rr=.062*W,skin=[]
   for(const [u,a,b,h] of [[.30,.229,.401,.055],[.401,.263,.412,.045],[.565,.331,.426,.032]]){
    for(const sign of [-1,1])for(const [v,t] of [[a,.55],[a+.012,1],[b-.012,1],[b,.55]])skin.push([s*u*W,cy+sign*h*t,v])
   }
   g.color(...iron);g.hull(skin)
   shaft(slate,rx,cy,.303,.41,rr*1.14,rr*1.12)
   shaft(iron,rx,cy,.409,.431,rr*1.12,rr*.72)
   shaft(iron,rx,cy,.257,.306,rr*.88,rr)
   shaft(pale,rx,cy,.246,.262,rr,rr*.96)
   g.save();g.metalness(0);g.roughness(1);shaft([.045,0,0],rx,cy,.244,.247,rr*.78);g.restore()
  }
  if(fine)for(let j=0;j<3;j++){
   const z=.211+.054*j
   if(cruiser||!j)box(iron,s*.347*W,-.04,z,.059,.294,.02,.005)
   else for(const sign of [-1,1])box(iron,s*.347*W,cyRib(sign),z,.059,.089,.02,.005)
  }
  function cyRib(sign){return sign>0?.0625:-.1425}
  if(cruiser){
   box(voidc,s*.291,-.038,-.045,.108,.239,.395);box(gold,s*.299,.092,-.045,.126,.026,.411);box(iron,s*.292,-.175,-.045,.141,.05,.417)
   for(let j=0;j<4;j++){
    const z=-.19+.097*j;box(pale,s*.352,-.038,z-.044,.033,.219,.015,.003);box(iron,s*.344,.044,z,.054,.065,.076)
    for(const dz of [-.019,.019]){g.color(...iron);g.cylinder([s*.331,-.049,z+dz],[s*.441,-.049,z+dz],.026,.021,8);if(fine){g.color(...gold);g.cylinder([s*.421,-.049,z+dz],[s*.448,-.049,z+dz],.027,.027,8)}}
   }
  }else{
   if(falchion){
    // Slab flanks, lit recess, framed service panels aft.
    box(iron,s*.264,-.046,-.041,.127,.349,.367,.017)
    box(pale,s*.326,-.019,-.05,.018,.179,.308,.004)
    for(const y of [-.154,.108])box(gold,s*.329,y,-.04,.026,.025,.371,.004)
    for(let j=0;j<6;j++)box(voidc,s*.336,-.019,-.172+j*.049,.009,.041,.012,.003)
    for(const z of [.18,.268]){box(slate,s*.318,-.026,z,.055,.256,.081);box(iron,s*.347,-.026,z,.014,.18,.056,.004)}
   }else if(havoc){
    for(let j=0;j<4;j++){
     const z=-.186+.082*j
     box(iron,s*.241,-.035,z,.116,.274,.072,.011)
     box(slate,s*.296,-.038,z,.021,.111,.056,.004)
     web(slate,s*.234,.071,[[-.133,z-.033],[-.133,z+.033],[-.284,z+.022]])
    }
    box(gold,s*.302,.069,-.058,.031,.025,.338)
    box(iron,s*.263,-.153,-.068,.112,.038,.335)
   }else if(slim){
    box(iron,s*.168,.016,-.093,.11,.155,.237,.018)
    box(gold,s*.224,-.039,-.084,.023,.019,.216,.003)
    for(let j=0;j<3;j++)box(slate,s*.203,.082,-.146+j*.065,.074,.118,.044)
    box(iron,s*.179,-.022,.093,.051,.076,.142)
    box(pale,s*.201,.012,.093,.036,.021,.14)
   }else if(!sword){
    box(iron,s*.248*W,-.012,-.008,.106,.237,.316,.026);box(gold,s*.299*W,.046,-.01,.024,.026,.285)
    if(fine)for(let j=0;j<3;j++)box(slate,s*.298*W,-.054,-.144+j*.089,.039,.132,.061)
   }
  }
 }
 if(cruiser){
 box(slate,0,.233,.206,.287*W,.191,.178,.027);box(gold,0,.323,.2,.426*W,.035,.132);box(voidc,0,.354,.2,.366*W,.046,.109);glow(()=>box(ice,0,.354,.142,.311*W,.012,.009,.002));box(milk,0,.393,.201,.395*W,.044,.142);box(iron,0,.425,.226,.17,.067,.077)
 for(let s=-1;s<=1;s++){g.color(...gold);g.cylinder([s*.108*W,.4,.222],[s*.108*W,s?.463:.5,.222],.021,.006,8)}
 }else{
  // Battleline nave in Apocalypse coordinates; sill clears Sword's upper drum.
  g.save();g.translate(0,.427,.228);g.scale(W*.18,.104,.058)
  function arch(x,y,z,w,h,d,side=0,glass=false){
   const profile=[[-.5,0],[.5,0],[.5,.68],[.34,.85],[0,1],[-.34,.85],[-.5,.68]]
   const point=(i,v)=>{const [a,b]=profile[i];return side?[x+side*v,y+b*h,z+a*w]:[x+a*w,y+b*h,z-v]}
   g.save();g.color(...(glass?gold:side||w<1?voidc:slate));if(glass)g.emissive(.82,.14,69,.5)
   for(let i=0;i<7;i++){
    const j=(i+1)%7
    g.quad(point(i,0),point(j,0),point(j,d),point(i,d))
    if(i>0&&i<6){g.tri(point(0,d),point(i,d),point(j,d));g.tri(point(0,0),point(j,0),point(i,0))}
   }
   g.restore()
  }
  function light(x,y,z,w,h,side=0){arch(x,y,z,w,h,.034,side);arch(x,y+.041,z,w*.57,h-.082,.066,side,true)}
  function tower(x,z,w,d,h,cap){
   box(slate,x,h/2-.01,z,w,h+.02,d,.038)
   box(gold,x,h-.032,z,w+.045,.068,d+.04,.009)
   const pt=(i,r)=>[x+(i===0||i===3?-1:1)*w*r,h,z+(i<2?-1:1)*d*r]
   g.color(...slate);for(let i=0;i<4;i++)g.tri(pt(i,.5),pt((i+1)%4,.5),[x,h+cap,z])
  }
  box(slate,0,-1.33,0,2.1,2.44,3.58,.116)
  box(iron,0,-.23,0,2.21,.14,3.68,.025)
  box(milk,0,-.128,0,2.25,.13,3.74,.025)
  box(gold,0,-.035,0,2.24,.069,3.72,.011)
  arch(0,-.01,1.78,1.76,1.678,3.56)
  box(gold,0,1.659,0,.094,.072,3.57,.012)
  for(let j=-2;j<=2;j++){
   light(j*.29,.127,-1.774,.224,.345)
   light(j*.29,.55,-1.774,.224,.69-.095*Math.abs(j))
  }
  for(const sign of [-1,1]){
   for(let j=0;j<6;j++)box(iron,sign*1.04,-.89,-1.51+j*.573,.153,1.22,.123,.024)
   const x=sign*.973
   tower(x,.375,.693,.823,1.75,1.21)
   tower(sign*.68,1.594,.416,.421,1.55,.696)
   for(const y of [.195,.936]){
    light(sign*1.071,y,-.03,.33,.635)
    light(sign*1.312,y,.375,.36,.635,sign)
   }
   for(const z of [-1.52,-.947,-.374,1.085])for(const y of [.135,.605])light(sign*.874,y,z,.288,.39,sign)
  }
  g.restore()
 }
 // Armour sleeves, brass bearing rings and open dark muzzles. No weapon emission.
 const gun=[.39,.032,245],rim=[.69,.109,69]
 function barrel(x,y,z,len,r,lance=false){
  const tube=(c,a,b,u,v=u)=>shaft(c,x,y,z-len*a,z-len*b,u*r,v*r)
  tube(gun,0,.32,1.31,1.18);tube(rim,.24,.31,1.25);tube(iron,.31,.84,.89,.81)
  if(lance){tube(gun,.34,.83,.94,.84);for(const t of [.43,.57,.71])tube(rim,t,t+.032,.99)}
  tube(gun,.81,.976,1.03);tube(rim,.94,1,1.06);tube(voidc,.998,1.014,.75)
 }
 const n=({fish:6,cobra:2,scope:2,viper:3})[k]||0
 if(n||falchion){
  const cols=n===6?2:n||1, rows=n===6?3:1
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)bore(g,(i-(cols-1)/2)*(n===6?.16:.119),-.06+(j-(rows-1)/2)*.133,falchion?.072:.045,cruiser?.046:falchion?.049:.034,bow)
 }else if(fireHull){
  box(slate,0,-.32,-.347,.165,.101,.19,.018);box(rim,0,-.345,-.347,.172,.017,.162,.004)
  shaft(gun,0,-.383,-.247,-.389,.073,.069);shaft(iron,0,-.383,-.236,-.277,.05,.071)
  if(havoc){
   shaft(slate,0,-.383,-.363,-.425,.096,.091)
   shaft(rim,0,-.383,-.416,-.43,.093)
   shaft(gun,0,-.383,-.428,-.526,.077,.072)
   shaft(iron,0,-.383,-.513,-.547,.084)
   shaft(voidc,0,-.383,-.546,-.55,.059)
  }else barrel(0,-.383,-.37,.236,.054,true)
 }else if(k==='dauntless'){
  const multi=k==='dauntless';box(slate,0,-.063,-.429,multi?.345:.152,.156,.053,.02)
  for(let j=multi?-1:0;j<=(multi?1:0);j++){const x=j*.105;shaft(gold,x,-.06,-.44,-.464,.054,.046);shaft(pale,x,-.06,-.464,-.497,.029);shaft(ice,x,-.06,-.496,-.5,.018)}
 }
 else if(!sword)box(gold,0,-.062,-.428,.038,.424,.041)
 if(cruiser){box(pale,0,.19,-.05,.115,.046,.31)
  for(let s of [-1,1]){
   for(let i=0;i<4;i++){let z=-.181+.092*i;box(slate,s*.177,.168,z,.086,.033,.068);box(iron,s*.177,.187,z,.071,.018,.045,.004)}
   box(gold,s*.112,.185,.036,.013,.017,.168,.003)
  }
  if(k==='fish'){for(let i=0;i<3;i++)box(wine,0,.211,-.185+.059*i,.095,.02,.032,.004)}
  else box(gold,0,.213,-.118,.028,.019,.154,.005)}
 else if(k==='scope'){box(iron,0,.24,-.093,.041,.188,.059);g.color(...gold);g.torus([0,.327,-.093],[0,0,1],.123,.022,16);shaft(milk,0,.327,-.156,-.081,.031)}
 else if(k!=='viper')for(let j=0;j<(k==='sword'?2:1);j++){
  // Earlier battlecruiser macro: shallow tapered rotating drum on brass race.
  const z=(havoc?-.177:-.136)+.166*j,y=.252+.101*j
  if(j)box(slate,0,.239,z,.213,.142,.126,.015)
  function drum(c,t,h,r,q){g.save();g.translate(0,y+t,z);g.scale(1,1,slim?.278:.263);g.color(...c);g.cylinder([0,0,0],[0,h,0],r,q,fine?24:12);g.restore()}
  drum(gold,-.069,.019,.151,.151);drum(slate,-.051,.094,.149,.117);drum(iron,.042,.009,.115,.109)
  for(const x of k==='cobra'?[0]:triple?[-.084,0,.084]:[-.052,.052]){
   shaft(gun,x,y,z-.028,z-.103,.036);shaft(voidc,x,y,z-.102,z-.105,.024)
  }
 }
})}
