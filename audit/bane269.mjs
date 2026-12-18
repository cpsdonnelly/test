import assert from 'node:assert/strict'
import {solo,count269,check269} from '../honours.js'
import {citations,scenarios} from '../citations.js'
import {step} from '../ribbons.js'
const r={kills:[0,0,0,0,0],flags:new Uint8Array(256),hardWins269:new Uint8Array(64),factions:Array(12).fill(0),wins:0,soloWins:0,duelWins:0,splitWins:true}
const flag=k=>r.flags[citations.indexOf(k)]
globalThis.me={name:'test'};const t={player:me,ribbons:r};globalThis.having=k=>k==='ribbons'?[t]:[]
const win=(scen,hard193)=>solo({scen,hard193,result:'VICTORY'}, {},1,0,false)
assert(citations.length<=256);assert.equal(scenarios.at(-1),'gauntlet');assert.equal(new Set(scenarios).size,scenarios.length)
for(const k of scenarios.slice(2,31))win(k,false)
for(let i=0;i<45;i++)win('fleet',true)
assert.equal(count269(r,true),1);assert(!flag('conquer'));win('snake',false);assert(flag('conquer'))
for(const k of scenarios.slice(2,31))win(k,true)
assert(!flag('bane'));win('gauntlet',true);assert(flag('bane'));assert(flag('ai_gauntlet'))
for(const k of ['conquer','bane']){r.flags.fill(3);r.flags[citations.indexOf(k)]=1;r.pending=true;r.next=0;globalThis.time={now:100};let j;globalThis.spawn=a=>j=a.honours;step();assert.equal(j.name,k)}console.log('both submissions passed, 30 distinct scenarios')
