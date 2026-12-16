import assert from 'node:assert/strict'
import {scenarios,citations} from '../citations.js'
import {solo,count269} from '../honours.js'
import {awards} from '../medallist.js'
let r;globalThis.me={name:'audit'};globalThis.having=()=>[{player:me,ribbons:r}];const win=(scen,hard193)=>solo({scen,hard193,result:'VICTORY'}, {},1,0,false)
function verify(total,hard){assert.equal(count269(r,false),total);assert.equal(count269(r,true),hard);for(const [key,n] of [['conquer',total],['bane',hard]])assert.equal(!!r.flags[citations.indexOf(key)],n>=30)}
for(const scen of scenarios){r={flags:new Uint8Array(256),hardWins269:new Uint8Array(64),factions:Array(12).fill(0),wins:0,soloWins:0,duelWins:0,splitWins:true};for(let i=0;i<30;i++)win(scen,false);verify(1,0);for(let i=0;i<30;i++)win(scen,true);verify(1,1);const others=scenarios.filter(s=>s!==scen);for(const k of others.slice(0,28))win(k,false);verify(29,1);win(others[28],false);verify(30,1);for(const k of others.slice(0,28))win(k,true);verify(30,29);win(scen,true);verify(30,29);win(others[28],true);verify(30,30)}
console.log(scenarios.length,'starting scenarios, 30 repeats per difficulty then 29 to 30 on each track');console.log(awards.conquer,awards.bane)
