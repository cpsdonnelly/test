import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('newGame G watch528 target528 canOrder'.split(' '));globalThis.bfgBench={};for(let d of [0,1]){a.newGame();Object.assign(a.G,{fleets:[{list:'incursion'},{list:'incursion'}],units:[],ships:[],scen:'surprise136',atk:1-d});let s=a.watch528(d);assert(s.standby136&&!a.canOrder(s));assert(!a.target528());assert.equal(s.faction,'chaos');s.hp=7;assert(a.target528())}console.log('both standby targets')
