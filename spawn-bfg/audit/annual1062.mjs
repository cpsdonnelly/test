import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame('G newGame muster fleetOf buildPts choose1062 annualWorld1062 annualHelp1062 force1062 identify1062 intel1062 vp LO'.split(' '))
for(const atk of [0,1])for(const i of [1,2,3,4,5]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan60216',turn:1,atk,actor:atk,auto:true,phase:'setup'});delete globalThis.bfgBench;let n=0;const selected=await a.choose1062(()=>++n===i,()=>6);globalThis.bfgBench={};assert(selected);assert.equal(g.idea1062,i)
 const fs=[0,1].map(a.force1062);a.muster(fs.map(a.fleetOf));const mine=g.ships.filter(q=>q.team===atk),theirs=g.ships.filter(q=>q.team!==atk)
 if(i===1){a.annualHelp1062();assert.equal(g.contacts71[atk][0].group[0].ships[0].cls,'smbarge');assert(g.contacts71[atk][0].group[0].reserve)}
 if(i===3||i===4){a.annualWorld1062();assert.equal(mine.every(q=>!!q.low),i===4);for(const s of g.ships){assert(!s.off);if(s.low)assert(s.x>=a.LO.x1-3);for(const q of g.ships)if(q!==s)assert(Math.hypot(q.x-s.x,q.z-s.z)>=q.base+s.base)}}
 if(i===5){const s=mine[0],t=theirs.at(-1);Object.assign(t,{x:0,z:0,off:false});Object.assign(s,{x:6,z:0,off:false});a.identify1062(s,[[6,0],[4.51,0]]);assert.equal(a.intel1062(),0);a.identify1062(s,[[6,0],[-6,0]]);a.identify1062(s,[[0,0]]);assert.equal(a.vp(atk),t.unit.pts);s.off=s.disengaged=true;assert.equal(a.vp(1-atk),0)}
 console.log(atk,i,fs.map(b=>a.buildPts(b)))
}
