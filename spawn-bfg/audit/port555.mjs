import {port65,portPoints65} from '../missions.js'
import assert from 'node:assert/strict'
let n=0
for(const limit of [500,750,1000,1500,2000])for(const d of [0,1])for(const left of [0,29,30,31,60])for(const ai of [true,false]){
 const g={atk:1-d,units:[{team:d,pts:limit-150-left},{team:1-d,pts:limit}]};const pieces=[]
 await port65(g,{cap:limit-150,isAI:()=>ai,ask:async()=>true,musterUnit(_,t,u){assert.equal(t,d);pieces.push(u);return {ships:[{}]}},station(s){s.pts=150}})
 assert.equal(pieces.length,1+Math.floor(left/30));assert.equal(portPoints65(g,d),250);g.port65.dead=true;assert.equal(portPoints65(g,d),0);assert.equal(portPoints65(g,1-d),250);n++
}console.log(n,'station budgets and VP checks')
