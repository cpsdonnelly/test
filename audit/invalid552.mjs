import {compile} from '../scenarios/parts531.mjs'
import assert from 'node:assert/strict'
const o={kind:'exit',edge:'top',side:'a',vp:'100%'},q={id:'test',code:'00000',source:'test',title:'test',sides:{a:{points:1},d:{points:2}},table:[120,80],map:[],objectives:[o]}
for(const d of [{edge:null},{kind:'hold'},{kind:'survive'},{vp:'50percent'},{vp:'x'},{vp:-2},{vp:Infinity},{side:'b'}])assert.throws(()=>compile({...q,objectives:[{...o,...d}]}))
for(const s of ['foo:d','reserves:a:turn0:left','unloaded:z','alert:a:2Ld:d8'])assert.throws(()=>compile({...q,special:[s]}))
const c=compile({...q,special:['alert:d:-2Ld:d6']});assert.throws(()=>c.special(1,'d'));assert.equal(c.special(2,'d',2).ld,-2);assert.equal(c.special(3,'d',2).ld,0)
assert.equal(c.score({units:[{side:'a',points:50,exit:'top',dead:true}]}).a,0);console.log('invalid records, missing roll, timed modifier and destroyed exit passed')
