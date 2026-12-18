import {loadGame} from './loadgame.mjs'
import {outcome680,fan678} from '../fan678.js'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','passage882','canLeave50','fleet882','HW','NOVA_R']);a.newGame();a.G.scen='fan10085';const r=fan678.fan10085.fan
let n=0
for(const atk of [0,1]){
 a.G.atk=atk;assert.deepEqual(a.fleet882(atk).units.flatMap(u=>u.ships),['desolator','repulsive']);assert.deepEqual(a.fleet882(1-atk).units.flatMap(u=>u.ships),['retribution','victory','dauntless']);
 for(let hp=1;hp<=13;hp++)for(let d=1;d<=6;d++){
 const s={name:'Soul of Hate',team:atk,hp,runner882:true,base:.3,ups:[],weapons:[]};let rolls=0;const roll=()=>{rolls++;return d};assert.equal(a.canLeave50(s),false);assert.equal(a.passage882(s,{pts:[[-7,2],[-9,2]]},roll),false);assert.equal(a.passage882(s,{pts:[[-7,2],[-7,0],[-9,0]]},roll),true);assert.equal(a.passage882(s,{pts:[[-7,0],[-9,0]]},roll),false);assert.equal(rolls,1);assert.equal(s.escaped,d<hp);assert.equal(outcome680(r,[s],atk,1,0,()=>true,()=>false),d<hp?atk:1-atk);n++
 }
}
console.log(n,'gate misses, crossings, reroll prevention and outcomes')
