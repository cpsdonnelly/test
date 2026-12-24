// Raid, Second Scenario, Warp Rift 28 p.24: the station's arms, the jump, and the end of the battle.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {burnCount,burnsFree,postFallen,wings} from '../wayStation.js'
assert.deepEqual(wings(6),['F','F','F','B','B','B']);assert.deepEqual(wings(3),['F','F','B'])
const a={jumpGroup:'A'},b={jumpGroup:'A'},c={jumpGroup:'B'}
assert(!burnsFree([a,b,c],a,1),'the first burn is tested')
b.groupBurn=1;assert(burnsFree([a,b,c],a,1),'the group follows');assert(!burnsFree([a,b,c],c,1),'another group tests for itself');assert(!burnsFree([a,b,c],a,2))
a.burns=1;assert(burnsFree([a],a,2),'the second burn is free')
assert.equal(burnCount({order:'aaf',burns:1},1),2);assert.equal(burnCount({order:'lock',burns:1},1),0,'the burns must be consecutive');assert.equal(burnCount({order:'aaf',burns:1},-1),0,'toward the near edge only')
assert(postFallen([{wayPost:true,dead:true}],true));assert(postFallen([{wayPost:true}],false));assert(!postFallen([{wayPost:true}],true))
globalThis.bfgBench={}
const m=await loadGame('G newGame musterUnit placeUnit jumpAway command vp raiseWayStation canOrder order43 alive addPiece makePiece bayN PRESETS'.split(' '))
m.newGame();const g=m.G;Object.assign(g,{scen:'fan50111',atk:0,auto:false,turn:2,phase:'move',terrain:[],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null],build:null,dep:null})
g.fleets=[{list:'greentide',total294:1000},{list:'gothic',total294:1000}]
m.addPiece(m.makePiece('planet','medium'),3,0,true)
const put=(cls,n,x,z)=>{const u=m.musterUnit(g.fleets[1],1,{name:cls+x,ships:Array(n).fill([cls,cls+x])});m.placeUnit(u,{yaw:-Math.PI/2,div:0,spots:u.ships.map((s,j)=>({s,x,z:z+j*.4}))});return u}
const us=[put('dominator',1,7,-2),put('sword',3,7,-1),put('dominator',1,7,1),put('sword',3,7,2),put('transport',6,8,-1)]
m.raiseWayStation()
const post=g.ships.find(s=>s.wayPost),world=g.terrain.find(t=>t.kind==='planet')??{x:3,r:post.x-5}
assert(Math.abs(post.x-world.x-world.r-2)<1e-9,'20cm from the planet’s edge')
assert.equal(post.weapons.filter(w=>w.lance).length,0);assert.equal(post.weapons.find(w=>w.fp).fp,8);assert.equal(m.bayN(post),6);assert.deepEqual(m.PRESETS(6,post).map(p=>p.join('')),['FFFBBB'])
assert.deepEqual(us.map(u=>u.ships[0].jumpGroup),['A','A','B','B','Cargo'])
const lead=us[0].ships[0];lead.order='aaf';const before=m.vp(0)
await m.jumpAway(1);assert.equal(lead.burns,1);assert(m.alive(lead)&&!lead.off)
g.failed=[false,true];lead.order=null;assert(m.canOrder(lead)&&m.order43(lead,'aaf')&&!m.order43(lead,'lock'),'an earlier failed check does not stop the free burn')
assert(!m.canOrder(us[2].ships[0]));g.failed=[false,false]
assert.equal(await m.command(lead,'ALL AHEAD FULL'),true);lead.order='aaf';await m.jumpAway(1)
assert(lead.off&&lead.escaped&&!lead.dead&&!lead.disengaged);assert.equal(m.vp(0),before,'a ship that jumped unhurt pays nothing')
console.log('way station holds')
