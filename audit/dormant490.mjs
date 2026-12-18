import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame defenceShop defenceOptions LISTS bayN'.split(' '));a.newGame();let n=0
for(const list of [...Object.keys(a.LISTS)])for(const team of [0,1]){Object.assign(a.G,{scen:'assault',atk:1-team,defPts:400,ships:[],units:[],auto:true,fleets:[{list},{list}]});await a.defenceShop();const s=a.G.ships[0];assert.equal(s.cls,'dormant490');assert.equal(s.hp,16);s.off=false;assert.equal(a.bayN(s),8);s.crit.bay48=1;assert.equal(a.bayN(s),0);assert(!s.fortress);assert.equal(s.weapons[1].arcs.length,4);n++}console.log(n)
