import {dispatch465} from '../orders465.js'
import assert from 'node:assert/strict'
let count=0
for(const high of [20,21])for(const other of [20,21])for(const r of [false,true])for(let k=1;k<=6;k++)for(let f=1;f<=6;f++){
const v=[k,f],q=dispatch465(high,other,r,null,()=>v.shift());assert.equal(q.raid,r||k<3);assert.equal(q.major,r&&k>=3);assert.equal(q.face,f);assert.equal(q.right,high===other?'roll':high>other?'you':'rival');count++}
console.log(count)
for(const raid of [false,true])for(const leader of [0,1])for(const choice of ['raid','battle'])for(let d=1;d<=6;d++){let calls=0;const q=dispatch465(leader?20:21,leader?21:20,raid,choice,()=>{calls++;return d});assert.equal(calls,1);assert.equal(q.major,raid&&choice==='battle');assert.equal(q.face,d);assert.equal(q.raid,raid||choice==='raid')}
console.log('48 commander choices')
