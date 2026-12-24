// A released mission whose two sides differ must let the player choose between them.
import assert from 'node:assert/strict'
import {fan678} from '../fan678.js'
import {fleetLimits} from '../fleetLimits.js'
const blind=Object.entries(fan678).filter(([code,f])=>{
 const l=fleetLimits[code],unlike=f.fan?.roles718||l&&JSON.stringify(l.atk)!==JSON.stringify(l.def)
 return unlike&&!f.limits
}).map(([code])=>code)
assert.deepEqual(blind,[])
console.log('every two-sided mission offers its sides')
