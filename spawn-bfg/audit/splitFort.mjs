// Star Fort Assault, Tactica Voidis p.83: shared quadrants, facing, Basilica, orders and score.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {shareQuadrants,holdsBasilica,quadrantScore,cornerPair} from '../splitFort.js'
globalThis.bfgBench={}
const seq=v=>()=>v.shift()
assert.deepEqual(shareQuadrants(seq([5,3,3,1,6,2,5,1])),{dice:[6,2,5,1],first:[0,2],second:[1,3]})
const f={q:[12,6,0,12].map(hp=>({hp}))}
assert.equal(quadrantScore(f,[1,2]),300);assert.equal(quadrantScore(f,[0,3]),0);assert(holdsBasilica(f,[0,3]));assert(!holdsBasilica(f,[1,2]))
assert.deepEqual(cornerPair(true,false,9,6),{x0:-9,x1:-3,z0:-6,z1:-3,yaw:-Math.PI/2,div:0})
const a=await loadGame('G newGame musterUnit placeUnit laySplitFort shareFort reach touches meetsShip priorityOK splitOrders damage304 sync304 wreck306 vp over alive zonesOf shipAt cloneG'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'fan50002',atk:1,auto:true,turn:1,phase:'deploy',terrain:[],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null],build:null,dep:{corner:{by:0,top:true,right:false}}})
g.fleets=[{list:'gothic',total294:1000},{list:'incursion',total294:1000}]
assert.equal(a.zonesOf(0)[0].z0,-6);assert.equal(a.zonesOf(1)[0].z1,6)
a.laySplitFort();a.shareFort()
const [mine,theirs]=g.ships;assert.equal(mine.f304,theirs.f304);assert.equal(new Set([...mine.heldFaces,...theirs.heldFaces]).size,4);assert.equal(mine.hp,24)
mine.heldFaces=[0,1];theirs.heldFaces=[2,3];a.sync304(mine);a.sync304(theirs);g.dep=null;g.phase='enemy'
const put=(team,cls,x,z,yaw)=>{const s=a.musterUnit(g.fleets[team],team,{name:cls+x+z,ships:[[cls,cls+x+z]]}).ships[0];a.placeUnit(s.unit,{yaw,div:0,spots:[{s,x,z}]});return s}
// quadrants: 0 up the table, 1 right, 2 down, 3 left
const south=put(0,'lunar',0,3,-Math.PI/2),north=put(0,'lunar',0,-3,-Math.PI/2),foe=put(1,'murder',1,-4,0)
const gun=(s,t)=>s.weapons.some(w=>a.reach(s,w,t))
assert(gun(south,theirs));assert(!gun(north,theirs),'its own quadrant faces it')
assert(!gun(mine,theirs)&&!gun(theirs,mine),'never at itself');assert(gun(mine,foe));assert(gun(theirs,north)===false);assert(gun(theirs,south))
assert(!a.meetsShip({team:0,x:0,z:-.5,sq:[1]},theirs));assert(a.meetsShip({team:0,x:0,z:.2,sq:[1]},theirs))
assert(mine.weapons.every(w=>w.bays===undefined&&(!w.lance||w.range<=45)))
// level hits: nobody holds the Basilica; it follows the side with more
const bas=s=>s.weapons.filter(w=>w.i304==null).every(w=>!w.out304)
assert(!bas(mine)&&!bas(theirs));a.damage304(theirs,7,south);a.sync304(mine);assert.equal(theirs.hp,17);assert(bas(mine)&&!bas(theirs));assert.equal(a.vp(0),100)
// without it, a quadrant fires only at what is nearest
const far=put(0,'lunar',0,4.5,-Math.PI/2),shots=theirs.weapons.filter(w=>w.i304===2&&w.fp).map(w=>({m:theirs,w}))
assert.equal((await a.priorityOK(theirs,far,shots.slice())).length,0);assert.equal((await a.priorityOK(theirs,south,shots.slice())).length,shots.length)
await a.splitOrders(theirs);assert.equal(theirs.order,null)
// copies for the search keep one set of quadrants
const c=a.cloneG(g);assert.equal(c.ships[0].f304,c.ships[1].f304);assert.notEqual(c.ships[0].f304,mine.f304)
// both quadrants gone silences that half and leaves the other fighting; the fleets decide the end
a.damage304(theirs,12,south);a.damage304(theirs,12,put(0,'lunar',-4,0,0));assert.equal(theirs.hp,0);await a.wreck306(theirs)
assert(!a.alive(theirs)&&a.alive(mine));assert.equal(a.vp(0),400);assert(!a.over());foe.dead=true;assert(a.over())
console.log('the split fort holds')
