import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame muster armada1053 fleetOf arrange1053 retreat1058 extract1058'.split(' '))
for(const atk of [0,1]){
 function setup(scen,side,veterans1058){a.newGame();const g=Object.assign(a.G,{scen,atk:side,turn:3,veterans1058,auto:true,apl:{x:6.5,z:0,r:1},cmd:[null,null]});a.muster([0,1].map(t=>a.fleetOf(a.armada1053(t))));a.arrange1053();return g}
 const g=setup('fan60502',atk),m=g.ships.filter(q=>q.team===atk),[s,t]=m;for(const q of [s,t,...m.filter(q=>q.transport)])q.disengaged=q.off=true
 s.hp=4;s.crit.fire=3;a.retreat1058(s);g.turn=4;a.retreat1058(t);const data=a.extract1058();assert.equal(data.filter(r=>r.attack).length,1);const next=setup('fan60202',1-atk,data);const ship=next.ships.find(q=>q.name===s.name);assert(ship.unit.reserve&&ship.hp===4&&!ship.crit.fire&&ship.team!==atk);assert(!next.ships.some(q=>q.name===t.name));assert(next.contacts1053.every(m=>m.u.pts<=500));console.log(atk,ship.name,ship.hp,next.contacts1053.length)
}
