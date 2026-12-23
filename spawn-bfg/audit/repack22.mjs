import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {commerceWave} from '../reserveEntry.js'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','recoverConvoy'])
for(const team of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan40202',atk:1-team,auto:true,terrain:[],ships:[],units:[],phase:'deploy',dep:{}})
 for(let i=0;i<14;i++){
  const u={team,escort:true,pts:60,ships:[],placed:i<13};g.units.push(u)
  for(let j=0;j<3;j++)u.ships.push({team,hp:1,base:.16,unit:u,off:!u.placed,escort:true,freight683:i<12,crit:{},tag:{}})
  g.ships.push(...u.ships)
 }
 assert(await a.recoverConvoy());assert(g.units.slice(0,12).every(u=>u.placed&&!u.reserve));assert(g.units.slice(12).every(u=>u.reserve&&!u.placed))
 const cargo=g.ships.filter(s=>!s.off);assert.equal(cargo.length,36)
 for(const s of cargo)assert(cargo.every(q=>s===q||Math.hypot(s.x-q.x,s.z-q.z)>=.33))
 let n=0;for(g.turn=1;g.turn<=2;g.turn++)await commerceWave(g,1-team,{isAI:()=>true,place:u=>{assert.equal(g.turn,2);u.placed=true;n++}})
 assert.equal(n,2)
}
console.log('both seats: 36 transports retained, both military squadrons dispatched turn two')
