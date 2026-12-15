import assert from 'node:assert/strict'
import {settle} from '../honours.js'
import {citations} from '../citations.js'
import {awards} from '../medallist.js'
assert.deepEqual(awards.onlinewin,['Void Champion','win 5 multiplayer games'])
globalThis.me={friends:[]}
for(const side of [0,1]){
 const r={flags:new Uint8Array(256),factions:new Uint32Array(12),wins:10,duelWins:0,soloWins:10,splitWins:true};globalThis.having=()=>[{player:me,ribbons:r}]
 let n=0,w=0
 for(const end of ['Victory','Defeat','Victory','Draw','Victory','Victory','Victory','Victory']){
 const b={side,end,books:[{online:{salt:++n}},{online:{salt:++n}}]};settle(b);settle(b);if(end==='Victory')w++
 assert.equal(r.duelWins,w);assert.equal(r.flags[citations.indexOf('onlinewin')],+(w>=5))
 }
}
console.log('Both seats passed')
