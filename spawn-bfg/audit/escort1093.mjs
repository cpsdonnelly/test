import {loadGame} from './loadgame.mjs'
import {fan678,field678,outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G musterUnit fleet1044 deploy1044 fleet1048 deploy1048 fleet971 deploy971 makePiece alive shipPts graph1056 pack385 unpack385 rollSol1093 driftSol1093 endSol1093'.split(' '))
let n=0
for(const c of ['60002','60003','90026','30201','60203','90145'])for(const atk of [0,1])for(const fit of [1,2]){
a.newGame();const g=a.G,key='fan'+c,r=fan678[key].fan
Object.assign(g,{scen:key,solFit1093:fit,turn:1,ships:[],units:[],cmd:[null,null],fleets:[],atk,auto:true,terrain:[],waves:[],blasts:[],salvos:[],mines:[],actor:atk,flakPhase:3})
const id=c==='90026'?971:c==='90145'?1048:1044
for(const team of [atk,1-atk]){const f=a['fleet'+id](team);for(const u of f.units)a.musterUnit(f,team,{...u,name:u.ships[0],ships:u.ships.map(c=>[c,c])})}
field678(r,a.makePiece,(p,x,z)=>g.terrain.push({...p,x,z}));a['deploy'+id](atk?-1:1,()=>3)
const ships=g.ships.filter(q=>q.team===atk),s=ships.find(q=>q.cls==='sword');assert(s?.escort&&a.alive(s));assert(ships.reduce((v,q)=>v+a.shipPts(q),0)<=r.a,c)
for(const q of ships){assert(Math.abs(q.x)+q.base<=9&&Math.abs(q.z)+q.base<=6,c);for(const t of ships)if(t!==q)assert(Math.hypot(q.x-t.x,q.z-t.z)>=q.base+t.base,c)}
for(const v of [6,5,4,3,2,1]){s.hp=0;await a.rollSol1093(s,0,()=>v);assert.equal(a.alive(s),v>=4);assert.equal(s.repair691,v===4||v===5);s.out1093=false}
s.x=s.z=0;s.out1093=true;g.turn++;const copy=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]);assert(!a.graph1056(copy),a.graph1056(copy));copy.ships.find(q=>q.out1093).hp=1;assert(a.graph1056(copy));await a.driftSol1093(atk,()=>5,()=>0);assert.equal(Math.hypot(s.x,s.z),.5);await a.endSol1093(atk,()=>2);assert(!s.dead);g.turn++;await a.endSol1093(atk,()=>1);assert(s.dead);if(id===971)assert.equal(outcome680(r,g.ships,atk,2,0,a.alive),null);n++}
console.log(n,'escort forces')
// Force the second roll through the real movement path, not the table alone.
for(const atk of [0,1])for(const face of [1,2,3,4,5,6]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan90026',turn:1,solFit1093:1,atk,actor:atk,auto:true,phase:'move',ships:[],units:[],fleets:[],terrain:[],cmd:[null,null],waves:[],salvos:[],blasts:[],mines:[]});for(const team of [atk,1-atk]){const f=a.fleet971(team);for(const u of f.units)a.musterUnit(f,team,{...u,name:u.ships[0],ships:u.ships.map(c=>[c,c])})}a.deploy971();const s=g.ships.find(q=>q.sol971);s.x=s.z=0;s.yaw=0;s.hp=0;await a.rollSol1093(s,0,()=>4);g.turn++;await a.driftSol1093(atk,()=>face);assert(Math.abs(s.z+1.25)<.001,`half speed ${s.z}`);assert.equal(!!s.out1093,face<3);assert.equal(!!s.repair691,face===3||face===4);assert.equal(a.alive(s),face>=3);await a.driftSol1093(atk,()=>face,()=>Math.PI);assert(Math.abs(s.z+1.25)<.001)
}
console.log('Twelve forced recovery moves')
