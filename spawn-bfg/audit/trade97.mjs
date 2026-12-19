import {loadGame} from './loadgame.mjs'
import {load683,fan678} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf goods705 musterUnit'.split(' '))
for(const atk of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan40016',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(a.goods705(t))))
 const [s,p,b]=g.ships.filter(q=>q.team!==atk);assert.deepEqual([s.cls,s.pts,s.turrets,s.armorFront,s.weapons.length],['archisNoca',150,3,5,5]);assert.equal(p.weapons[1].torp,2);assert.equal(b.weapons[0].fp,3)
 load683(fan678.fan40016.fan,1-atk,{list:'expedition'},a.musterUnit,Array(6).fill({cls:'tradeCargo'}));const cargo=g.ships.filter(q=>q.freight683);assert.equal(cargo.length,6);assert(cargo.every(q=>q.pts===20&&q.speed===25&&q.weapons[0].fp===2))
}
