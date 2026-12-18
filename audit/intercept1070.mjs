import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame('G newGame fleetOf muster buildPts deploy1070 fleet1070 near1070 cordon1070 flag1070 verdict1070 exit683 escape681 hulls1070 graph1056'.split(' '))
for(const atk of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan80506',auto:true,phase:'move',turn:1,atk,actor:atk});const f=[0,1].map(a.fleet1070);assert.deepEqual(f.map(a.buildPts),[500,500]);a.muster(f.map(a.fleetOf));a.deploy1070();const [s,t]=a.hulls1070();assert(s&&t&&a.near1070());g.passenger1070=s;g.link1070=true
 for(const q of g.ships){assert(!q.off);assert(Math.abs(q.x)+q.base<=9.001);assert(q.team===atk?q.escort&&q.x>8.6:q.x< -6);for(const other of g.ships)if(q!==other)assert(Math.hypot(q.x-other.x,q.z-other.z)>=q.base+other.base)}
 s.hp=2;await a.flag1070(1-atk);assert.equal(g.passenger1070,s);a.cordon1070(s,{pts:[[s.x,s.z],[s.x+2,s.z],[s.x,s.z]]});assert(!g.link1070);g.turn++;await a.flag1070(1-atk);assert.equal(g.passenger1070,s);g.turn++;await a.flag1070(1-atk);assert.equal(g.passenger1070,t);assert.equal(a.escape681(s),1);assert(a.exit683(t,{x:9,z:0}));assert(!a.exit683(t,{x:-9,z:0}));assert.equal(a.verdict1070(),undefined);t.escaped=true;t.off=true;t.hp=2;assert.equal(a.verdict1070(),1-atk);t.escaped=false;t.dead=true;assert.equal(a.verdict1070(),atk);console.log('Secret flag and full turn',atk)
}
