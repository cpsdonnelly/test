import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','raidAim1361','raidMark1361']);globalThis.bfgBench={left:true}
a.newGame();const g=a.G;Object.assign(g,{scen:'fan50202',atk:0,auto:false,terrain:[{kind:'planet',x:0,z:0,r:1}],phase:'shoot'});
const s={team:0,faction:'darkeldar'},w={team:0,from:s,sq:['A'],x:4,z:3};g.waves=[w];g.wsel=w;
for(const key of ['low','team','sq','from']){const t={...w,[key]:({low:true,team:1,sq:['B'],from:{faction:'imperial'}})[key]};assert(!a.raidAim1361(t))}
const dest=a.raidAim1361(w);assert.deepEqual(dest,{x:0,z:0});assert.equal(a.raidMark1361(w,dest),true);assert(!a.raidMark1361(w,{ship:{x:0,z:0}}));assert(!a.raidMark1361(w,{x:0,z:2}));g.scen='fleet';assert(!a.raidAim1361(w));console.log('planet destination and scope gates passed')
