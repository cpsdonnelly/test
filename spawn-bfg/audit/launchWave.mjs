/* A carrier's own fighters let its torpedoes out, then intercept them as usual anywhere else. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','isAI','launchCraft','launch','moveSalvo','moveWave','torpAim','friendlyRun','musterUnit','placeUnit'],{simulation:true})
let seed=5;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const field=(...hulls)=>{
 a.newGame();const g=a.G
 Object.assign(g,{scen:'fleet',atk:0,turn:2,actor:0,phase:'shoot',terrain:[],blasts:[],waves:[],salvos:[],units:[],ships:[]})
 g.fleets=[{list:hulls[0][1],units:[]},{list:'incursion',units:[]}]
 return hulls.map(([cls,list,x],i)=>{const u=a.musterUnit({list,units:[]},0,{name:cls+i,ships:[[cls,cls+i]]});a.placeUnit(u,{yaw:-Math.PI/2,spots:[{s:u.ships[0],x,z:0}]});const s=u.ships[0];s.order='reload';for(const w of s.weapons)w.loaded=true;return s})
}
const goal={x:8,z:0}
for(const [cls,list,mix] of [['custodian','kororvesh',['F','B']],['dictator','gothic',['F','B']],['custodian','kororvesh',['F','F']]]){
 for(const first of ['wave','salvo']){
  const [s]=field([cls,list,-4]),g=a.G
  const wing=()=>a.launchCraft(s,[...mix],{...goal},[],true),shot=()=>a.launch(s,[8,0])
  if(first==='wave'){assert(wing(),cls+' launches craft');assert.equal(a.friendlyRun(s,a.torpAim(s,[8,0])),null,'no false warning');assert(shot(),cls+' fires')}
  else{assert(shot());assert(wing())}
  const w=g.waves[0],sv=g.salvos[0],n=sv.str
  await a.moveSalvo(sv,2)
  assert(g.salvos.includes(sv)&&sv.str===n&&w.sq.length===2,cls+' '+first+' first: both leave intact')
 }
}
/* a wing already clear of the ship is still in the way */
{const [s]=field(['custodian','kororvesh',-4]),g=a.G;a.launchCraft(s,['F','B'],{...goal},[],true);const w=g.waves[0];w.x=-2.8;w.z=0
 assert.equal(a.friendlyRun(s,a.torpAim(s,[8,0]))?.name,'Fighter screen');a.launch(s,[8,0]);await a.moveSalvo(g.salvos[0],2)
 assert.equal(g.salvos.length,0,'fighters away from the launcher still intercept');assert.equal(w.sq.length,1)}
console.log('Launch: a ship’s own wave lets its torpedoes out; fighters elsewhere still intercept')
