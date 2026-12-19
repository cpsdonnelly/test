import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {TRAIN_FAN_SCENS} from '../learned/features.mjs'
import {chapterSeries} from '../sheetSetup.js'
import {fan678} from '../fan678.js'
const g=await loadGame(['newGame','G','scenarioPhase','SCENS'],{simulation:true})
const pool=new Set([...Object.keys(g.SCENS),...TRAIN_FAN_SCENS])
const series=Object.entries(fan678).filter(([,c])=>c.fan.setup?.episodes)
assert.equal(series.length,2)
const wrappers=Object.entries(fan678).filter(([,c])=>['corsairs','pirate'].includes(c.fan.setup?.prologue))
assert.equal(wrappers.length,2)
let seed=23
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
for(const [key,c] of series.concat(wrappers)){
 const plan=c.fan.setup
 if(plan.episodes)for(const id of plan.episodes)assert.equal(chapterSeries(id),plan.series)
 const b=globalThis.bfgBench={scen:key,resetClock:true,seatLabels:['SEAT0','SEAT1'],left:1,skipDraft:true}
 globalThis.bfgAtk=0;globalThis.bfgMind=['heur','heur']
 globalThis.bfgSnap=()=>assert.ok(g.G.turn<120,key)
 g.newGame();await g.scenarioPhase();await new Promise(r=>setTimeout(r,0))
 assert(b.done,key);assert.notEqual(key,g.G.scen);assert.equal(b.playedScenario,g.G.scen)
 assert(pool.has(b.playedScenario));assert(Number.isFinite(b.games[0].vpImp-b.games[0].vpChaos))
 console.log('scenario handoff',key,'→',b.playedScenario,g.G.result)
}
