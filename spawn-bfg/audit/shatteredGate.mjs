// The Shattered Gate, Warp Rift 47 p.28: holding the gate, the printed awards, the zones and the held unit's way in.
import assert from 'node:assert/strict'
import {gateReport,gateScore,gateZone,holdsGate,mayWait,rimSpots,webGate} from '../shatteredGate.js'
import {sheets678} from '../fan678.js'
import {loadGame} from './loadgame.mjs'
assert.equal(sheets678.find(r=>r.code==='90165').goal?.stop,'webGate')
assert.deepEqual([webGate.hits,webGate.armour,webGate.turrets,webGate.arrive,webGate.broken,webGate.kept],[10,6,3,3,200,300])
const alive=s=>!s.dead,gate={webGate:true,team:1,x:0,z:0},ship=(team,x,o)=>({team,x,z:0,base:.16,...o})
assert(holdsGate([gate,ship(0,1)],0,alive));assert(!holdsGate([gate,ship(0,1.01)],0,alive))
assert(!holdsGate([gate,ship(0,.9,{escort:true})],0,alive))
assert(!holdsGate([gate,ship(0,.9),ship(1,1.8,{escort:true})],0,alive));assert(holdsGate([gate,ship(0,.9),ship(1,2)],0,alive))
const score=(state,ships)=>[0,1].map(t=>gateScore(state,ships,t,alive)),none={keeper:null,by:null},eldar={keeper:1,by:null}
assert.deepEqual(score(none,[gate]),[0,0]);assert.deepEqual(score(none,[gate,ship(0,1)]),[300,0])
assert.deepEqual(score(eldar,[gate]),[0,300]);assert.deepEqual(score(eldar,[gate,ship(0,1)]),[300,0])
const gone={...gate,dead:true}
assert.deepEqual(score({keeper:1,by:0},[gone]),[200,0]);assert.deepEqual(score({keeper:1,by:1},[gone]),[0,0]);assert.deepEqual(score({keeper:null,by:1},[gone]),[0,200])
assert.match(gateReport(eldar,[gate],alive,t=>'S'+t),/S1 holds the gate/)
const z=gateZone({keeper:1,top:1},1,0,9,6)[0],a=gateZone({keeper:1,top:1},0,0,9,6)[0]
assert.equal(z.ring.planet+z.ring.band,3);assert.deepEqual([a.z0,a.z1],[3,6])
const u=(cls,n,escort)=>({escort,ships:Array(n).fill({cls})}),kind=c=>c
assert.equal(mayWait([u('bb',1),u('cr',2),u('cr',1),u('esc',4,true)],kind).length,2);assert.equal(mayWait([u('cr',1)],kind).length,0)
const six=Array.from({length:6},()=>({base:.16})),spots=rimSpots(six,0,()=>true)
assert(spots.every(p=>Math.abs(Math.hypot(p.x,p.z)-webGate.base-.16)<.01));assert.equal(rimSpots(six,0,()=>false),null)
/* The live explosion: ships inside 15cm are hit, a rift opens, Leadership drops, and a gate that burns down pays whoever set it alight. */
globalThis.bfgBench={}
const g=await loadGame('G newGame gateFalls gateTurn gateScar musterUnit ringUnit placeUnit canBoard terr'.split(' '),{simulation:true})
g.newGame();g.G.fleets=[{list:'gothic'},{list:'incursion'}];g.G.scen='fan90165';g.G.turn=2;g.G.auto=true;g.G.actor=1;g.G.terrain=[]
const put=(team,cls,x)=>{const q=g.musterUnit(g.G.fleets[team],team,{name:cls,ships:[[cls,cls]]});g.placeUnit(q,{spots:[{s:q.ships[0],x,z:0}],yaw:0,div:0});return q.ships[0]}
const near=put(0,'lunar',1),far=put(1,'murder',4),post=g.ringUnit('wplat','Webway Gate').ships[0]
Object.assign(post,{webGate:true,x:0,z:0,base:webGate.base,hp:10,maxHp:10});for(const q of [near,far,post])if(!g.G.ships.includes(q))g.G.ships.push(q)
g.G.webGate={keeper:null,by:null,scar:false,top:0}
await g.gateTurn(1);assert.deepEqual([post.team,post.unit.team],[0,0]);assert(!g.gateScar(near))
post.brokenBy=1;await g.gateFalls(post)
assert.equal(g.G.webGate.by,1);assert(post.dead);assert(g.gateScar(near)&&!g.gateScar(far))
assert(near.hp<near.maxHp||near.unit&&g.G.blasts.length,'the near ship took the blast');assert.equal(far.hp,far.maxHp)
assert(g.terr().some(t=>t.kind==='rift'))
console.log('shattered gate holds')
process.exit(0)
