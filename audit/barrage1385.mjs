import {loadGame} from './loadgame.mjs'
import {barrage1385} from '../darkness1380.js'
import {fan678,outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf deploy1385'.split(' '))
for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan60004',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(barrage1385(t,atk))));a.deploy1385();const r=g.ships.find(s=>s.relic1385);assert(r.low&&r.hp===4&&!r.weapons.length);assert.equal(g.ships.length,28);assert.equal(g.ships.filter(s=>s.low).length,3)
 for(const s of g.ships)s.off=false
 const result=()=>outcome680(fan678.fan60004.fan,g.ships,atk,2,0,s=>!s.dead);assert.equal(result(),1-atk);r.dead=true;assert.equal(result(),atk);for(const s of g.ships)if(s.team===atk&&!s.escort)s.dead=true;assert.equal(result(),null);console.log('Barrage',atk,'setup and three outcomes passed')
}
