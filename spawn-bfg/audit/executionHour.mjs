// Execution Hour, BFG Magazine 8 p.21-23: the printed table, the orbit hold, escorts and the barred planet.
import assert from 'node:assert/strict'
import {barredPast,defaultEscorts,escortSquadrons,evacuationTally,executionProgress,executionResult,heldInOrbit,orbitals,siloHidden,siloWaves,sparedPull} from '../executionHour.js'
import {printedRosters} from '../printedRosters.js'
const say=(n,w,k)=>executionResult(n,w,k).text
for(const n of [0,5]){assert.equal(say(n,true),'Chaos victory');assert.equal(say(n,false),'Draw')}
for(const n of [6,10]){assert.equal(say(n,true),'Chaos minor victory');assert.equal(say(n,false),'Imperial minor victory')}
for(const n of [11,15]){assert.equal(say(n,true),'Draw');assert.equal(say(n,false),'Imperial victory')}
for(const n of [0,8,15])for(const w of [true,false])assert.equal(say(n,w,true),'Imperial major victory')
const t={evacuee40126:true};assert(heldInOrbit(t,2)&&!heldInOrbit(t,3)&&!heldInOrbit({},1))
assert(sparedPull(true,3)&&!sparedPull(true,4)&&!sparedPull(false,1))
const silo={cls:'silo',belatisSilo:true};assert(siloHidden(silo)&&!siloHidden({...silo,openedFire:true})&&!siloHidden({cls:'silo'}))
assert(barredPast(true,{x:.5},null,0)&&!barredPast(true,{x:.5},7,0)&&!barredPast(true,{x:.5},null,1)&&!barredPast(false,{x:.5},null,0))
assert.deepEqual(escortSquadrons([...Array(7).fill('infidel'),'idolator']).map(s=>s.length),[6,1,1])
assert.equal(defaultEscorts(['sword'],150,()=>35).length,4)
const run=[{...t,escaped:true,off:true},{...t,dead:true},{...t,disengaged:true,off:true},t]
assert.deepEqual(evacuationTally(run),{total:4,out:1,lost:2,left:1})
assert(executionProgress(run,{},true)>executionProgress(run,{},false)&&executionProgress(run,{dead:true},false)<executionProgress(run,{},false))
const {atk,def}=printedRosters.executionHour
assert.equal(def.rows.filter(r=>r[6]?.evacuee40126).reduce((n,r)=>n+r[3].length,0),15);assert.equal(atk.rows.length,10)
assert.equal(orbitals.length,7);assert.deepEqual([2,3].map(n=>siloWaves.filter(w=>w.turn===n).length),[3,3])
console.log('execution hour holds')
