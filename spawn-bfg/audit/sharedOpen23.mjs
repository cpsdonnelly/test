import {target23} from '../editorPoints23.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {officerRoster} from '../rules.js'
const src=fs.readFileSync('online.js','utf8')
assert.doesNotMatch(src,/Edit multi player fleet|First edit saves a custom copy|\.route=4\b/)
const exercise=Function('officerRoster','target23',`return async function(){
let edit=null,loaded109=true,writing109=false,key109='',clone109=structuredClone,notice109,custom109,at109,storage={write:async()=>{}},time={now:1},fleetNames1002={},naming1288=null
const bb={side:0,lists:[{}]},g={build:bb,edit109:true,library109:true},h={g}
const f={list:'crusade13',fleetTitle1002:'My Host',units:[{ships:['styx'],strategic:1}],copy1293:'old'}
let shelf109={duels:[{B:f,id:8}],fleets:[]},card187={name:'My Host',target:['duels',0],f}
function open(){const c=card187,tap=()=>true
${src.slice(src.indexOf(" if(tap('edit187'"),src.indexOf(" if(c.target&&tap('duplicate1297'"))}}
${src.slice(src.indexOf('function start1288('),src.indexOf('\n}',src.indexOf('function start1288('))+2).split('async function')[0]}
${src.slice(src.indexOf('let draft1293=null'),src.indexOf('export function duel(h,dt)'))}
open();follow1293(h);bb.lists[0].units[0].ships.push('murder');track1293(h);await new Promise(r=>setImmediate(r));start1288('fleets',bb.lists[0]);
const saved=shelf109.duels[0];card187={name:'Test default',cap23:1000,f:{list:'gothic',units:[]}};open();follow1293(h);track1293(h);const untouched=shelf109.fleets.length;bb.lists[0].units.push({ships:['lunar']});track1293(h);await new Promise(r=>setImmediate(r));
return {saved,naming1288,untouched,shelf109}}`)(officerRoster,target23)
const {saved,naming1288,untouched,shelf109}=await exercise()
assert.equal(saved.id,8);assert.deepEqual(saved.B.units[0],{ships:['styx','murder'],up:['strategist']});assert.deepEqual(naming1288.target,['duels',0]);assert.equal(untouched,0);assert.equal(shelf109.fleets.length,1);assert.equal(shelf109.duels.length,1)
console.log('Shared Open fleet: legacy slot, rank fitting, edit, rename target, default isolation and autosave passed')
