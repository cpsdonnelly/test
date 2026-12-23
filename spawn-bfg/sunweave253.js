import {bore} from './hullPorts.js'
// Solar clippers. Rig count, spread, sweep of trailing sabres, prow battery, pulsar, tubes, decks, Impalers.
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material(),detailRange=[.25,1]
const yard={
 moon5:[2,.41,.46,16,0,6,0,0],
 dying5:[3,.41,.46,16,0,0,0,3],
 iron5:[2,.41,.46,16,0,0,6,0],
 rose5:[3,.41,.46,16,3,0,0,0],
 blade5:[1,0.26,0.24,5,0,0],
 thorn5:[2,0.19,0.3,2,0,2],
 shade5:[1,0.2,0.38,2,1,0],
 lotus5:[2,0.21,0.41,6,0,4],
 veil5:[2,.34,.39,6,2,0],
 mirror5:[1,0.24,0.42,6,2,0],
 claw5:[2,0.39,0.35,12,0,4],
 flayed5:[2,0.32,0.36,12,2,0],
 biel4:[3,.39,.38,0,2,8,4],wild4:[3,.39,.44,10,2,4,4],flame4:[2,.37,.32,16,2,0,4],ulthwe4:[3,.37,.35,12,2,4],eldanesh4:[1,.36,.4,2,1],wyrm4:[3,.35,.46,16,4,8],voidstalker:[3,.31,.44,8,4,4,4],supernova:[2,.38,.23,0,3],eclipse:[2,.26,.46,0,2,0,4],shadow:[1,.19,.32,12,0,4],
 aurora:[2,.2,.37,0,2,4],solaris:[1,.24,.12,10],hellebore:[2,.15,.3,2,1,0,1],aconite:[1,.24,.17,5],nightshade:[1,.1,.47,1,0,2],hemlock:[2,.17,.43],
 voidDragon4:[3,.4,.44,16,2,0,4],dragon4:[3,.34,.28,12,0,8],wraith4:[2,.31,.18,8,0,4],hunt4:[1,.27,.31,3],
 fiend5:[2,.28,.4,12,0,0,4],bleak5:[2,.38,.24,12,0,0,0,2],burn5:[1,.27,.46,6,0,0,2],gaze5:[2,.24,.36,6,0,0,0,2],hook5:[1,.18,.21,2,0,0,0,1],fang5:[2,.18,.46,1,0,2],spike5:[1,.22,.39,4],
 sunCargo253:[1,.18,.24,2],thornCargo253:[1,.21,.31,2]
}
export function weave(m,lod,key,fit='') {build(m,g=>{
 let [rig,spread,tail,fp,pulse,torp,bay,barb]=yard[key]
 const dark=key.endsWith('5')||key==='thornCargo253',craft=key.endsWith('4'),dragon=key==='dragon4'||key==='voidDragon4'||key==='biel4'||key==='flame4',ghost=fit.includes('G'),royal=key==='voidstalker'||key==='wyrm4'||key==='wild4',big=royal||dragon||key==='supernova',cargo=key.endsWith('Cargo253'),fine=lod<2&&detail>.6
 if(key==='hellebore'&&fit==='T'){torp=2;bay=0}
 if(fit.includes('L')){fp=0;pulse=key==='hunt4'?1:dragon?3:2}
 if(fit.includes('B')){torp=0;bay=dragon?4:2}
 if(ghost)torp=0
 const ivory=dark?[.43,.087,295]:ghost?[.82,.06,196]:[.802,.035,91],rim=dark?[.73,.115,25]:[.8,.121,80],sea=key==='biel4'?[.43,.12,160]:key==='wild4'?[.48,.18,25]:dark?[.28,.084,335]:craft?[.42,.125,255]:[.48,.1,184],shade=[.204,.047,dark?300:232],glass=[.8,.158,dark?114:191],silk=key==='biel4'?[.89,.025,135]:key==='wild4'?[.61,.21,27]:key==='flame4'?[.88,.16,94]:dark?[.535,.189,7]:ghost?[.59,.124,208]:craft?[.79,.14,74]:[.685,.156,335]
 g.smooth(.77);g.metalness(.26);g.roughness(.38)
 const ball=(c,x,y,z,a,b,d)=>{g.color(...c);g.sphere([x,y,z],[a,b,d],fine?10:6)}
 const rod=(c,x,y,z,end,a,b=a)=>{g.color(...c);g.cylinder([x,y,z],[x,y,end],a,b,fine?10:6)}
 const wire=(c,path,r)=>{g.color(...c);g.tube(path,r,fine?7:5)}
 const glow=f=>{g.save();g.emissive(...glass,1.6);f();g.restore()}
 // pearl hull over recessed engine bed
 ball(shade,0,-.315,.04,.154,.109,.411);ball(ivory,0,-.27,-.041,.151,.118,.371)
 rod(sea,0,-.281,-.49,-.11,.008,.141)
 ball(sea,0,-.183,-.01,.102,.079,.18);ball(rim,0,-.142,-.049,.076,.052,.098)
 glow(()=>ball(glass,0,-.118,-.059,.056,.045,.074))
 if(key==='solaris')ball(rim,0,-.18,-.223,.115,.044,.062)
 for(const s of [-1,1]){
  g.save();g.scale(s,1,1)
  // sabres sweep back to support canted sails; raiders also carry recurved hooks
  if(bay&&!barb){
   // exterior hangar locators visible above the rolled-under openings
   ball(shade,.224,-.232,-.14,.044,.029,.066)
   for(let i=0;i<(bay===4?2:1);i++)glow(()=>ball(glass,.224,-.206,-.152+i*.026,.03,.011,.008))
  }
  const wing=[[.064,-.305,-.246],[.21,-.305,-.145],[.36,-.29,-.045],[.443,-.27,tail*.54],[.48,-.244,tail]]
  wire(sea,wing,[.061,.086,.065,.036,.004]);wire(rim,wing.map(([x,y,z],i)=>[x,y+[.056,.078,.06,.03,0][i],z]),.01)
  if(dark||big||craft)wire(dark?rim:ivory,[[.17,-.331,-.105],[.308,-.316,-.15],[.404,-.289,-.218],[.452,-.248,dark?-.444:-.305]],[.043,.049,.031,.002])
  if(fine)for(let i=0;i<3;i++)ball(ivory,.193+.066*i,-.244,-.088+.05*i,.039,.031,.086)
  ball(ivory,.105,-.302,.228,.087,.093,.198)
  rod(sea,.105,-.31,.32,.437,.081,.066);rod(rim,.105,-.31,.429,.451,.07);rod(shade,.105,-.31,.451,.46,.053)
  glow(()=>rod(glass,.105,-.31,.46,.497,.042,.016))
  if(cargo)for(let i=0;i<3;i++)ball(rim,.206,-.339,.06+i*.097,.094,.112,.06)
  g.restore()
 }
 // Billowed solar cloth: asymmetric crescent lobes stitched between gold spars.
 function sail(side,h){
  const rows=dark?4:fine?9:5
  const rake=dark?.312:key==='hemlock'||key==='nightshade'?.263:key==='shadow'||key==='eclipse'?.034:.149
  const at=(i,u)=>{const t=i/rows,b=Math.sin(t*Math.PI),z=(side?.064:.106)+t*rake-b*.035
   return [side*(.096+t*spread+b*.032+Math.sin(u*Math.PI)*.044),-.254+t*h,z+(u-.5)*(.266*(1-t)+.26*b+.012)+(dark&&u===1&&i%2?.073:0)]}
  for(const u of [0,.33,.68,1]){
   if(u===1||u===0)wire(u===0?ivory:rim,Array.from({length:rows+1},(_,i)=>at(i,u)),u===0?.016:.009)
   if(u===1)continue
   const v=u===0?.33:u===.33?.68:1
   for(let i=0;i<rows;i++){
    g.color(...(i===1||i===rows-2?rim:u===0?sea:u===.33?silk:[silk[0]-.1,silk[1]-.026,silk[2]-11]))
    g.quad(at(i,u),at(i,v),at(i+1,v),at(i+1,u))
   }
  }
  const [x,y,z]=at(rows,0);glow(()=>ball(glass,x,y,z,.019,.022,.022))
 }
 if(rig!==2)sail(0,dark?.68:.72)
 if(rig!==1)for(const s of [-1,1])sail(s,rig===3?.505:dark?.619:.718)
 // forward banks; single lenses are pulsars, not gun pairs
 function lance(x,y,z){
  rod(sea,x,y,z+.06,-.128,.04,.059);rod(ivory,x,y,z+.018,z+.122,.034,.046);rod(rim,x,y,z,z+.031,.04)
  glow(()=>ball(glass,x,y,z,.029,.029,.021))
 }
 if(pulse)for(let i=0;i<pulse;i++)lance(key==='wild4'?(i?1:-1)*.29:royal?Math.sign(i-1.5)*(.218+Math.abs(i-1.5)*.084):(i-(pulse-1)/2)*.102,royal?-.205:-.184,royal?-.35:-.47+Math.abs(i-(pulse-1)/2)*.047)
 if(key==='ulthwe4')lance(0,-.37,-.45)
 if(key==='hemlock')lance(0,-.375,-.479)
 if(key==='supernova')for(const s of [-1,1])lance(.075*s,-.375,-.398)
 const guns=(n,y,start,z)=>{for(let i=0;i<n;i++){
  const x=start+.071*i,tip=z+i*.035
  for(const s of [-1,1]){rod(sea,x*s,y,tip,-.131,.022,.044);rod(ivory,x*s,y,tip+.05,tip+.067,.03);rod(rim,x*s,y,tip,tip+.04,.027);rod(shade,x*s,y,tip-.006,tip,.019)}
 }}
 if(fp)guns(Math.ceil(fp/4),royal||key==='sunCargo253'?-.394:-.241,royal?.164:.13,royal?-.251:-.37)
 if(torp)for(const s of [-1,1]){
  // pair of cheek guards around launcher
  wire(rim,[[s*.087,-.35,-.39],[s*.115,-.28,-.326],[s*.085,-.191,-.21]],[.013,.024,.009])
 }
 if(fit==='K'){for(const x of [-.055,.055])lance(x,-.392,-.45);torp=0}
 if(ghost)guns(dragon?2:1,-.387,.055,-.36)
 if(torp){
  const z=key==='fang5'?-.473:-.405,y0=torp===8?-.333:-.379,cols=Math.min(4,torp)
  g.color(...sea);g.box([-cols*.033-.012,y0-.045-.068*Math.floor((torp-1)/4),z],[cols*.033+.012,y0+.045,-.127],.009)
  for(let i=0;i<torp;i++)bore(g,((i%4)-(cols-1)/2)*.065,y0-Math.floor(i/4)*.068,.026,.026,()=>z)
 }
 if(bay)for(let i=0;i<bay;i++){
  const x=(i-(bay-1)/2)*.113,z=royal?-.395:-.218,y=royal?-.287:-.394
  g.color(...ivory);g.box([x-.056,y-.054,z],[x+.056,y+.054,-.015],.015)
  g.color(...shade);g.box([x-.048,y-.036,z-.009],[x+.048,y+.036,z+.005],.004)
  glow(()=>{g.color(...glass);g.box([x-.039,y-.031,z-.012],[x+.039,y-.02,z-.008])})
 }
 if(barb)for(let i=0;i<barb;i++){
  const x=(i-(barb-1)/2)*.186
  rod(shade,x,-.372,-.334,-.09,.073,.057);rod(rim,x,-.372,-.34,-.326,.076);rod(silk,x,-.372,-.5,-.334,.002,.057)
  for(const s of [-1,1])wire(ivory,[[x,-.37,-.418],[x+s*.054,-.37,-.379],[x+s*.081,-.37,-.31]],[.008,.021,.002])
 }
})}
