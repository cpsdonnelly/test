import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {genes253} from '../fittings253.js'
globalThis.bfgBench={};const x=await loadGame('newGame G muster fleetOf fleet825 fleet856 disabled'.split(' '))
for(const atk of [0,1])for(const night of [true,false]){
 x.newGame();const g=x.G;Object.assign(g,{scen:night?'fan10101':'fan20111',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 x.muster([0,1].map(t=>x.fleetOf((night?x.fleet825:x.fleet856)(t))))
 const [h,a,b,...esc]=g.ships.filter(q=>q.team!==atk);assert(genes253(h)&&genes253(a)&&genes253(b));assert.equal(h.weapons.find(w=>w.bays).bays,night?4:2);assert.equal(a.thoraxFeed467,1);assert.equal(h.claws5,night?3:0);assert.equal(b.weapons.find(w=>w.torp).mount,'thorax');b.crit.thorax=1;assert(x.disabled(b,b.weapons.find(w=>w.torp)));assert(!x.disabled(b,b.weapons.find(w=>w.mount==='port')))
 if(night){const k=esc.filter(q=>q.cls==='kraken');assert.equal(k.filter(q=>q.claws5).length,2);assert.equal(k.filter(q=>q.weapons.some(w=>w.torp)).length,4)}
 console.log(g.scen,atk,'passed')
}
