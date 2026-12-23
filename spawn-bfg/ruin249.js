import {bore} from './hullPorts.js'
// XR 07. Prow / flank galleries (fore to aft) / dorsal / enamel / stern flare.
// M macro, L lance, B bay, T torpedo. Port patterns aren't a strength scale.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material(),detailRange=[.25,1]
const fits={
 hecate:["M", "MB", "L", 358, 0.45],
 executorFish280:["T", "LLL", "", 292, 0.42],
 executor:["", "LLL", "", 292, 0.42],
 nephilimFish280:["T", "MMB", "", 310, 0.42],
 nephilim:["", "MMB", "", 310, 0.42],
 retaliatorFish280:["T", "MLB", "", 350, 0.42],
 retaliator:["", "MLB", "", 350, 0.42],
 slav486:['T','MMLM','M',27,.48],
 est485:['B','MMMB','L',112,.44],
 scion484:['B','MMBB','L',252,.39],
 wage482:['T','LBLB','M',318,.41],
 relictor:["T", "MLMM", "M", 16, 0.45],
 desecrator:["T", "LLBB", "M", 325, 0.45],
 desolator:['T','LLLL','M',320,.47], despoiler:['B','MMBB','L',355,.39],
 repulsive:['T','MMM','L',20,.435],styx:['M','BBB','L',288,.35],
 hellfire:['M','ML','L',5,.422],
 hades:['L','MM','L',352,.395],acheron:['M','LL','L',310,.49],
 devastation:['M','LB','',275,.415],carnage:['M','RM','',15,.365],
 inferno:['M','LM','',35,.38],murder:['L','MM','',327,.445],slaughter:['M','ML','',352,.49],
 fanatic:['L','m','',295,.345],schismatic:['T','LL','',338,.48],heretic:['M','m','',14,.42],
 idolator:['L','','',313,.5],infidel:['T','','',344,.39],havoc:['F','','',25,.45],iconoclast:['M','','',287,.315],
 pk102:['A','MM','L',8,.5]
}
export function ruin249(m,lod,key){build(m,g=>{
 const murder=key==='murderLance249',fish=key==='despoilerFish249',kind=murder?'murder':fish?'despoiler':key
 const [prow,base,top,hue,flare]=fits[kind],banks=murder?'LM':base,small=!banks,pk=prow==='A',carrier=prow==='B',big=carrier||pk||['desolator','desecrator','relictor','slav486','wage482'].includes(kind),fast=flare>.45
 const shell=[.52,.14,hue],violet=[.385,.093,318],ink=[.235,.041,306],voidC=[.135,.025,293],gold=[.785,.116,74],ivory=[.84,.03,83],iron=[.585,.035,265],pink=[.81,.138,346]
 g.metalness(.34);g.roughness(.46)
 const box=(c,x,y,z,w,h,d,b=0)=>{g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 const rod=(c,a,b,r,t=r,n=8)=>{g.color(...c);g.cylinder(a,b,r,t,n)}
 const tube=(c,x,y,z,d,r,t=r)=>rod(c,[x,y,z],[x,y,z+d],r,t,12)
 const glow=fn=>{g.save();g.emissive(.8,.17,350,1.7);fn();g.restore()}
 const plate=(c,points,y,h)=>{g.color(...c);const p=[];for(const [x,z] of points)p.push([x,y,z],[x,y+h,z]);g.hull(p)}
 const w=small?.175:.214,flanks=[-1,1]
 box(ink,0,-.067,.043,w*2,.34,.696,.042)
 box(violet,0,.102,.017,w*2+.035,.089,.656,.022)
 box(gold,0,.06,0,w*2+.04,.015,.583)
 box(shell,0,.148,-.013,.25,.047,.486,.012)
 // swept shoulder fins, drive heat exchangers and rimmed exhausts
 for(const s of flanks){
  const tail=[[s*.11,.135],[s*.25,.21],[s*flare,fast?.475:.406],[s*.136,.366]]
  plate(gold,tail,-.062,.042);plate(shell,tail,-.025,.102)
  rod(ivory,[s*.265,.08,.261],[s*flare,.109,fast?.49:.416],.032,.002)
  for(let j=0;j<3;j++)box(iron,s*(.196+.028*j),.085,.285+.037*j,.089,.021,.018)
  box(violet,s*.109,.115,.347,.167,.094,.123,.013)
  for(let j=0;j<4;j++)box(ink,s*.109,.163,.308+j*.026,.133,.008,.013)
  for(const y of big?[-.15,.038]:[-.061]){
   const x=s*(big?.133:.12),r=big?.095:.117
   tube(iron,x,y,.342,.115,r*.76,r);tube(gold,x,y,.448,.022,r*1.1);tube(ink,x,y,.47,.014,r*.91);glow(()=>tube(pink,x,y,.484,.006,r*.66))
  }
  // black recessed galleries, broken out on the shoulders for recognition from above
  for(let i=0;i<banks.length;i++){
   const pitch=.427/banks.length,z=-.232+pitch*(i+.5),type=banks[i]
   if(type==='B'){
    box(ink,s*.292,-.04,z,.205,.29,pitch*.973,.018)
    const n=banks==='LB'?2:1
    for(let j=0;j<n;j++){
     const dz=pitch/n,t=z+dz*(j-(n-1)/2)
     box(voidC,s*.393,-.046,t,.017,.181,dz*.84);box(iron,s*.35,-.149,t,.208,.025,dz*.89)
     box(shell,s*.339,.094,t,.193,.055,dz*.96,.009);box(gold,s*.433,.113,t,.03,.022,dz*.8)
     glow(()=>box(pink,s*.426,-.13,t,.035,.01,dz*.69))
     box(ivory,s*.338,.124,t,.105,.007,.014)
    }
   }else if(type==='L'){
    box(violet,s*.262,-.024,z,.163,.269,pitch*.83,.025)
    box(shell,s*.251,.124,z,.168,.069,pitch*.79,.014);box(gold,s*.266,.16,z,.113,.009,.033)
    if(kind==='hellfire'){
     for(const y of [-.082,.033]){
      rod(gold,[s*.317,y,z],[s*.376,y,z],.052,.046,10)
      rod(iron,[s*.374,y,z],[s*.49,y,z],.035,.023,10)
      glow(()=>rod(pink,[s*.489,y,z],[s*.495,y,z],.016))
     }
    }else{
    rod(gold,[s*.317,-.026,z],[s*.376,-.026,z],.078,.069,10)
    rod(iron,[s*.374,-.026,z],[s*.49,-.026,z],.052,.034,10)
    glow(()=>rod(pink,[s*.489,-.026,z],[s*.495,-.026,z],.025))
    }
   }else{
    const n=type==='m'?5:banks.length>=3?2:4
    box(iron,s*.239,-.045,z,.111,.252,pitch*.971,.012)
    box(shell,s*.244,.096,z,.15,.06,pitch*.957,.008)
    for(let j=0;j<n;j++){
     const dz=pitch/n,t=z+dz*(j-(n-1)/2)
     box(voidC,s*.295,-.046,t,.018,.175,dz*.797)
     box(gold,s*.227,.133,t,.084,.02,.015)
     for(const y of [-.085,-.006])rod(iron,[s*.3,y,t],[s*(type==='R'?.46:.391),y,t],.019,.016,6)
    }
   }
  }
  if(small){const fin=[[s*.135,-.13],[s*.339,.083],[s*.142,.17]];plate(shell,fin,-.103,.173);plate(gold,fin,.07,.022)}
 }
 // paired swept tusks around a compact armoured collar
 const nose=small?-.237:-.311
 for(const s of flanks){
  const x=carrier?.37:pk?.41:small?.242:.296
  const jaw=[[s*.026,nose-.078],[s*x,nose+.03],[s*.216,nose+.124],[0,nose+.134]]
  plate(violet,jaw,-.18,.27);plate(gold,jaw,.089,.017);plate(shell,jaw,.106,.027)
  rod(ivory,[s*(x-.055),.027,nose+.04],[s*x*.73,-.021,nose-.104],.04,.003)
 }
 if(carrier){
  box(iron,0,-.044,-.357,.61,.279,.131,.016)
  for(const s of flanks)for(const y of fish||kind==='scion484'?[.012]:[.016,-.101]){
   box(voidC,s*.143,y,-.421,.251,.095,.019);glow(()=>box(pink,s*.143,y-.04,-.435,.21,.012,.012))
  }
 }
 if(prow==='T'||pk||fish||kind==='scion484'){
  const y=pk?-.321:fish?-.141:-.091
  box(iron,0,y,-.356,.4,.167,.107,.014)
  for(const x of small?[-.088,.088]:[-.12,0,.12])bore(g,x,y,.044,.044,()=>carrier?-.423:-.4095)
 }
 if(prow==='L'||kind==='est485')for(const x of kind==='est485'?[-.15,0,.15]:small?[0]:[-.098,.098]){
  tube(iron,x,-.047,-.459,.185,.05,.075);tube(gold,x,-.047,-.493,.036,.047);glow(()=>tube(pink,x,-.047,-.499,.008,.028))
 }
 if(prow==='F')for(const x of [-.065,.065])tube(iron,x,-.056,-.475,.203,.032,.048)
 if(pk){
  // Armageddon: central dark iris and a ring of articulated gold petals
  tube(ink,0,-.045,-.499,.27,.15,.176);tube(gold,0,-.045,-.511,.034,.158);tube(voidC,0,-.045,-.515,.012,.123)
  glow(()=>tube(pink,0,-.045,-.522,.009,.072));tube(ink,0,-.045,-.525,.005,.046)
  for(let j=0;j<8;j++){
   const a=Math.PI*j/4,x=Math.sin(a),y=Math.cos(a)
   rod(iron,[x*.157,y*.157-.045,-.312],[x*.168,y*.168-.045,-.461],.04,.029)
   rod(gold,[x*.168,y*.168-.045,-.461],[x*.129,y*.129-.045,-.555],.029,.002)
  }
 }
 // Low prow train. Tall dorsal train sits above and aft of it, on steps.
 function turret(z,y,macro){
  rod(gold,[0,y,z],[0,y+.022,z],.093,.09,12)
  rod(violet,[0,y+.021,z],[0,y+.096,z],.089,.065,12)
  box(shell,0,y+.094,z,.099,.012,.071,.004)
  for(const x of macro?[-.038,.038]:[0]){
   const r=macro?.017:.026,l=macro?.137:.164
   tube(iron,x,y+.059,z-l,l-.04,r,r*1.3);tube(gold,x,y+.059,z-l-.009,.018,r*1.14)
  }
 }
 if(small||prow==='M'||pk)turret(small?-.139:-.276,small?.173:.134,true)
 if(top){
  for(let j=0;j<(kind==='hellfire'?1:2);j++){
   const z=-.095+j*.192,y=.223+j*.106
   box(iron,0,(.155+y)/2,z,.21,y-.155,.194,.011);turret(z,y,top==='M')
  }
 }else{
  const n=small?2:5
  for(let i=0;i<n;i++){
   const z=.14-i*.073
   box(gold,0,.174,z,.143,.019,.039);rod(ivory,[0,.18,z],[0,.242+(n-i)*.018,z+.059],.034,.002)
  }
 }
 // Lantern bridge, recessed visor between two broad lips, swept aerials aft.
 box(violet,0,.189,.243,.332,.179,.114,.019)
 box(shell,0,.293,.247,.239,.148,.085,.015)
 box(gold,0,.355,.244,.364,.033,.109,.007)
 glow(()=>box(pink,0,.385,.244,.297,.03,.089))
 box(ink,0,.413,.244,.344,.035,.111,.008)
 for(const s of flanks){
  box(ink,s*.084,.386,.197,.013,.038,.009)
  rod(ivory,[s*.144,.416,.247],[s*.185,.498,.282],.025,.002)
 }
})}
