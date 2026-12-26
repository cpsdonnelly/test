// Forcing the Mobeel Narrows, Warp Rift 5 pp.26-29: solid fields, D20 arrivals, the three-ship line and both objectives.
import assert from 'node:assert/strict'
import {arrival,forts,lineHeld,lordLd,mineSpots,mobeel,mobeelZone,portWinner,rockWalls} from '../mobeel.js'
import {sheets678} from '../fan678.js'
import {loadGame} from './loadgame.mjs'
assert.equal(sheets678.find(r=>r.code==='90177').goal.stop,'port')
const [w,e]=forts,base=.25
assert(Math.hypot(w.x-e.x,w.z-e.z)-2*base>=6,'at least 60cm between the forts')
for(const p of mineSpots)assert(p.z<=mobeelZone(true,9,6)[0].z0-2,'mines at least 20cm from the Imperial line')
assert.equal(lordLd(6),8);assert.equal(lordLd(9),10)
const wait=[7,14].map(due20=>({due20}));assert.equal(arrival(7,2,wait),null);assert.equal(arrival(7,3,wait),wait[0]);assert.equal(arrival(20,9,wait),null)
const cap=(x,z)=>({x,z,team:0,base:.2}),row=[cap(0,3),cap(0,0),cap(0,-3)],foe=(x,z)=>({x,z,team:1,base:.2})
assert(lineHeld(row,[],6));assert(!lineHeld(row.slice(1),[],6),'three ships');assert(!lineHeld(row,[foe(1.1,1)],6));assert(lineHeld(row,[foe(1.3,1)],6));assert(!lineHeld([cap(-6,3),cap(-6,0),cap(-6,-3)],[],6),'through the gap')
const live=s=>!s.dead&&!s.off,fort=dead=>({team:1,fixed:true,narrows:true,dead}),cr=(dead,x=0,z=0)=>({team:0,cls:'gothic',dead,x,z,base:.2}),big=dead=>({team:1,cls:'desolator',dead,x:8,z:-5,base:.3})
const at=(...s)=>portWinner(s,0,live,6),four=[cr(false,0,3),cr(false,0,0),cr(false,0,-3),cr(false,5,5)]
assert.equal(at(...four,fort(false),fort(false),big(false)),undefined);assert.equal(at(...four,fort(true),fort(true),big(false)),0)
assert.equal(at(...four,fort(true),fort(false),big(true)),0);assert.equal(at(...four,fort(true),fort(false),big(false)),undefined,'a Chaos capital ship must be destroyed too')
assert.equal(at(cr(true),cr(true),cr(true),cr(true),{team:0,cls:'dauntless',x:0,z:0},fort(false),fort(true),big(false)),1)
assert.equal(at(cr(true),cr(true),cr(true),{...cr(false),off:true},fort(false),fort(false),big(false)),1,'no Imperial capital ship left')
/* The live game: nothing passes the fields, and a ship pinned against one stops, turns and gets away. */
globalThis.bfgBench={}
const g=await loadGame('G newGame musterUnit placeUnit addPiece makePiece pathFor boxedIn touchT moveRules terr fwd ATK DEF'.split(' '))
g.newGame();const G=g.G;G.fleets=[{list:'gothic'},{list:'incursion'}];G.cmd=[null,null];G.turn=1;G.auto=true;G.actor=0;G.terrain=[];G.waves=[];G.blasts=[]
for(const r of rockWalls(base))g.addPiece({...g.makePiece('rocks'),...r,solid:true},r.x,r.z,true)
const put=(x,z,yaw)=>{const u=g.musterUnit(G.fleets[0],0,{name:'t',ships:[['gothic','t']]});g.placeUnit(u,{spots:[{s:u.ships[0],x,z}],yaw,div:0});return u.ships[0]}
const s=put(-6,.4,.6),clear=p=>!g.terr().some(T=>g.touchT(T,{x:p.x,z:p.z,base:s.base}))
for(let a=0;a<24;a++)for(const d of [1,2,2.5]){const t=a*Math.PI/12,p=g.pathFor(s,s.x+Math.cos(t)*d,s.z+Math.sin(t)*d);assert(p.valid&&clear(p),'every offered course keeps clear')}
const pin=put(-6,-.5,0);assert(g.boxedIn(pin),'facing the rocks at close range');const p=g.pathFor(pin,pin.x,pin.z-2)
assert(p.valid&&clear(p)&&p.len<g.moveRules(pin).min);assert(Math.abs(p.yaw-pin.yaw)>.5,'it turns at the edge')
Object.assign(pin,{x:p.x,z:p.z,yaw:p.yaw});let moves=0;while(g.boxedIn(pin)&&moves<4){const q=g.pathFor(pin,pin.x,pin.z);Object.assign(pin,{x:q.x,z:q.z,yaw:q.yaw});moves++}
assert(moves<4,'it gets away')
/* From the table edge to each fort there is no way round behind. */
for(const [x0,f] of [[-9,w],[9,e]])for(let i=0;i<=40;i++){const x=x0+(f.x-x0)*i/40;const T=g.terr();assert(Array.from({length:240},(_,k)=>-6+k*.05).some(z=>T.some(t=>g.touchT(t,{x,z,base:.02})))||Math.hypot(x-f.x)<.6,'gap at '+x)}
console.log('mobeel ok')
process.exit(0)
