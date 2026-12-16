import {charter526,zones526,rules526} from '../charter526.js'
import {svg} from '../atlas/draw.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
for(const [key,r] of Object.entries(charter526)){
 assert(r.turns>0&&rules526(key).turns===r.turns);for(let d of [0,1])for(let t of [0,1])for(let z of zones526(key,t,d,null))assert(z.x0>=-6&&z.x1<=6&&z.z0>=-4&&z.z1<=4&&z.x0<z.x1&&z.z0<z.z1)
 fs.writeFileSync('atlas/'+key+'526.svg',svg({frame:r.table,drawing:r.map},r.source,[]))
}
