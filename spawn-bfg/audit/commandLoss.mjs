/* Real solo ships and critical hits. No generated battle records. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {stockBag,orders} from '../activationOrders.js'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','musterUnit','critRoll','settleAA','pool738','local263','lose79','spend511','alive'])
let cases=0
for(const team of [0,1])for(const mode of [0,1,2,3])for(const spent of [0,1]){
 a.newGame()
 const g=Object.assign(a.G,{scen:'fleet',auto:true,atk:team,actor:team,phase:'move',mode,fleets:[{},{}]})
 const make=(name,up)=>{
  const u={name,ships:[['murder',name]],up}
  const s=a.musterUnit({team,list:'incursion',units:[u]},team,u).ships[0]
  s.off=false;return s
 }
 const owner=make('First',['champR263']),next=make('Second',['champR263']),plain=make('Third',[])
 stockBag(g)
 const size=mode===1||mode===3?2:1
 assert.equal(owner.champ263.rerolls,size)
 if(spent)a.spend511(owner.champ263)
 const left=size-spent
 if(mode)g.pending=new Map()
 a.critRoll(owner,9)
 if(mode){
  assert.ok(g.pending.get(owner).bridge);assert.ok(!owner.bridge)
  assert.equal(owner.champ263.rerolls,left)
  assert.equal(a.pool738(owner,true)?.rerolls||0,left)
  await a.settleAA()
 }
 assert.ok(owner.bridge&&owner.commandLost79)
 assert.equal(owner.champ263.rerolls,0);assert.ok(!a.pool738(owner,true))
 assert.equal(a.pool738(next,true),next.champ263);assert.equal(next.champ263.rerolls,size)
 owner.champ263.rerolls=size /* old position with stale remaining reserve */
 assert.ok(!a.local263(owner));owner.bridge=0;assert.ok(!a.local263(owner))
 if(mode===2){
  const picks=[]
  const ctl=orders(g,{phase:'shoot',live:a.alive,ai:()=>false,spend:a.spend511,local:a.local263,
   fleet:()=>null,say(){},ask:q=>{picks.push(q.title);return true}})
  const units=[plain.unit,owner.unit,next.unit];await ctl.force(units)
  assert.equal(picks.length,2);assert.equal(units[0],next.unit);assert.equal(next.champ263.rerolls,0)
 }
 next.dead=true;a.lose79(next);assert.equal(next.champ263.rerolls,0)
 cases++
}
console.log('Champion bridge loss, pending, other officer, stale reserve and Force:',cases,'cases passed')
