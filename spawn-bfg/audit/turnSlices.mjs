import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('G newGame musterUnit aiTurn waits frame FORK fx rng32 clock'.split(' '))
globalThis.bfgBench={};Math.random=a.rng32(1);a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',mode:0,hard193:true,turn:1,first:1,atk:1,phase:'enemy',auto:false,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null],fleets:[]})
for(let i of [0,1]){const F={team:i,list:'gothic',units:[]};g.fleets.push(F);for(let j=0;j<1;j++){const unit={name:'Trial'+j,ships:[['lunar','Trial'+j]]};F.units.push(unit);const u=a.musterUnit(F,i,unit);u.placed=true;Object.assign(u.ships[0],{x:i?1:-1,z:i?-2:2,off:false})}}
delete globalThis.bfgBench;globalThis.bfgSearch={C:4,K:2}
let stop=false, times=[],start=performance.now();const run=a.aiTurn(1,undefined,{order:[1]}).finally(()=>{stop=true})
for(let i=0;i<2000000&&!stop;i++){
 await Promise.resolve(); if(globalThis.bfgSearchStats?.picks)break;if(!a.waits.length)continue
 assert(!a.FORK);assert.equal(a.G,g);times.push(performance.now()-start);start=performance.now();for(const w of a.waits.splice(0))w.res()
}
if(stop)await run;assert(globalThis.bfgSearchStats?.picks);console.log(times.length,times.sort((x,y)=>y-x).slice(0,5),globalThis.bfgSearchStats);console.log(JSON.stringify(g.ships.map(s=>[s.x,s.z,s.yaw,s.hp,s.order])))
