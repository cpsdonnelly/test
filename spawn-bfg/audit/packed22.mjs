import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','layout','aiPlace'])
for(const team of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan40202',atk:1-team,auto:true,terrain:[],ships:[],units:[],phase:'deploy',dep:{}})
 for(let i=0;i<10;i++){
  const u={team,escort:true,pts:0,ships:[]};g.units.push(u)
  for(let j=0;j<3;j++)u.ships.push({team,hp:1,base:.16,unit:u,off:true,escort:true,freight683:true,crit:{},tag:{}})
  g.ships.push(...u.ships);a.aiPlace([u],team);assert(u.placed)
 }
 for(const s of g.ships){assert(s.x<=-6&&s.x>=-9&&Math.abs(s.z)<=.75);for(const q of g.ships)if(q!==s)assert(Math.hypot(q.x-s.x,q.z-s.z)>=.33)}
}
console.log('30 transports both seats clear')
