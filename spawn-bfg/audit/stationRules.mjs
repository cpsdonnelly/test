// XR p.75: who fields which orbital defences in the four scenarios that hand them out, and what a nova cannon sweeps away.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('G newGame LISTS ringSetup orbitalsOf novaFire launchCraft orbitalMine musterUnit placeUnit CLASSES dock d6 isAI ask orbitalPick'.split(' '))
const {barrier}=await import('../breaker.js'),{port65}=await import('../missions.js')
const human=['wplat','lplat','otorp'],tau=['wayRail','wayIon','wayBay','civYard','city496','security489']
const fresh=(scen,list)=>{a.newGame();const g=a.G;Object.assign(g,{scen,atk:1,auto:true,turn:1,phase:'deploy',terrain:[],ships:[],units:[],fleets:[{list},{list:'gothic'}],cmd:[null,null]});return g}
const kit=(g,list)=>({own:a.orbitalsOf(0),list,titles:a.CLASSES,points:Object.fromEntries(Object.entries({wplat:30,lplat:30,otorp:30,wayRail:35,wayIon:35,wayBay:30})),isAI:()=>true,ask:async()=>true,musterUnit:a.musterUnit,station:a.dock.station,cap:850,spare:0,count:5})
for(const [list,l] of Object.entries(a.LISTS)){
 const fac=l.fac,check=(g,where,station)=>{
  const own=g.ships.filter(s=>s.team===0),orbit=own.filter(s=>s.fixed)
  if(fac==='tau'){assert(!orbit.some(s=>human.includes(s.cls)),where);assert(orbit.every(s=>tau.includes(s.cls)&&s.faction==='tau'),where+' '+list)}
  else if(fac==='tyranids')assert(orbit.every(s=>s.cls==='nest494'),where)
  else if(fac==='necrons')assert(orbit.length<=(station?1:0),where)
  else assert(orbit.length&&orbit.every(s=>human.includes(s.cls)),where+' '+list)
 }
 let g=fresh('breaker',list);await barrier(g,kit(g,list));check(g,'Line Breaker')
 if(fac==='tau')assert(g.ships.every(s=>s.pts===30),'waystations fit the 30-point price')
 g=fresh('spaceport',list);await port65(g,kit(g,list));check(g,'Space Assault',true)
 for(let i=0;i<6;i++){g=fresh('fan50116',list);await a.ringSetup();check(g,'Defensive Ring',true)}
 assert(g.ringHub)
}
{const g=fresh('fleet','gothic');g.auto=false;g.phase='shoot'
 const put=(team,cls,x,z,yaw)=>{const u=a.musterUnit(g.fleets[team],team,{name:cls+team,ships:[[cls,cls+team]]});a.placeUnit(u,{yaw,div:0,spots:[{s:u.ships[0],x,z}]});return u.ships[0]}
 const m=put(0,'dominator',5,0,Math.PI/2),t=put(1,'murder',-4,3,0);g.actor=0
 a.orbitalMine(1,-1,0,'orbmine');a.orbitalMine(1,-1,.8,'orbmine')
 const c=put(1,'devastation',-6,-3,0);const w=a.launchCraft(c,['F','F'],{x:0,z:0});w.x=-1.1;w.z=.05
 const real=Math.random;Math.random=()=>.99;const p=a.novaFire(m,[-1,0]);for(let i=0;i<4000&&g.busy;i++){if(g.prompt?.res)g.prompt.res(true);await new Promise(r=>setImmediate(r))}await p;Math.random=real
 assert.equal(g.waves.length,0,'the wave is gone');assert.equal(g.mines.length,1,'only the mine under the template goes');assert(t.hp===t.maxHp)}
for(const [list,l] of Object.entries(a.LISTS)){ // XR p.75: no human convoy ships for Eldar, Dark Eldar or Necrons; the Tau have the Courier
 fresh('fan30011',list);const s=a.musterUnit({list},0,{name:'Cargo',ships:[['transport','Cargo 1']]}).ships[0]
 const own={eldar:'Eldar Transport',darkeldar:'Dark Eldar Transport',necrons:'Dirge · Convoy',tau:'Courier Transport'}[l.fac]
 assert.equal(own?s.title:s.faction,own??'support',list);assert.equal(s.transport,1,list)
 assert.equal(a.musterUnit({list},0,{name:'Decoy',conventional:true,ships:[['transport','Decoy']]}).ships[0].faction,'support',list)
}
console.log('station rules pass');process.exit(0)
