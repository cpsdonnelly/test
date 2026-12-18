import assert from 'node:assert/strict'
import {solo,settle} from '../honours.js'
import {citations} from '../citations.js'
import {awards} from '../medallist.js'
const slot=citations.indexOf('magician');assert(slot>=0&&slot<256&&awards.magician)
let r;globalThis.me={name:'bench'};globalThis.having=()=>[{player:me,ribbons:r}];let n=0
for(const side of [0,1])for(const [h,ok] of [[{hp:1},true],[{hp:0,escort:true},false],[{dead:true,hp:2},false],[{hp:0,fled:2},true],[{hp:0,fixed:true},true]])for(const lead of [0,1,-1]){
 const ships=[{team:side,hp:8},{team:side,...h},{team:1-side,hp:0,dead:true}];function reset(){r={splitWins:true,flags:new Uint8Array(256),factions:Array(12).fill(0),wins:0,soloWins:0,duelWins:0}}
 reset();settle({books:[{online:{salt:1}},{online:{salt:2}}],end:lead>0?'Victory':lead?'Defeat':'Draw',side,score:side?[1,1+lead]:[1+lead,1],ships});assert.equal(!!r.flags[slot],lead>0&&ok);n++
 if(!side)for(const points of [true,false]){reset();solo({scen:'fleet',ships,result:'VICTORY'}, {},lead+1,1,points);assert.equal(!!r.flags[slot],points&&lead>0&&ok);n++}
}console.log(n,'award checks passed',slot)

for(const side of [0,1])for(const delta of [-1,0,1]){
 const ships=[{team:side,hp:4,points:500+delta},{team:1-side,hp:0,dead:true,points:500}];const reset=()=>r={splitWins:true,flags:new Uint8Array(256),factions:Array(12).fill(0),wins:0,soloWins:0,duelWins:0};reset();settle({books:[{online:{salt:1}},{online:{salt:2}}],end:'Victory',side,score:side?[0,1]:[1,0],ships});assert.equal(!!r.flags[slot],delta<=0)
 if(!side){reset();ships[0].points=100;solo({scen:'fleet',ships,result:'VICTORY',opening363:[500+delta,500]}, {},1,0,true);assert.equal(!!r.flags[slot],delta<=0)}
}console.log('9 material checks passed')
