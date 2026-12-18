import assert from 'node:assert/strict'
import {settle,carrier,rating} from '../honours.js'
let n=0
for(const side of [0,1])for(const end of ['Victory','Draw','Defeat'])for(const infected of [true,false])for(const friend of [true,false]){
 const foe={name:'foe'};globalThis.me={name:'tester',friends:friend?[foe]:[]};const r={flags:new Uint8Array(256),factions:new Uint32Array(12),wins:0,duelWins:0,soloWins:0,splitWins:true,friendBattles:0};globalThis.having=()=>[{player:me,ribbons:r}];const books=[0,1].map(i=>({player:i===side?me:foe,online:{salt:i+1,startElo:1000,infected:i!==side&&infected}}));const b={books,side,end};settle(b);settle(b);assert.equal(carrier(),infected&&end==='Victory');assert.equal(rating(),end==='Victory'?1016:end==='Draw'?1000:984);assert.equal(r.friendBattles,+friend);n++}
console.log(n,'dual settlement fixtures')
