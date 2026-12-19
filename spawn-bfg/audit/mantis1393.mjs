import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','muster','fleetOf','fleet1393','positions1393'])
for(const atk of [0,1])for(let edge=0;edge<4;edge++){
a.newGame();const g=a.G;Object.assign(g,{scen:'fan90502',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]});a.muster([0,1].map(t=>a.fleetOf(a.fleet1393(t))));a.positions1393(edge);const m=g.ships.find(q=>q.team===atk);assert.equal(g.ships.length,4);assert.equal(g.ships.filter(q=>q.cls==='security489').length,2);assert.equal(m.hunter1389,'L');assert.equal(m.turrets,1);assert.equal(m.pts,150);assert.equal(m.weapons.filter(w=>w.range===30&&w.fp===2).length,2);assert.equal(m.weapons.find(w=>w.torp).torp,3);assert.equal(g.cmd[atk].rerolls,1);assert(Math.abs([ -m.x,m.x,-m.z,m.z ][edge]-5.8)<.01)
}console.log('8 Mantis setups passed')
