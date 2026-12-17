import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame('G newGame fleet1048 deploy1048 throw1048 musterUnit rocksMove1048 chip1048 collide1048 ordAt shipPts grade1048'.split(' '))
for(const atk of [0,1])for(const sign of [1,-1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan90145',atk,turn:1,phase:'enemy',auto:true,actor:1-atk,fleets:[]})
 for(const team of [atk,1-atk]){const f=a.fleet1048(team);for(const u of f.units)a.musterUnit(f,team,{...u,name:u.ships[0],ships:u.ships.map(c=>[c,c])})}
 a.deploy1048(sign);const bugs=g.ships.filter(q=>q.team!==atk),sol=g.ships.filter(q=>q.team===atk);assert.equal(bugs.reduce((n,s)=>n+a.shipPts(s),0),1500);assert.equal(sol.length,10);assert.equal(sol.filter(s=>s.fixed).length,8)
 for(const q of g.ships){assert(q.team===atk?q.x*sign>=7.5:q.x*sign<=-6);for(const r of g.ships)if(r!==q)assert(Math.hypot(q.x-r.x,q.z-r.z)>=q.base+r.base)}
 const s=bugs[0],o=a.throw1048(s);assert(o&&s.weapons[0].fired&&!s.weapons[1].fired);assert(!a.throw1048(s));const x=o.x;await a.rocksMove1048(atk);assert.equal(x,o.x);await a.rocksMove1048(1-atk);assert(Math.abs(o.x-x-2.5*sign)<1e-5);assert.equal(a.ordAt([o.x,o.z],atk),o);a.chip1048(o,1);assert.equal(o.hp,1);a.chip1048(o,1);assert(!g.rocks1048.length&&g.blasts.length===1)
 g.turn++;const m=a.throw1048(bugs[1]);assert(m);m.x=8.9*sign;m.z=0;await a.rocksMove1048(1-atk);assert.equal(g.past1048,1)
 const q=a.throw1048(bugs[2]);assert.equal(await a.collide1048(q,sol[0],()=>1),0);assert.equal(await a.collide1048(q,sol[0],()=>6),undefined)
 assert.deepEqual([3,4,6,7,10,11].map(a.grade1048),['Solblade victory','Draw','Draw','Minor Tyranid victory','Minor Tyranid victory','Major Tyranid victory'])
}
console.log('4 asteroid setups, crossings, two-hit clearance and score bands')
