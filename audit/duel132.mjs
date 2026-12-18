import {settle} from '../honours.js'
import {citations} from '../citations.js'
import assert from 'node:assert/strict'
let count=0
for(const side of [0,1])for(const end of ['Victory','Draw','Defeat'])for(const friend of [false,true])for(const infected of [false,true])for(const y of [800,1000,1250]){
 const player={},r={splitWins:true,wins:13,duelWins:3,soloWins:10,flags:new Uint8Array(256),factions:new Uint32Array(12),buildWins:new Uint32Array(3)};globalThis.me={friends:friend?[player]:[]};globalThis.having=()=>[{player:me,ribbons:r}];const books=[];books[side]={player:me,online:{salt:12,startElo:1000,list:2}};books[1-side]={player,online:{salt:13,startElo:y,infected}};const B={books,end,side,composition:[true,false,false]};settle(B);const first=JSON.stringify(r);settle({...B});assert.equal(JSON.stringify(r),first);const w=end==='Victory';assert.equal(r.soloWins,10);assert.equal(r.duelWins,3+Number(w));assert.equal(r.wins,13+Number(w));assert.equal(r.buildWins[0],Number(w));for(const [key,ok] of Object.entries({friend:false,friendly:w&&friend,virus:w&&infected,onlinewin:false,dog:w&&y>=1250}))assert.equal(!!r.flags[citations.indexOf(key)],ok,key);if(y===1000)assert.equal(r.elo,w?1016:end==='Draw'?1000:984);count++
}console.log(count,'duplicate settlement cases')
