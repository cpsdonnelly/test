/* System cruisers share the Defence Monitor's eligibility, never its thrust or Leadership. */
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','ringUnit','thrustDice'])
a.newGame();Object.assign(a.G,{scen:'fan50116',atk:0,auto:true,turn:1,phase:'enemy',terrain:[],ships:[],units:[],fleets:[{list:'gothic'},{list:'incursion'}],cmd:[null,null]})
const seen=new Set()
for(const cls of ['Defender','Enforcer','Commander'])for(let i=0;i<60;i++){const s=a.ringUnit(cls,cls).ships[0];seen.add(s.ld);assert(a.thrustDice(s,[s]).length>=4)}
assert(seen.size>1)
const m=a.ringUnit('dmon','Monitor').ships[0];assert.deepEqual([m.ld,a.thrustDice(m,[m]).length],[7,3])
console.log('ring cruisers pass · Leadership rolled',[...seen].sort().join(','))
