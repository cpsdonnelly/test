import {loadGame} from './loadgame.mjs'
import {strike1384} from '../darkness1380.js'
import {fan678,outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf strikeSetup1384 order43 zonesOf'.split(' '))
for(const atk of [0,1])for(const scen of ['fan50102','fan70001','fan70111']){
 a.newGame();const g=a.G,r=fan678[scen].fan;Object.assign(g,{scen,atk,mode:0,turn:1,auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(strike1384(r.n,t,atk))));a.strikeSetup1384();const tau=g.ships.filter(q=>q.team===atk)
 if(r.n===93){const ds=g.ships.filter(q=>q.depot1384);assert.equal(ds.length,4);assert(ds.every(q=>q.hp===4&&!q.off));for(let i=0;i<=4;i++){if(i)ds[i-1].dead=true;assert.equal(outcome680(r,g.ships,atk),i>=3?atk:1-atk)}}
 if(r.n===76)assert(tau[0].tiger1380&&tau[0].speed===25&&tau[1].speed===20)
 if(r.n===77)assert(!a.order43(tau[0],'aaf')&&tau[0].title.includes('Mantis'))
 console.log(scen,atk,g.ships.length)
}
