import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {fan678} from '../fan678.js'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','link1050']);delete globalThis.bfgBench
for(const [key,ids] of Object.entries(fan678).filter(([,v])=>v.fan.setup?.episodes).map(([k,v])=>[k,v.fan.setup.episodes]))for(let i=0;i<ids.length;i++)for(const side of [0,1]){
 a.newGame();const g=Object.assign(a.G,{phase:'setup',scen:key,auto:false,atk:side});assert.equal(await a.link1050(()=> 'alt'),'back');assert.equal(g.scen,key)
 const answers=[...Array(i).fill(false),true,side===0];assert(await a.link1050(()=>answers.shift()));assert.equal(g.scen,'fan'+ids[i]);assert.equal(g.atk,side);assert(g.practice385&&g.frame1050===key);assert(fan678[g.scen].fan.map.length)}
console.log('seven child sheets · both seats and cancel')
