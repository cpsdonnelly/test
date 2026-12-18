import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','muster','fleetOf','fleet1393','positions1393','alarm1394','disabled','facTurn'])
for(const atk of [0,1]){
a.newGame();const g=a.G;Object.assign(g,{scen:'fan90502',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]});a.muster([0,1].map(t=>a.fleetOf(a.fleet1393(t))));a.positions1393(0);const m=g.ships.find(q=>q.team===atk),s=g.ships.find(q=>q.cls==='security489');g.cmd[atk].rerolls=0;assert(a.disabled(s,s.weapons[0]));m.x=-4;m.order='retros';await a.alarm1394(1-atk,()=>4);assert(s.sleep1394);g.turn++;m.order='aaf';let rolls=[4,4,6,6];await a.alarm1394(1-atk,()=>rolls.shift()??6);assert(!s.sleep1394);await a.alarm1394(1-atk,()=>1);assert(!s.sleep1394);g.turn++;await a.alarm1394(1-atk,()=>1);assert(s.sleep1394);console.log('alarm cycle passed',atk)}
