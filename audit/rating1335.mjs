import {settle} from '../honours.js'
import assert from 'node:assert/strict'
for(const side of [0,1]){
const player={};globalThis.me={friends:[player]};let r={splitWins:true,duelWins:1,wins:1,soloWins:0,last:22,foe:23,elo:1016,recent1335:new Uint32Array(62),flags:new Uint8Array(256),factions:new Uint32Array(12),buildWins:new Uint32Array(3)};globalThis.having=()=>[{player:me,ribbons:r}]
function play(i,end='Victory'){const books=[];books[side]={player:me,online:{salt:22,startElo:r.elo,list:2}};books[1-side]={player,online:{salt:23+i,startElo:1000}};const B={side,end,books};settle(B);return B.rating}
for(let i=1;i<=31;i++)assert(play(i,['Draw','Defeat','Victory'][i%3]));r=structuredClone(r);const before=structuredClone(r);for(let i=0;i<32;i++){assert.equal(play(i),undefined);assert.deepEqual(r,before)}assert(play(32));assert.equal(r.duelWins,12)
}console.log('64 delayed duplicates rejected, two new wins accepted')
