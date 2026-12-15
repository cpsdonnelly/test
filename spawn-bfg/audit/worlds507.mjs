import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','worlds507','draw507']);a.newGame();const g=a.G
for(let r=2;r<=12;r++)for(let n=1;n<=6;n++){const dice=[Math.floor(r/2),Math.ceil(r/2),n],q=a.draw507('large',true,()=>dice.shift());assert.equal(q.qty,Math.max(0,[n+1,n,n-1,n-1,Math.ceil(n/2)-1,Math.ceil(n/2)-1,n-2,n-2,n-2,n-2,n][r-2]))}
for(const d of [0,1]){const terrain=[-3,3].map(x=>({kind:'planet',size:'large',x,z:0,r:1,well:1.5}));Object.assign(g,{scen:'fleet',atk:1,ships:[],units:[],fleets:[{list:'gothic'},{list:'incursion'}],terrain,auto:false});let seen=false;const q=await a.worlds507(terrain,d,800,p=>{if(seen)return 'alt';return seen=p.body.startsWith('Space Station')},()=>2);if(d)assert.equal(g.worlds507.length,2);if(!d){assert.deepEqual(g.worlds507.map(w=>w.bank),[70,70]);assert.equal(g.ships[0].team,d)}assert(q.bank>=0);console.log(g.worlds507)}
