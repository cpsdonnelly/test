/* Incident at Kravertus II, Book of Nemesis p.47: the map, the drift, the ways out and the printed score table. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {fled,kravertus,kravertusGrade,kravertusPoint,kravertusScore,kravertusWinner,lost,strayPoint,towards} from '../kravertus.js'

assert.equal(Math.hypot(kravertus.planet.x-kravertus.arbitrum.x,kravertus.planet.z-kravertus.arbitrum.z),6)
assert.equal(9-kravertus.arbitrum.x,12)
assert(kravertusPoint(-1,3)&&!kravertusPoint(-.9,3)&&kravertusPoint(kravertus.aiPoint.x,kravertus.aiPoint.z))
let n=0;const p=strayPoint({x:0,z:0},()=>6,()=>0,()=>n++>1);assert.deepEqual([n,p.cm,p.x],[3,24,2.4])
assert(Math.abs(towards(kravertus.arbitrum,kravertus.planet))<1e-9,'facing straight up the table')

const at=(name,team,o={})=>({name,team,x:0,hp:10,maxHp:10,...o}),hurt=s=>s.hp<=s.maxHp/2
const table=(eh={},arb={},base={},thames={})=>[at('Event Horizon',0,eh),at('Arbitrum',1,arb),at('LCV-67',1,base),
 at('T1',1,{patrolGroup:'Thames',...thames}),at('T2',1,{patrolGroup:'Thames',dead:true}),at('R1',1,{patrolGroup:'Rhein',off:true,arrive:{}})]
const score=(...v)=>kravertusScore(table(...v),0,9,hurt).points
assert.equal(score(),0)
assert.equal(score({off:true,x:9.3}),3);assert.equal(score({off:true,x:2}),-3);assert.equal(score({hp:5}),-1);assert.equal(score({hp:4,off:true,x:9.3}),2)
assert.equal(score({},{hp:5}),1);assert.equal(score({},{hp:5,dead:true}),3);assert.equal(score({},{hp:5},{dead:true},{dead:true}),5)
assert.equal(score({},{off:true,lowOrbit:true}),0);assert.equal(score({},{off:true}),3)
assert(fled(at('a',1,{off:true,lowOrbit:true}),0,9)&&!lost(at('b',1,{off:true,arrive:{}}),0,9))
assert.deepEqual([0,1,2,3,4].map(v=>kravertusWinner(v,0)),[1,1,null,0,0])
assert.deepEqual([-2,1,2,3,6].map(v=>kravertusGrade(v)),['Imperial major victory','Imperial minor victory','Draw','Chaos minor victory','Chaos major victory'])

globalThis.bfgBench={}
const a=await loadGame(['G','newGame','musterUnit','placeUnit','fleetOf','defaultBuild','hideInOrbit','makePiece','addPiece','order43','isAI'])
a.newGame();const g=a.G;Object.assign(g,{scen:'fan90106',atk:0,auto:true,turn:3,phase:'move',ships:[],units:[],terrain:[]})
g.build={lists:[a.defaultBuild(0,'incursion'),a.defaultBuild(1,'gothic')]};g.fleets=g.build.lists.map(a.fleetOf)
a.addPiece(a.makePiece('planet','medium'),-3,-3,true)
const lay=(x,z)=>{const u=a.musterUnit(g.fleets[1],1,{name:'Arbitrum',ships:[['vengeance396','Arbitrum']]}),s=u.ships[0];a.placeUnit(u,{spots:[{s,x,z}],yaw:0,div:0});s.hp=4;return s}
const near=lay(-3,-1.6),far=lay(5,4)
await a.hideInOrbit(0);assert(!near.off);await a.hideInOrbit(1)
assert(near.lowOrbit&&near.off&&!near.dead&&!far.off,'only a ship in the gravity well can hide')
g.quietTurns=1;g.turn=1;assert(!a.order43(far,'lock'));g.turn=2;assert(a.order43(far,'lock'))
console.log('Kravertus II map, drift, low orbit and score table passed')
