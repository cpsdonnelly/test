import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','musterUnit','systemShips','thrustDice','thrustScale','CLASSES'])
for(const list of ['harvest','dynasty'])for(const team of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'convoy',atk:1-team,auto:true,turn:1,phase:'enemy',terrain:[],ships:[],units:[],fleets:[{list},{list}],cmd:[null,null]})
 const unit=k=>a.musterUnit({list},team,{ships:[[k,'test']]}).ships[0]
 const fleet=unit('dirge');assert.equal(fleet.speed,50);assert(!fleet.transport);assert.equal(a.thrustScale(fleet),10)
 const convoy=unit('transport');g.scen='fan50116'
 for(const cap of [60,100,125]){
 const u=a.systemShips(team,cap).unit;assert.equal(u.ships.length,Math.floor(cap/40));assert(u.ships.every(s=>s.system&&s.cls==='dirge'))
 for(const s of [convoy,...u.ships]){
 assert.deepEqual([s.speed,s.transport,s.faction,s.rh,s.ld,a.thrustDice(s,[s]).length,a.thrustScale(s),s.weapons[0].fp],[25,1,'necrons',6,7,3,1,fleet.weapons[0].fp])
 }
 }
 console.log(list,team,'pass')
}
