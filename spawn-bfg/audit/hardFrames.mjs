import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame('G newGame expert musterUnit aiTurn waits frame FORK fx cloneG rng32 clock'.split(' '))
Math.random=a.rng32(1);a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',mode:0,hard193:true,turn:1,first:1,atk:1,phase:'enemy',auto:false,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null],fleets:[]})
for(let i of [0,1]){const F={team:i,list:'gothic',units:[{name:'Trial',ships:[['lunar','Trial']]}]};g.fleets.push(F);const u=a.musterUnit(F,i,F.units[0]);u.placed=true;Object.assign(u.ships[0],{x:i?1:-1,z:i?-2:2,off:false})}
delete globalThis.bfgBench;assert(a.expert(1));const live=a.fx;let frames=0,stop=false
const dummy=Object.assign(Object.create({}),{at:{x:1}});a.cloneG(dummy).at.x=3;assert.equal(dummy.at.x,1)
// Stay well below the 60cm sprint threshold; a successful sprint bypasses search.
assert.equal(globalThis.bfgLive,a.frame)
const pose=()=>g.ships.map(s=>[s.x,s.z,s.yaw,s.hp]); const before=pose()
let moved=false, reads=0
const prev=globalThis.having
globalThis.having=(...args)=>{if(a.FORK)reads++;return prev(...args)}
const run=a.aiTurn(1,undefined,{order:[1]}).finally(()=>{stop=true})
for(let n=0;!stop&&n<500000;n++){
  await Promise.resolve()
  if(a.FORK){
    assert.notEqual(a.G,g);assert.notEqual(a.fx,live)
    moved ||= a.G.ships.some((s,i)=>s.x!==before[i][0]||s.z!==before[i][1])
    const t=a.clock, count=reads
    a.frame(1,.02);frames++
    assert.equal(reads,count);assert.equal(a.clock,t);assert.deepEqual(pose(),before)
    continue
  }
  assert.equal(a.G,g);assert.equal(a.fx,live)
  if(globalThis.bfgSearchStats?.picks)break
  for(const w of a.waits.splice(0))w.res()
}
if(stop)await run
assert(frames>0);assert(moved);assert(globalThis.bfgSearchStats.rollouts>0)
console.log('AI movement search',frames,'simulated frame callbacks blocked',globalThis.bfgSearchStats)
