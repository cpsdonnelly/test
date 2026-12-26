import {loadGame} from './loadgame.mjs'
import {expedition1383} from '../darkness1380.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf fleet716 fleet715 fleet731 fleet721 light702 fleet725 nameHorizonCaptains halves'.split(' '))
for(const atk of [0,1])for(const [scen,make,keys] of [['fan10516',a.fleet716,'RL'],['fan30102',a.fleet715,'T'],['fan40102',a.light702,'R'],['fan70511',a.fleet731,'N'],['fan30502',a.fleet721,'RLNST'],['fan10276',a.fleet715,'LNRTS'],['fan90201',t=>expedition1383(t,atk,true),'RLNST'],['fan10501',a.fleet725,'']]){
 if(atk&&scen==='fan30502')continue
 a.newGame();const g=a.G;Object.assign(g,{scen,atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]});a.muster([0,1].map(t=>a.fleetOf(make(t))));const h=g.ships.filter(s=>s.hunter1389);assert.equal(h.map(s=>s.hunter1389).join(''),keys,scen)
 if(!keys){a.nameHorizonCaptains();assert.equal(g.cmd[atk].ship.unit.ld,8);assert.equal(g.cmd[1-atk].ship.unit.ld,10)}else{
 const c=g.cmd[scen==='fan40102'?1-atk:atk];assert.equal(c.rerolls,keys.length===5?3:1);if(keys.includes('R')){assert.equal(c.ship.hunter1389,'R');assert.equal(c.ship.ld,10);assert(c.ship.tiger1380);assert.equal(c.ship.turrets,3)}
 if(scen==='fan90201')assert.deepEqual(g.ships.filter(s=>s.cls==='hero4').map(q=>q.wingCmd255.rerolls),[1,1]);if(scen==='fan30102')assert(h[0].unit.ships.every(s=>s.ld===9))}
 console.log(scen,atk,'passed')
}
