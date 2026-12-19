// Navy XR 01 lines 51, 61–66. Bow faces -Z. Keep the foredeck low for the traversing mounts.
import {build} from 'lib/mesh'
export function patrol1373(m,lod,k){build(m,g=>{
 const cruiser=k==='fish'||k==='dauntless', slim=['viper','scope','cobra'].includes(k), W=cruiser?1:slim?.73:.89, fine=lod<2
 const iron=[.54,.041,237],slate=[.345,.046,245],pale=[.749,.024,218],gold=[.781,.124,78],wine=[.36,.125,22],red=[.525,.174,29],voidc=[.172,.03,253],milk=[.875,.04,89],ice=[.9,.09,194]
 function box(c,x,y,z,w,h,l,b=.008){g.color(...c);g.box([x-w/2,y-h/2,z-l/2],[x+w/2,y+h/2,z+l/2],b)}
 function shaft(c,x,y,a,b,r,q=r){g.color(...c);g.cylinder([x,y,a],[x,y,b],r,q,fine?12:8)}
 function glow(fn){g.save();g.emissive(.78,.115,195,1.45);fn();g.restore()}
 g.metalness(.33);g.roughness(.45)
 // Narrow waist, deep armoured keel, raised aft machinery deck
 box(slate,0,-.075,.014,.46*W,.338,.722,.064);box(iron,0,-.208,-.008,.28*W,.19,.62,.047);box(gold,0,-.3,-.035,.077,.024,.505)
 box(iron,0,.071,.02,.535*W,.16,.57,.03);box(pale,0,.143,.005,.43*W,.036,.52);box(slate,0,.166,.012,.222*W,.041,.454)
 // A swept plough made of successive curved shell courses. Gun ports live in the flat central cutout.
 const half=k==='fish'?.19:k==='viper'?.202:.14, width=.394*W
 function band(y,h,c){const points=[];for(const t of [y,y+h]){const f=1+.32*t,tip=-.426+t*.084;for(const s of [-1,1])for(const [u,v] of [[0,0],[.23,.009],[.66,.042],[.96,.091],[1,.131],[.83,.182]])points.push([s*(half+(width-half)*u)*f,t,tip+v])}g.color(...c);g.hull(points)}
 band(-.307,.043,gold);band(-.265,.105,wine);band(-.161,.243,red);band(.081,.024,gold);band(.104,.032,milk);band(.135,.025,red)
 box(gold,0,.157,-.322,.052,.039,.157);box(milk,0,.17,-.319,.234*W,.029,.034)
 for(const s of [-1,1]){
  if(fine){for(let j=0;j<3;j++)box(gold,s*(.082+j*.041)*W,.164,-.29+j*.011,.032,.02,.017);box(gold,s*(width-.035),-.064,-.314,.032,.39,.044)}
  // Raised aft bridge with slit windows and buttresses
  box(slate,s*.148*W,.213,.216,.089,.155,.115,.018);box(iron,s*.142*W,.269,.214,.069,.125,.056)
  box(iron,s*.229*W,-.015,.294,.228*W,.35,.26,.048);box(pale,s*.244*W,.14,.308,.168*W,.085,.205,.017)
  if(fine)for(let j=0;j<4;j++)box(voidc,s*.238*W,.183,.258+.031*j,.11*W,.01,.017,.002)
  const x=s*.181*W,r=.153*W
  shaft(slate,x,-.049,.345,.449,r*.94,r);shaft(gold,x,-.049,.436,.466,r*1.045);shaft(iron,x,-.049,.465,.49,r,r*1.045);shaft(voidc,x,-.049,.488,.493,.87*r);glow(()=>shaft(ice,x,-.049,.493,.498,.626*r))
  if(fine)for(let j=0;j<3;j++)box(iron,s*.347*W,-.04,.211+.054*j,.059,.294,.02,.005)
  if(cruiser){
   box(voidc,s*.291,-.038,-.045,.108,.239,.395);box(gold,s*.299,.092,-.045,.126,.026,.411);box(iron,s*.292,-.175,-.045,.141,.05,.417)
   for(let j=0;j<4;j++){
    const z=-.19+.097*j;box(pale,s*.352,-.038,z-.044,.033,.219,.015,.003);box(iron,s*.344,.044,z,.054,.065,.076)
    for(const dz of [-.019,.019]){g.color(...iron);g.cylinder([s*.331,-.049,z+dz],[s*.441,-.049,z+dz],.026,.021,8);if(fine){g.color(...gold);g.cylinder([s*.421,-.049,z+dz],[s*.448,-.049,z+dz],.027,.027,8)}}
   }
  }else{
   box(iron,s*.248*W,-.012,-.032,.106,.237,.354,.026);box(gold,s*.299*W,.046,-.03,.024,.026,.312)
   if(fine)for(let j=0;j<3;j++)box(slate,s*.298*W,-.054,-.144+j*.089,.039,.132,.061)
  }
 }
 box(slate,0,.233,.206,.287*W,.191,.178,.027);box(gold,0,.323,.2,.426*W,.035,.132);box(voidc,0,.354,.2,.366*W,.046,.109);glow(()=>box(ice,0,.354,.142,.311*W,.012,.009,.002));box(milk,0,.393,.201,.395*W,.044,.142);box(iron,0,.425,.226,.17,.067,.077)
 for(let s=-1;s<=1;s++){g.color(...gold);g.cylinder([s*.108*W,.4,.222],[s*.108*W,s?.463:.5,.222],.021,.006,8)}
 const n=({fish:6,cobra:2,scope:2,viper:3,falchion:1})[k]||0
 if(n){const rows=n===6?3:1,cols=n/rows;box(wine,0,-.078,-.429,cols*.135,.113*rows+.055,.053)
  for(let i=0;i<n;i++){const x=(i%cols-(cols-1)/2)*.128,y=(Math.floor(i/cols)-(rows-1)/2)*.116-.078;shaft(gold,x,y,-.448,-.472,.058,.054);shaft(voidc,x,y,-.472,-.477,.039)}
 }else if(k==='dauntless'||k==='firestorm'){
  const multi=k==='dauntless';box(slate,0,-.063,-.429,multi?.345:.152,.156,.053,.02)
  for(let j=multi?-1:0;j<=(multi?1:0);j++){const x=j*.105;shaft(gold,x,-.06,-.44,-.464,.054,.046);shaft(pale,x,-.06,-.464,-.497,.029);shaft(ice,x,-.06,-.496,-.5,.018)}
 }else if(k==='nhavoc')for(const s of [-1,1])shaft(iron,s*.072,-.052,-.415,-.486,.043,.033)
 else box(gold,0,-.062,-.428,.038,.424,.041)
 if(cruiser){box(pale,0,.19,-.05,.115,.046,.31)
  for(let s of [-1,1]){
   for(let i=0;i<4;i++){let z=-.181+.092*i;box(slate,s*.177,.168,z,.086,.033,.068);box(iron,s*.177,.187,z,.071,.018,.045,.004)}
   box(gold,s*.112,.185,.036,.013,.017,.168,.003)
  }
  if(k==='fish'){for(let i=0;i<3;i++)box(wine,0,.211,-.185+.059*i,.095,.02,.032,.004)}
  else box(gold,0,.213,-.118,.028,.019,.154,.005)}
 else if(k==='scope'){box(iron,0,.24,-.093,.041,.188,.059);g.color(...gold);g.torus([0,.327,-.093],[0,0,1],.123,.022,16);shaft(milk,0,.327,-.156,-.081,.031)}
 else if(k!=='viper')for(let j=0;j<(k==='sword'?2:1);j++){
  const z=-.17+.173*j,y=.259+.118*j;box(slate,0,(.158+y)/2,z,.217,y-.13,.137,.014);box(gold,0,y-.038,z,.224,.023,.125);box(iron,0,y+.012,z,.207,.083,.135,.019);for(const x of k==='cobra'?[0]:[-.049,.049])shaft(pale,x,y+.013,z-.053,z-.163,.025,.021)
 }
})}
