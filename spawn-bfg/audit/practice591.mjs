import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {lessons586} from '../academy586.js'
let seed834=834;Math.random=()=>((seed834=Math.imul(seed834,1664525)+1013904223>>>0)/4294967296)
globalThis.bfgBench={};const a=await loadGame('G start586 act586 maxTurns shipPts startTurn aiTurn'.split(' '))
for(let n=9;n<lessons586.length;n++){
 a.start586(n,'');const g=a.G;
 if(n>=12){console.log(n,'opening leaders',g.cmd.map(c=>[c.title,c.ship.cls,c.ld,c.rerolls]));assert(g.cmd.every(c=>c&&c.ld===8&&c.rerolls===1))}
 for(const [i,s] of g.ships.entries()){
 assert(Math.abs(s.z)+s.base<=4&&Math.abs(s.x)+s.base<=6)
 for(const t of g.ships.slice(i+1))assert(Math.hypot(s.x-t.x,s.z-t.z)>=s.base+t.base-1e-5,s.name+' overlaps '+t.name)}
 g.auto=true;for(let j=0;j<1500&&g.phase!=='over';j++)await new Promise(r=>setImmediate(r));
 console.log(n,g.phase,g.turn,g.result,g.resultSub,g.ships.map(s=>s.cls),g.academy586.page);assert.equal(g.ships.length,[2,4,6,20,22][n-9]);assert.equal(a.maxTurns(),n===11?4:10);assert.equal(g.academy586.page,'done');assert(g.practice385)
}
