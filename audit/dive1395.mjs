import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','muster','fleetOf','fleet1393','positions1393','step1395','hide1395','surface1395','alarm1394','alive'])
for(const r of [3,4]){a.newGame();let g=a.G;Object.assign(g,{scen:'fan90502',atk:0,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]});a.muster([0,1].map(t=>a.fleetOf(a.fleet1393(t))));a.positions1393(0);const m=g.ships.find(q=>!q.team);a.hide1395(m);a.step1395(m,-4,0,true);assert(!a.alive(m));await a.alarm1394(1,()=>assert.fail());a.step1395(m,5,0,false);assert.equal(m.x,-1.5);a.surface1395(m,1,r);assert(a.alive(m));assert.equal(m.failed895,r===4);console.log('emerged',r)}
