import {loadGame} from './loadgame.mjs'
import {last1388} from '../darkness1380.js'
import {fan678,outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf place1388 entry1388 mission1388'.split(' '))
for(const atk of [0,1])for(const ever of [true,false]){
 a.newGame();const g=a.G;Object.assign(g,{scen:ever?'fan90501':'fan90102',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[],waves:[],blasts:[]})
 a.muster([0,1].map(t=>a.fleetOf(last1388(t,atk,ever))));a.place1388(ever);assert.equal(g.ships.length,ever?23:49);const s=g.ships.find(q=>q.key1388===(ever?4:3));if(ever){assert.equal(g.ships.find(q=>q.key1388===3).hp,1);s.x=-.36;s.z=0}else{assert(g.ships.filter(q=>q.kr1388).every(q=>q.off));g.turn=2;a.entry1388();s.x=8.4;s.z=0}
 await a.mission1388(ever,()=>6);assert(s.win1388);const result=()=>outcome680(fan678[g.scen].fan,g.ships,atk);assert.equal(result(),atk);g.ships.find(q=>q.key1388===1).dead=true;assert.equal(result(),1-atk);console.log(g.scen,atk,'passed')
}
