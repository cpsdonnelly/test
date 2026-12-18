import {records626} from '../scenarios/records626.mjs'
import {plan638} from '../scenarios/auto638.mjs'
import assert from 'node:assert/strict'
const book=records626();assert.equal(book.ids.size,211);assert.equal(book.codes.size,211);let errors=0
for(const r of book.ids.values()){try{const session=book.start(r.code);assert(session.model);book.atlas(r)}catch(e){console.error(r.id,e.message);errors++}}
assert.equal(errors,0)
const a=plan638('nem-tearing-flanks',{first:0,confirmLayout:true,setup:{direction:1},lists:['gothic','incursion'],facts:{}});console.log('draft battle',(await a.run(123)).winner)
