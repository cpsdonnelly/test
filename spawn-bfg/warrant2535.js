// Merchant Princes: enamel on a dark, trussed keel. Yard codes as in expedition.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material(),detailRange=[.25,1]
const stock={archisNoca:[2,0,2,9],tradePinnace:[0,1],tradeBrigantine:[2,1],tradeCargo:[0,1],brig:[1,0,2],galleon:[3,2,6,9],gcarrier:[3,2,4,10],grand:[2,0,9,7,7],grandbay:[2,0,4,10],line:[2,2,9,6,7],conveyor:[2,1,5],carrack:[2,0,1],carrier:[0,1,4],monitor:[2,0],sloop:[2,0],caravel:[2,0],cutter:[2,0],transport:[2,0]}
export function warrant(m,lod,k,yard,fish492=false){build(m,g=>{
 const [prow,dors,...sides]=yard?[yard[4],yard[3],...yard.slice(5).filter(Boolean)]:stock[k]
 const alien=k==='cutter',tank=k==='monitor',bulk=k==='conveyor',hauler=k==='transport'||k==='tradeCargo',cargo=bulk||k==='carrack'||hauler||k==='caravel'||k==='sloop',small=!sides.length||k==='carrier',big=k==='line'||k.startsWith('grand'),fine=!(lod>1),n=fine?12:7
 const ink=[.21,.022,258],slate=[.38,.039,248],gold=[.81,.127,81],brass=[.59,.108,65],ivory=[.85,.037,80],sea=[.51,.083,186],ruby=alien?sea:hauler?[.64,.128,57]:[.48,.152,21],roof=big?[.35,.068,185]:ruby
 const box=(c,x,y,z,w,h,d,r=0)=>{g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],fine||r>=.019?r:0)}
 const rod=(c,a,b,r,t=r,q=n)=>{g.color(...c);g.cylinder(a,b,r,t,q)}
 const tube=(c,x,y,z,l,r,t=r)=>rod(c,[x,y,z],[x,y,z+l],r,t)
 const light=(f,blue=false)=>{g.save();g.emissive(.84,.126,blue?207:68,2.6);f();g.restore()}
 const w=tank?.331:alien?.165:k==='sloop'?.18:bulk?.321:big?.28:.246
 g.metalness(.34);g.roughness(.43)
 box(ink,0,-.047,.036,w*2,.353,.732,.054)
 box(slate,0,-.216,.054,w*1.4,.112,.634,.038)
 box(ruby,0,.104,.017,w*2+.033,.096,.69,.024)
 box(ivory,0,.153,.021,w*2+.025,.027,.65,.007)
 // Gilt-edged curved beak, raised central stem and enamel cheeks.
 const bw=tank?.385:alien?.191:big?.327:cargo?.236:.281
 for(const s of [-1,1]){
  const rim=[[0,-.478],[bw*.39,-.443],[bw*.89,-.354],[bw,-.256]],pts=[]
  for(const y of [-.212,.152]){
   const p=rim.map(([x,z])=>[x*s*(1-y*.34),y,z+y*.092]);pts.push(...p,[0,y,-.243]);
   for(let j=1;j<p.length;j++)rod(gold,p[j-1],p[j],.013,.013,7)
  }
  g.color(...ruby);g.hull(pts)
  box(brass,s*(w+.012),.072,.016,.043,.04,.553)
  if(fine)for(let i=0;i<4;i++)box(gold,s*w,.169,.22+i*.034,.048,.022,.013)
 }
 box(gold,0,.158,-.359,.049,.035,.221,.009)
 if(k==='tradePinnace')for(const x of [-.068,.068]){tube(brass,x,-.124,-.516,.133,.05);tube(ink,x,-.124,-.521,.01,.034)}
 if(k==='archisNoca')for(const x of [-.154,0,.154]){rod(gold,[x,.162,.12],[x,.258,.12],.04,.029);tube(ink,x,.235,.054,.074,.012)}
 if(prow===3){box(slate,0,-.189,-.387,.424,.19,.176,.019);for(const x of [-.135,0,.135])for(const y of [-.235,-.142]){tube(gold,x,y,-.49,.054,.043);tube(ink,x,y,-.496,.01,.031)}}
 if(fish492){for(const x of [-.062,.062]){tube(brass,x,-.048,-.47,.098,.052,.06);tube(ink,x,-.048,-.478,.013,.039)}}else if(prow===1||alien||tank)for(const x of prow===1?[-.112,0,.112]:[0]){
 const z=x?-.484:-.512;tube(slate,x,-.048,z,.174,.041,.079);tube(gold,x,-.048,z,.027,.047);light(()=>tube(ivory,x,-.048,z-.007,.009,.03),true)}
 for(const s of [-1,1]){
  for(let j=0;j<4;j++)box(brass,s*w*.8,.177,-.16+.098*j,.054,.032,.017,.005)
  if(!cargo)box(brass,s*w*.67,.17,-.003,.017,.016,.433)
 }
 // Disc barbettes. Forward and lateral horizons clear above the gunwales.
 function turret(z,y,lance,strong){
 const r=strong?.108:.084
 rod(brass,[0,.159,z],[0,y-.052,z],r*1.1);rod(gold,[0,y-.054,z],[0,y-.031,z],r*1.06)
 rod(slate,[0,y-.032,z],[0,y+.039,z],r,r*.79)
 box(ruby,0,y+.04,z,r*.99,.018,.046,.005)
 if(lance){tube(gold,0,y,z-.115,.075,.029,.049);tube(slate,0,y,z-.156,.054,.029);light(()=>tube(ivory,0,y,z-.16,.008,.024),true)}
 else for(const s of [-1,1]){tube(ink,s*r*.43,y,z-.132,.083,.017,.023);tube(ivory,s*r*.43,y,z-.14,.036,.019)}
 }
 if(prow===2)turret(-.298,.242,false,tank||big||bulk)
 if(dors===2){turret(-.081,.31,true,false);turret(.102,.411,true,false)}
 if(dors===1)turret(.006,.347,false,!small)
 // Armoured doors with individual runway markings; twin macros vs single luminous lance.
 for(const s of [-1,1]){
 let z=-.224,total=sides.reduce((a,b)=>a+(b>=5?2:1),0)
 for(const code of sides){
 const length=.45*(code>=5?2:1)/total,bay=code===4||code===10,lance=code===8||code===9
 let count=bay?(code===4?1:2):lance?(code===8?4:2):bulk?8:k==='carrack'?3:code===7?2:code===6?3:code===1?3:code===5?5:2
 for(let i=0;i<count;i++){
 const d=length/count,t=z+d*(i+.5),x=w+(bay?.154:.071)
 box(bay?slate:ruby,s*(x+w-.018)/2,-.045,t,x-w+.018,.255,d*.936,.009)
 box(ink,s*x,-.04,t,.019,.157,d*.8)
 if(bay){box(ivory,s*(x-.05),.089,t,.175,.044,d*.95,.008);box(roof,s*(x-.048),.115,t,.159,.016,d*.71);box(gold,s*x,.127,t,.069,.01,d*.098);box(brass,s*(x-.025),-.129,t,.135,.04,d*.94);light(()=>box(gold,s*(x+.012),-.102,t,.009,.019,d*.71),true)}
 else{
 box(gold,s*(x-.017),.091,t,.071,.031,d*.68,.005)
 if(lance){rod(brass,[s*x,-.034,t],[s*(x+.063),-.034,t],Math.min(.052,d*.47),Math.min(.032,d*.45));light(()=>rod(ivory,[s*(x+.059),-.034,t],[s*(x+.09),-.034,t],Math.min(.026,d*.43),Math.min(.021,d*.37)),true)}
 else for(const y of [-.081,-.008])rod(ivory,[s*x,y,t],[s*(x+(code===7?.102:.067)),y,t],Math.min(.019,d*.47),Math.min(.015,d*.42),7)
 }
 }z+=length
 }
 if(yard){
  if(yard[2])box(ink,s*.203,.08,-.337,.095,.149,.107,.015)
  if(s<0||yard[0]>1)if(yard[0]){
   const x=s*(w-.065);rod(brass,[x,.144,.202],[x,.214,.202],.04);rod(gold,[x,.21,.202],[x,.253,.202],.038,.024);tube(ink,x,.23,.129,.074,.011)
  }
  for(let j=0;j<yard[1];j++)box(sea,s*(w-.065),.17,.117-j*.039,.05,.044,.027,.006)
  for(let j=0;j<sides.filter(c=>c===3).length;j++){
   const zz=-.152+j*.124;box(sea,s*(w+.036),.202,zz,.105,.103,.115,.009);box(gold,s*(w+.036),.202,zz,.109,.107,.018,.003)
  }
 }
 // Clip-on holds, iron straps and hatch caps. Heavy conveyor carries its cargo above gun deck.
 if(cargo){const count=bulk?6:hauler?4:k==='sloop'?1:3,d=.445/count
 for(let i=0;i<count;i++){
 const z=-.221+d*(i+.5),h=sides.length?.196:.009,x=s*(sides.length?w-.044:w+.031),b=sides.length?.176:hauler?.333:.231
 box((i%3===0?sea:i%3===1?brass:ruby),x,h,z,b,sides.length?.132:.365,d*.925,.023)
 box(brass,x,h,z,b+.013,sides.length?.148:.378,d*.158,.004)
 box(ivory,x,h+(sides.length?.08:.198),z,b*.46,.022,d*.44,.006)
 }}
 if(alien||tank){g.color(...(alien?ivory:slate));g.hull([[s*w*.69,.096,-.223],[s*w*.69,-.151,-.222],[s*.483,.047,.228],[s*.409,-.142,.289],[s*w*.8,.16,.325],[s*w*.8,-.156,.33]]);rod(gold,[s*w,.075,-.18],[s*.479,.054,.236],.014)}
 }
 if(!dors&&!cargo){
 box(roof,0,.192,.012,.234,.07,.391,.02)
 for(let i=0;i<(big?4:3);i++)box(gold,0,.229,-.124+i*.082,.177,.025,.019,.005)
 if(big||k==='brig'){g.color(...roof);g.hull([[-.062,.215,-.162],[.062,.215,-.162],[-.052,.218,.2],[.052,.218,.2],[0,.376,.116],[0,.371,.193]]);rod(gold,[0,.218,-.158],[0,.38,.117],.016)}
 }
 // Three-tier merchant palace. Amber lanterns and the house pennant aft of the guns.
 const a=small?.15:big||bulk?.254:.201,H=small?.315:.395
 box(slate,0,.234,.289,a*2,.158,.149,.02);box(gold,0,.297,.28,a*2+.034,.024,.144,.006)
 if(!small)box(roof,0,.349,.286,a*1.41,.095,.099,.011)
 light(()=>box(ivory,0,H,.28,a*1.83,.037,.115,.008));box(roof,0,H+.03,.28,a*2,.037,.126,.012)
 box(brass,0,H+.057,.28,a*1.28,.023,.072,.005)
 if(fine)for(let x=-2;x<=2;x++)box(brass,x*a*.34,H,.221,.013,.049,.013)
 for(const x of big||tank?[-a*.69,0,a*.69]:[0])rod(gold,[x,H+.041,.281],[x,H+(x?.131:.174),.281],.031,.004,8)
 if(!hauler){g.color(...ruby);g.hull([[0,H+.158,.281],[0,H+.09,.281],[.066,H+.121,.392],[.018,H+.12,.321]])}
 box(ink,0,.117,.399,w*1.59,.129,.089,.012)
 for(let i=0;i<3;i++)box(brass,0,.186,.37+i*.026,w*1.37,.019,.014)
 for(const x of (small&&!tank&&!hauler?[0]:[-w*.51,w*.51]))for(const y of small||cargo&&!bulk?[-.041]:[-.137,.041]){
 const r=x===0?.133:.09;tube(slate,x,y,.354,.108,r*.98,r);tube(gold,x,y,.453,.02,r*1.04);tube(ink,x,y,.471,.014,r*.85);light(()=>tube(ivory,x,y,.483,.014,r*.66,r*.53),alien)
 }
})}
