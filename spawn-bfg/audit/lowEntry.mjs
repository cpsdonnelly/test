// Low orbit entry, Remastered p.116: on the edge furthest from the planet, the player's spot and heading.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit placeUnit land23 lowEntry deployAt LO alive'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'assault',atk:0,auto:false,turn:2,phase:'move',terrain:[{kind:'planet',x:6,z:0,r:1.5,well:1,size:'medium'}],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null],build:null,dep:null})
g.fleets=[{list:'gothic',total294:1000},{list:'incursion',total294:1000}]
const put=(cls,x,z,low)=>{const s=a.musterUnit(g.fleets[0],0,{name:cls+x,ships:[[cls,cls+x]]}).ships[0];a.placeUnit(s.unit,{yaw:0,div:0,spots:[{s,x,z}]});s.low=low;return s}
const s=put('lunar',4,0,true),parked=put('lunar',a.LO.x0+.2,2,true),above=put('lunar',4,1,false)
const done=a.land23(s.unit,a.lowEntry(),'test'),D=g.dep
const near=D.landing([a.LO.x0+.3,-3]);assert(near.ok);assert(Math.abs(near.spots[0].x-(a.LO.x0+s.base))<1e-9);assert.equal(near.spots[0].z,-3)
assert(!D.landing([a.LO.x0+.3,2]).ok,'another low ship is there');assert(D.landing([a.LO.x0+.3,1]).ok,'ships above do not block');assert.equal(D.angleStep,15)
a.deployAt(D,{...near,yaw:1.25});assert.equal(await done,true)
assert.equal(s.z,-3);assert.equal(s.yaw,1.25);assert(s.low);assert.equal(g.phase,'move');assert.equal(g.dep,null)
console.log('low orbit entry holds')
