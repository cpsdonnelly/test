import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','planet504','bank1355','rollDefenderReadiness']);globalThis.bfgBench={left:true}
for(const d of [0,1])for(const total of [600,750,875,1000]){
a.newGame();const g=a.G;Object.assign(g,{scen:'fan50202',atk:1-d,auto:true,ships:[],units:[],fleets:[{list:'gothic'},{list:'gothic'}],terrain:[]});const P={kind:'planet',r:1,x:0,z:0,well:1.5,size:'medium'};g.terrain.push(P);await a.planet504(P,total,false,()=>false,()=>assert.fail('bonus dice'));assert.equal(g.defPts,Math.min(250,1000-total));assert(g.receipt504.spent<=g.defPts);assert.equal(g.receipt504.spent+g.receipt504.left,g.defPts);if(total<1000)assert(g.receipt504.spent>0&&g.units.length);a.rollDefenderReadiness(()=>assert.fail('orbital roll'));assert(g.units.every(u=>u.team===d&&u.placed&&u.orbit507))}console.log('8 cases passed')
