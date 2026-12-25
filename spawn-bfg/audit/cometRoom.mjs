/* Shadow of the Comet: a big escort squadron has somewhere to deploy beside the comet, from either end. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {newComet,besideComet} from '../cometCover.js'
globalThis.bfgBench={}
const a=await loadGame('G newGame defaultBuild fleetOf muster aiPlace'.split(' '))
for(const top of [true,false])for(const size of [6,8,10]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan80511',atk:0,auto:true,build:{lists:[]},terrain:[],turn:1,phase:'deploy',dep:{step:0,turn:0}})
 a.muster(['hivefleet','gothic'].map((l,t)=>a.fleetOf(a.defaultBuild(t,l))));g.comet=newComet(top)
 const s0=g.ships.find(s=>s.team===0&&s.escort),u=s0.unit
 u.ships=Array.from({length:size},(_,i)=>i?{...s0,id:'x'+i,thing:null}:s0);g.ships=u.ships.slice();g.units=[u];u.placed=false
 assert(a.aiPlace([u],0)!==false&&u.placed,size+' ships found no room')
 for(const s of u.ships){assert(besideComet(g.comet,s.x,s.z),'beside the comet');assert(Math.abs(s.z)<=6-s.base+1e-6,'on the table')}
 for(const s of u.ships)for(const q of u.ships)assert(s===q||Math.hypot(s.x-q.x,s.z-q.z)>=s.base+q.base,'no overlap')
}
console.log('comet room holds');process.exit(0)
