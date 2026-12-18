import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame buildWhy buildPts musterUnit troop canBoard'.split(' '));a.newGame();let n=0
for(const list of ['kororvesh','merchantfleet'])for(const team of [0,1]){a.G.scen='fleet';const b={list,team,cmd:false,units:[{ships:['explorer4']},{ships:['dhow488','dhow488']}]};assert.equal(a.buildPts(b),320);assert(!a.buildWhy(b));const s=a.musterUnit({list},team,{ships:[['dhow488','A'],['dhow488','B']]}).ships[0];assert.equal(s.turn,180);assert.equal(a.troop(s,s,5),3);assert.equal(a.canBoard(s).length,0);b.units[1].ships.push('dhow488','dhow488');assert.match(a.buildWhy(b),/hooks/);n++}console.log(n)
