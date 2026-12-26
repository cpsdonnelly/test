// Every start-of-turn step a mission names exists in the engine, and every step has a mission that uses it.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {setupByCode} from '../sheetSetup.js'
import {fleetLimits} from '../fleetLimits.js'
import {fan678} from '../fan678.js'
globalThis.bfgBench={}
const {TURN_STEPS}=await loadGame(['TURN_STEPS'],{simulation:true})
const used=[...Object.entries(setupByCode).map(([k,v])=>['fan'+k,v.turnStart]),...Object.entries(fleetLimits).map(([k,v])=>[k,v.world?.turnStart])].filter(x=>x[1])
for(const [k,steps] of used){assert(fan678[k],k+' is not a mission');for(const s of steps)assert.equal(typeof TURN_STEPS[s],'function',k+' names an unknown step: '+s)}
const named=new Set(used.flatMap(x=>x[1]));assert.deepEqual(Object.keys(TURN_STEPS).filter(s=>!named.has(s)),[],'steps no mission uses')
console.log(named.size+' turn steps, '+used.length+' missions')
process.exit(0)
