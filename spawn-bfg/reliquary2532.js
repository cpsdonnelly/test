import {bore} from './hullPorts.js'
// -Z bow. Broad armoured shoulders, inset waists and a raised chapel abaft the fighting deck.
import {build,material} from 'lib/mesh'
export const shader=material(),detailRange=[.25,1]
export function chapter(m,lod,kind,grey=false,fish=false,battery=false){build(m,g=>{
 const rich=lod<2&&detail>.59, sides=[-1,1], relic=kind.endsWith('480'),ultima=kind==='ultima'||relic,barge=kind==='barge'||ultima, black=kind==='black', ordo=black||kind==='inq',big=black||barge,
 hunter=kind==='hunter',nova=kind==='nova',small=hunter||nova||kind==='gladius',wing=kind==='wing',van=kind==='van'
 const ink=[.16,.024,261], lead=[.34,.042,258],bone=[.88,.035,79],silver=[.76,.042,237],red=[.53,.195,27],gold=[.82,.128,81],
 plate=grey?silver:ordo?[.255,.024,275]:[.48,.151,260],edge=grey?[.52,.044,243]:ordo?lead:[.339,.095,261],band=grey||ordo?red:bone,trim=ordo?silver:gold
 g.roughness(.43);g.metalness(.34)
 function box(c,x,y,z,w,h,d,b=0){g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],rich?b:0)}
 function pin(c,a,b,r,t=r){g.color(...c);g.cylinder(a,b,r,t,rich?10:6)}
 function pipe(c,x,y,z,d,r,t=r){pin(c,[x,y,z],[x,y,z+d],r,t)}
 function lamp(fn,warm=false){g.save();g.emissive(.86,.116,warm?59:201,2.2);fn();g.restore()}
 function slab(c,w,n,y,h,z,f){let p=[];for(const s of sides)for(const u of [-1,1])for(const [x,v] of [[n,z],[w,f]])p.push([s*x*(1-.07*u),y+u*h,v+.009*u]);g.color(...c);g.hull(p)}
 const W=small?.19:big?.265:.224, nose=hunter?.138:small?.165:ordo?.147:big?.251:.207, cheek=small?(hunter?.203:nova?.236:.292):barge?.347:van?.257:.294
 box(edge,0,-.048,.055,W*2,.349,.71,.04);box(lead,0,-.197,.05,W*1.32,.119,.67,.032)
 box(plate,0,.124,.023,W*1.85,.083,.66,.022)
 slab(edge,cheek,nose,-.05,.185,-.456,-.244);slab(trim,cheek+.008,nose+.007,.081,.018,-.46,-.242);slab(ordo?silver:plate,cheek,nose,.115,.044,-.46,-.24)
 // Cropped wing motifs on the prow, with a red heraldic seal on the Ordo hulls.
 for(const s of sides){
  if(!small)box(band,s*(cheek-.043),-.038,-.264,.075,.373,.051,.009)
  for(let j=0;j<(rich?3:1);j++)box(ordo?red:trim,s*.081,.163,-.395+j*.022,.139-j*.032,.014,.015)
 }
 box(ordo?red:trim,0,.165,-.365,.031,.018,.135);if(ordo||grey)pin(gold,[0,.174,-.368],[0,.182,-.368],.044)
 // Recessed hangars, amber deck runners, ventral launch ports.
 const bays=relic?Number(kind==='vc480'):fish?0:barge?(grey||ultima?2:3):kind==='inq'||!grey&&(wing||kind==='strike')?2:van||grey&&!small?1:0
 for(let j=0;j<bays;j++){
  const w=bays===3?.148:bays===2?.137:.229,x=w*(j-(bays-1)/2)
  box(lead,x,-.019,-.455,w-.004,.146,.038,.007);box(ink,x,-.02,-.475,w-.022,.108,.012)
  box(trim,x,-.075,-.475,w-.01,.019,.051);lamp(()=>box(gold,x,-.052,-.482,w-.05,.01,.004),true)
 }
 if(kind==='vb480'){pipe(lead,0,-.16,-.654,.32,.073);pipe(gold,0,-.16,-.66,.038,.078);pipe(ink,0,-.16,-.67,.012,.056)}
 const tubes=relic?(['vd480','ve480','vf480'].includes(kind)?9:0):fish?6:barge&&!grey?6:van?4:hunter?2:0
 for(let j=0;j<tubes;j++){
  const x=tubes===9?(j%3-1)*.104:fish?(j%3-1)*.078:(j-(tubes-1)/2)*(hunter?.142:.079),y=tubes===9?-.139+.09*Math.floor(j/3):fish?-.064+.08*Math.floor(j/3):hunter?-.049:-.157,r=hunter?.06:.037
  bore(g,x,y,r*.79,r*.79,(u,v)=>-.456+.009*(v+.05)/.185)
 }
 if(grey&&!small)for(const x of barge?[-.085,.085]:[0]){pipe(lead,x,-.158,-.494,.092,.063);pipe(gold,x,-.158,-.499,.015,.068);pipe(ink,x,-.158,-.501,.006,.05)}
 // Separate round cupolas. Single blue-white optical aperture for a lance.
 function mount(z,h,type){
  const lens=type==='lens',bomb=type==='bomb',r=bomb?.046:lens?.032:.023
  if(h>.17)box(edge,0,(h+.15)/2,z,.206,h-.14,.138,.015)
  pin(trim,[0,h,z],[0,h+.027,z],.103,.096);pin(plate,[0,h+.025,z],[0,h+.12,z],.094,.074)
  box(lens?gold:band,0,h+.118,z,.041,.011,.062)
  if(lens)lamp(()=>box(silver,0,h+.127,z-.014,.034,.01,.062))
  for(const x of lens||hunter||bomb&&!big?[0]:bomb?[-.055,.055]:[-.038,.038]){
   const f=z-(lens?.189:bomb?.153:.134),y=h+.075
   pipe(lead,x,y,f,z-f,r,r*1.16);pipe(lens?gold:silver,x,y,f,.034,r*1.14)
   if(lens)lamp(()=>{pipe(silver,x,y,f-.014,.016,r*.94);pipe(silver,x,y,f+.039,.014,r*1.19)});else pipe(ink,x,y,f-.003,.006,r*.73)
  }
 }
 if(ordo){if(black)mount(-.282,.166,'macro');mount(-.111,black?.261:.166,battery?'bomb':'lens');mount(.065,black?.357:.266,battery?'bomb':'lens')}
 else if(small){mount(hunter?-.171:-.255,.166,'macro');if(!hunter)mount(-.02,.269,nova?'lens':'macro')}
 else if(!van){mount(big?-.143:grey?-.047:-.253,.166,'bomb');if(big)mount(.052,.289,'bomb')}
 else{box(band,0,.17,-.054,.09,.022,.377);for(const s of sides)box(plate,s*.118,.187,-.04,.095,.056,.332,.016)}
 for(const s of sides){
  if(small){
   slab(edge,cheek,.178,-.063,.132,.054,.303);box(band,s*.197,.04,.292,.09,.073,.067,.012)
  }else if(wing){
   box(lead,s*.285,-.05,-.023,.189,.272,.35,.025);box(ink,s*.38,-.04,-.023,.014,.166,.288)
   box(plate,s*.314,.103,-.023,.229,.061,.356,.011);box(band,s*.34,.137,-.023,.162,.014,.042)
   box(trim,s*.334,-.139,-.023,.185,.028,.328);lamp(()=>box(gold,s*.389,-.095,-.023,.011,.018,.251),true)
  }else{
   const hangars=kind==='va480'?4:['vc480','vd480'].includes(kind)?1:0;const count=relic?({va480:6,vb480:6,vc480:6,vd480:5,ve480:5,vf480:7})[kind]:ultima?4:barge?6:black||van?5:4,d=.392/count
   box(ink,s*W,-.046,-.025,.09,.275,.416,.01)
   for(let j=0;j<count;j++){
    const z=-.221+(j+.5)*d
    box(plate,s*(W+.037),.101,z,.132,.101,d-.005,.009)
    box(trim,s*(W+.077),.155,z,.034,.011,d*.59)
    if(rich)box(edge,s*(W+.045),-.175,z,.099,.064,d-.006,.007)
    if(j>=count-hangars){box(ink,s*.36,-.05,z,.123,.19,d-.004);box(gold,s*.424,-.12,z,.01,.02,d-.01);continue}
    for(const y of rich||big?[-.098,.003]:[-.045]){
     const x=s*(kind==='inq'?.44:barge?.427:.371)
     pin(silver,[s*(W+.038),y,z],[x,y,z],ultima?.044:.029,ultima?.035:.022)
     if(rich)pin(ink,[x,y,z],[x+s*.004,y,z],.016)
    }
   }
  }
  // Buttresses under the command deck and the vented stern.
  box(plate,s*(W-.012),-.017,.274,.111,.358,.195,.021)
  box(band,s*(W-.01),.003,.216,.118,.343,.042,.007)
  if(rich)for(let j=0;j<3;j++)box(lead,s*(W+.041),-.03,.266+j*.039,.031,.224,.018)
  for(let j=0;j<(rich?4:2);j++)box(trim,s*.097,.132,.329+j*.024,.121,.038,.012)
 }
 // Break up the exposed spine with radiator grilles, clear of the mounts.
 const bare=wing||kind==='strike'||hunter
 if(bare){
  box(edge,0,.173,.005,.207,.052,.226,.012)
  box(ink,0,.198,.005,.148,.012,.196)
  for(let j=0;j<6;j++)box(grey?red:silver,0,.208,-.077+j*.032,.128,.012,.012)
 }
 if(!small)for(const s of sides){
  box(edge,s*.167,.162,-.019,.044,.044,.389,.009)
  for(let j=0;j<5;j++)box(trim,s*.167,.183,-.174+j*.077,.048,.015,.023)
 }
 const span=small?.315:big?.497:.426
 box(edge,0,.2,.239,span*.85,.122,.159,.021)
 box(trim,0,.273,.224,span,.038,.124,.009)
 box(ink,0,.312,.223,span*.91,.059,.106,.008)
 lamp(()=>{for(let j=-2;j<=2;j++)box(silver,j*span*.158,.313,.169,span*.123,.034,.019)},black)
 box(plate,0,.364,.227,span,.054,.139,.016)
 for(const x of big?[-.151,0,.151]:grey?[-.07,.07]:[0]){
  box(ordo?red:edge,x,.413,.236,.087,.067,.076,.008)
  pin(trim,[x,.441,.236],[x,x===0?.593:.525,.236],.046,.004)
 }
 box(edge,0,-.057,.391,W*2.05,.329,.099,.02)
 const drives=small?[0]:ordo?[-.16,0,.16]:[-.127,.127],r=small?.139:ordo?.082:barge?.087:.109
 for(const x of drives)for(const y of barge?[-.137,.029]:[-.045]){
  pipe(lead,x,y,.416,.047,r,r*.92);pipe(trim,x,y,.463,.016,r);pipe(ink,x,y,.479,.013,r*.85);lamp(()=>pipe(silver,x,y,.492,.007,r*.64))
 }
})}
