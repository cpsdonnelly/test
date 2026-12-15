import {checkFactions,solo} from '../honours.js'
import {awards} from '../medallist.js'
import {citations} from '../citations.js'
import assert from 'node:assert/strict'
globalThis.me={};let r;globalThis.having=()=>[{player:me,ribbons:r}]
const keys=Object.keys(awards).filter(k=>k.startsWith('rank_'));assert.equal(keys.length,12)
const fac=['chaos','navy','mechanicus','necrons','eldar','darkeldar','tau','tyranids','orks','marines','rogue','inquisition']
for(let i=0;i<12;i++){
 r={flags:new Uint8Array(256),factions:new Uint32Array(12),wins:18,soloWins:18,splitWins:true};r.factions[i]=18
 const win=()=>solo({scen:'fleet',fleets:[{list:0}]},[{fac:fac[i],side:i===0?1:0}]);win();checkFactions(r);const key=keys[i],slot=citations.indexOf(key);assert(awards[key][1].includes('20'));assert.equal(r.flags[slot],0);win();assert.equal(r.flags[slot],1);r.flags.fill(0);checkFactions(r);assert.equal(r.flags[slot],1);assert.equal(r.flags.reduce((a,b)=>a+b),1)
}
console.log('12 factions: 19 locked, 20 unlocked, saved 20 credited')
