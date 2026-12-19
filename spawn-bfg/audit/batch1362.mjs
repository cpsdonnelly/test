import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['G','newGame','musterUnit','assaultMix1362','raidBay1361','PRESETS','bayN','launchOrder']);globalThis.bfgBench={left:true}
for(const cls of ['fiend5','bleak5']){
 a.newGame();const g=a.G,F={team:0,list:'kabal5',units:[]};Object.assign(g,{scen:'fan50202',atk:0,phase:'shoot',auto:true,fleets:[F],terrain:[{kind:'planet',x:0,z:0,r:1}]});const u=a.musterUnit(F,0,{name:'Trial',ships:[[cls,'Trial']]});const s=u.ships[0];Object.assign(s,{off:false,x:3,z:2});g.craftPick=a.assaultMix1362(s);assert(g.craftPick>=0);let goal=a.raidBay1361(s);assert.deepEqual(goal,{x:0,z:0});await a.launchOrder(s,a.PRESETS(a.bayN(s),s)[g.craftPick],goal);assert(g.waves[0].sq.every(k=>k==='A'));assert.equal(a.assaultMix1362(s),-1);console.log(cls,g.waves[0].sq)}
