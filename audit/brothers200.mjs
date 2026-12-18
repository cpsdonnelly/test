import assert from 'node:assert/strict'
import {settle} from '../honours.js'
import {citations} from '../citations.js'
import {showCabinet,cabinet} from '../cabinet.js'
const pal={};globalThis.me={friends:[pal]};globalThis.canvas={width:1280,height:720}
for(const side of [0,1]){
 const r={flags:new Uint8Array(256),friendBattles:0,factions:new Uint32Array(12),wins:0,duelWins:0,soloWins:0};globalThis.having=()=>[{player:me,ribbons:r}]
 let n=0
 function match(end,p=pal){const books=[{player:me,online:{salt:++n}},{player:p,online:{salt:++n}}];if(side)books.reverse();const b={books,side,end};settle(b);settle(b)}
 const has=k=>r.flags[citations.indexOf(k)]
 match('Victory',{});match('');assert.equal(r.friendBattles,0)
 for(let i=1;i<=6;i++){
 match(['Victory','Defeat','Draw'][i%3]);assert.equal(r.friendBattles,Math.min(5,i));assert.equal(has('friend'),+(i>=5));assert.equal(has('friendly'),+(i>=3))
 if(i===4){showCabinet(0);let used=false;for(let j=0;j<2;j++)cabinet((k,v)=>{if(!used&&v==='▶'){used=true;return true}if(j&&v)console.log(v);return false})}
 }
}
console.log('Both seats passed')
