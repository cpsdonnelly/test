import assert from 'node:assert/strict'
import {bridge666} from '../scenarios/bridge666.mjs'
import {contains674,diagonal674,regions674} from '../scenarios/edges674.mjs'
import {flow661} from '../scenarios/flow661.mjs'
const flow=flow661(),r=flow.outline(11).record
const zone={x:90,y:60,r:30,inner:25};for(const d of [0,24,25,27,30,31])assert.equal(contains674(zone,{x:90+d,y:60}),d>=25&&d<=30)
for(const boarded of [true,false]){const c=bridge666('gork');const v=await c.run(({sheet,setup})=>{if(sheet===155)assert.deepEqual(setup.limits,[500,400]);if(sheet===157)assert.deepEqual(setup.thebes,boarded?{optional:true,damage:3,crits:[]}:null);return {reviewedWinner:sheet===155&&!boarded?'ork':'imperial',facts:{orkBoarded:boarded,confirmThird:true,thebesSurvived:true,damage:3}}});assert.equal(v.history.length,boarded?4:3)}
for(const team of [0,1]){let count=0;const test=regions674(diagonal674(r,team));assert(test(team,170,5));assert(!test(team,90,60));const g=await flow.play(11,{first:0,confirmLayout:true,topTeam:team,setup:{limit:1250},lists:['gothic','incursion'],placed:(t,points)=>{for(const p of points){assert(test(t,p.x,p.y));count++}}});assert(count>0);console.log(team,count,g.turns)}
import {pirates676} from '../scenarios/sector671.mjs'
const p=pirates676([{id:0},{id:1},{id:2}],[[0,1],[1,2]],0,2);p.claim(1);assert.throws(()=>p.claim(2));p.after({bonus:24});p.claim(2);p.locate(2);const q={scenario:'assault',points:1200,defenceRoll:3,extras:[120]};assert.equal(p.attack(q).free,180);p.after({bonus:14});assert.throws(()=>p.attack(q));assert.equal(p.attack({...q,wonInitiative:true}).free,270);assert.equal(p.after({destroyed:true}).winner,'imperial')
const chain=await bridge666('corribra').run(()=>({baseWinner:'a'}));assert.equal(chain.history.length,5)
import {director631} from '../scenarios/director631.mjs'
for(const dead of [false,true]){
 const rec=flow.outline(86).record;assert.equal(rec.first,'d');const a=director631(rec,{read:()=>({units:[{side:'a',dead},{side:'d',dead:!dead}]}),command:e=>e.facts});assert.equal(a.event({kind:'resolve'}).allImperialsDead,dead)
}
