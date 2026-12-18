import {loadGame} from './loadgame.mjs'
import {last1388} from '../darkness1380.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf fleet720 fleet717 fleet724 fleet825 fleet856 halves braceLd43 cmdLd rerollOK local263'.split(' '))
for(const atk of [0,1])for(const [scen,make,ld] of [['fan10136',a.fleet720,[10,8,8]],['fan10111',a.fleet717,[8]],['fan70101',a.fleet724,[9,9]],['fan10101',a.fleet825,[10,9,9]],['fan20111',a.fleet856,[9,10,9]],['fan90102',t=>last1388(t,atk,false),[10,8,8,9,9]],['fan90501',t=>last1388(t,atk,true),[10,8,9]]]){
 a.newGame();const g=a.G;Object.assign(g,{scen,atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]});a.muster([0,1].map(t=>a.fleetOf(make(t))));for(const s of g.ships)s.off=false
 const h=g.ships.filter(s=>s.hunter1389);assert.deepEqual(h.map(s=>s.ld),ld);assert.equal(g.cmd[atk].rerolls,Math.ceil(ld.length/2))
 for(const s of h){if(s.hunter1389==='S')assert.equal(a.braceLd43(s),a.cmdLd(s)-1);if(s.hunter1389==='L'){s.order='ctnh';assert.equal(a.halves(s),0);s.order='aaf';assert.equal(a.halves(s),1);s.order=null}if(s.hunter1389==='R')assert(s.tiger1380&&s.ups.includes('elite'))}
 if(scen==='fan90501'){const e=g.ships.find(s=>s.key1388===4);assert(!h[0].weapons.some(w=>w.bays));assert.equal(e.legend443.rerolls,3);e.legend443.rerolls=0;assert(!a.rerollOK(atk,e))}
 console.log(scen,atk,'passed')
}
