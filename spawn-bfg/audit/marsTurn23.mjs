import {loadGame} from './loadgame.mjs'
import {panel,trimHeading} from '../helm.js'
import {editor,encode,sail} from '../duelHelm.js'
import assert from 'node:assert/strict'
const a=await loadGame('newGame G musterUnit click moveRules turnPath pathFor'.split(' '))
let press=''
Object.assign(globalThis,{bfgBench:{},pointer:{touch:true,down:false},bfgBoxes:[],deckPress1046:b=>b.text===press})
a.newGame();const g=a.G
Object.assign(g,{scen:'fleet',auto:false,turn:2,phase:'move',actor:0,busy:false,sel:0,arcs:true,atk:0,fleets:[{list:'gothic'},{list:'incursion'}]})
const unit=(cls,team,x,z)=>{const u=a.musterUnit(g.fleets[team],team,{name:cls,ships:[[cls,cls]]});u.placed=true;const s=u.ships[0];Object.assign(s,{off:false,x,z,yaw:0});return s}
const mars=unit('mars',0,0,0),light=unit('dauntless',0,-3,0),enemy=unit('murder',1,0,-4)
const close=(x,y)=>assert(Math.abs(x-y)<1e-6,`${x} != ${y}`)
const tap=(s,x,d,order='')=>{g.sel=g.ships.indexOf(s);s.order=order;g.head=g.plan=null;a.click([s.x+x,s.z-d]);return g.head}
const button=text=>{press=text;const hud={};panel(g,hud,(b,k,v)=>b[k]=v,'',a.turnPath,()=>{},true,0,0);press='';assert(hud.helm.some(b=>b.text===text),text)}
for(const [width,height,touch] of [[390,699,true],[844,390,true],[900,1150,true],[1280,720,false]]){
 Object.assign(canvas,{width,height});pointer.touch=touch
 for(const [s,min,max,deg] of [[mars,1,2,45],[light,1.25,2.5,90]]){
  for(const d of [.8,1,1.25,1.8,max,max+.3]){
   const h=tap(s,0,d);assert(h&&!h.exact&&h.sp.line);close(h.path.len,Math.max(min,Math.min(max,d)))
   if(touch)button(`↶ ${deg}°`);else trimHeading(h,-deg,a.turnPath)
   close(h.path.yaw,deg*Math.PI/180);close(h.path.x,s.x);close(h.path.z,-h.path.len)
  }
  const r=tap(s,0,0,'retros');close(r.path.len,0);trimHeading(r,deg,a.turnPath);close(r.path.yaw,-deg*Math.PI/180)
  const h=tap(s,0,1.2,'ctnh');assert(h.double);h.edit=0;h.adjust(45);h.edit=1;h.adjust(45);close(h.path.yaw,-Math.PI/2);close(h.path.len,2);close(h.path.x,s.x+Math.SQRT1_2);h.distance(-1);close(h.lengths[1],1)
  for(const order of ['lock','aaf','']){s.crit.engine=order?0:1;s.aaf=12;const p=a.pathFor({...s,order},s.x,-.8);assert(!p.span||p.span.hi===0);s.crit.engine=0}
 }
}
pointer.touch=true;Object.assign(canvas,{width:390,height:699})
const still=tap(mars,.03,.02,'retros');close(still.path.len,0);button('45° ↷');close(still.path.yaw,-Math.PI/4)
const d=tap(light,.25,1);close(d.path.len,1.25);close(d.path.yaw,-Math.PI/2)
for(const [s,min] of [[mars,1],[light,1.25]]){
 for(const order of [0,48,24]){
  const h=editor(s,order,[s.x,order===48?0:-min],null,null);h.edit=0;h.adjust(45);if(order===24){h.edit=1;h.adjust(45)}
  const p=sail(s,encode(h),order);close(p.yaw,order===24?-Math.PI/2:-Math.PI/4);close(p.z,order===24?-1-Math.SQRT1_2:order===48?0:-min)
 }
}
console.log('Mars & Dauntless: portrait, landscape, tablet, desktop, minima, maxima, end bearings, 10+2.5, Retros, CTNH, Lock, AAF, engines, duel routes passed')
