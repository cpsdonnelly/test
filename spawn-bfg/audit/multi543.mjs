import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['G','newGame','worlds507']);globalThis.bfgBench={};let n=0,checks=0
for(const size of ['small','medium','large'])for(const d of [0,1])for(const service of [null,'gothic'])for(const roll of [1,3,6])for(const total of [600,900,1000]){
 const terrain=[-4,4].map(x=>({kind:'planet',size,x,z:2.5,r:size==='small'?.6:size==='medium'?.8:1,well:1.5}));a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',atk:1-d,ships:[],units:[],fleets:[{list:'gothic'},{list:'incursion'}],terrain,service,auto:true});await a.worlds507(terrain,d,total,()=>true,()=>roll);let bank=Math.min(333,1000-total);assert.equal(g.worlds507.length,2);for(const w of g.worlds507){bank-=Math.max(0,w.spent-w.bonus);assert(bank>=0);assert.equal(w.bank,bank);checks++}
 for(const [i,s] of g.ships.entries()){n++;assert.equal(s.team,d);assert(Math.abs(s.x)+s.base<=6.001&&Math.abs(s.z)+s.base<=4.001);assert(terrain.some(p=>Math.hypot(s.x-p.x,s.z-p.z)<=p.r+p.well-s.base+.001));assert(!g.ships.slice(0,i).some(q=>Math.hypot(s.x-q.x,s.z-q.z)<q.base+s.base))}
}console.log(checks,'planet balances',n,'placements')
