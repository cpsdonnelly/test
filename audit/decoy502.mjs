import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame musterUnit turrets236 applyHits CLASSES POINTS'.split(' '));a.newGame();for(const team of [0,1]){const s=a.musterUnit({list:'gothic'},team,{ships:[['decoy502','Pilgrim']]}).ships[0];Object.assign(s,{off:false,x:0,z:0});a.G.blasts=[];for(const n of [1,2]){a.applyHits(s,1,{shields:true,from:{team:1-team,x:1,z:0}});assert.equal(a.turrets236(s),n)}}console.log('two teams pass');await Bun.write('/tmp/current471',JSON.stringify([a.CLASSES,a.POINTS]))
