import {loadGame} from './loadgame.mjs'
import {dropRelic22,search921} from '../retrieval.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','mkPath','drift','aiPlace','retrievalRoom','carry115'])
for(const team of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan90016',ships:[],units:[],terrain:[],auto:true,atk:team,phase:'deploy',dep:{},relicWrecks:[]})
 const u={team,ships:[],pts:100,escort:true};g.units=[u];for(let i=0;i<12;i++)u.ships.push({team,unit:u,base:.16,hp:1,off:true,escort:true,crit:{},tag:{}})
 const blockers=[];for(const x of [-8,0,8])for(const z of [-4,4])blockers.push({team:1-team,x,z,base:.16})
 g.ships=[...u.ships,...blockers];assert.equal(a.retrievalRoom([u]).next().value,false);g.ships.pop();assert(a.retrievalRoom([u]).next().value);a.aiPlace([u],team);assert(u.placed)
 for(const s of u.ships)for(const q of g.ships){const d=Math.hypot(q.x-s.x,q.z-s.z);if(q!==s)assert(q.team===team?d>=.32&&d<=3:d>=6)}
 const [h,m]=u.ships;h.relic921=true;assert(!a.mkPath([[m.x,m.z],[10,0]],[0],m).valid)
 Object.assign(h,{x:10,z:2});dropRelic22(g,h,{x:10,z:2,pts:[[4,0],[8,1],[10,2]]});assert.deepEqual(g.relicEdge22,{x:9,z:1.5})
 g.relicEdge22=null;Object.assign(h,{x:8.95,z:0,relic921:true,orbit115:m});Object.assign(m,{x:1,z:0,yaw:0});a.carry115(m,0,0,0);assert.equal(g.relicEdge22.x,9);assert(!h.relic921)
 g.relicEdge22=null;Object.assign(h,{relic921:true,x:0,z:-5.95,off:false,dead:true,hp:0,hulk:'drifting',yaw:0});await a.drift(h);assert.equal(g.relicEdge22.z,-6);assert(!h.relic921);Object.assign(m,{x:0,z:-5.7});assert(search921(g,m))
}
console.log('both seats passed')
