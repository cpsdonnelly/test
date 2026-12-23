import {loadGame} from './loadgame.mjs'
import {dropRelic22,search921} from '../retrieval.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['newGame','G','layout','zonesOf','aiPlace'])
for(const t of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan90016',ships:[],units:[],terrain:[],auto:true,atk:t,phase:'deploy',dep:{}})
 const u={team:t,ships:[],pts:100};g.units=[u];const s={team:t,unit:u,base:.16,hp:2,off:true};u.ships=[s];g.ships=[s,{x:0,z:0,team:1-t,base:.16}];assert(!a.layout(u,[5.99,0]).ok);assert(a.layout(u,[6,0]).ok);a.aiPlace([u],t);assert(Math.hypot(s.x,s.z)>=6)
 for(const [x,z] of [[10,0],[-10,0],[0,7],[0,-7]]){Object.assign(s,{x:0,z:0,relic921:true});dropRelic22(g,s,{x,z});assert(!s.relic921);assert.equal(Math.abs(g.relicEdge22.x)+Math.abs(g.relicEdge22.z),x?9:6);Object.assign(s,g.relicEdge22);assert(search921(g,s));assert(s.relic921)}
}
console.log('both deployments and 8 edge recoveries passed')
