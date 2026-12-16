import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['G','newGame','worlds507']);globalThis.bfgBench={};let n=0,fail=0;
for(const d of [0,1])for(const x of [0,3,4.4,-4.4])for(const z of [-2.6,0,2.6]){a.newGame();const g=a.G,p={kind:'planet',size:'large',x,z,r:1,well:1.5};Object.assign(g,{scen:'fleet',atk:1-d,ships:[],units:[],fleets:[{list:'gothic'},{list:'incursion'}],terrain:[p],auto:true});await a.worlds507([p],d,667,()=>true,()=>6);for(const [i,s] of g.ships.entries()){n++;if(Math.hypot(s.x-x,s.z-z)>2.501-s.base||Math.hypot(s.x-x,s.z-z)<1+s.base||g.ships.slice(0,i).some(q=>Math.hypot(s.x-q.x,s.z-q.z)<q.base+s.base))fail++}}console.log(n,fail);assert.equal(fail,0)
