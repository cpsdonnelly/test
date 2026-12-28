import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame capacity517 LIMIT_ patrol238 buildPts buildWhy'.split(' '));a.newGame();let g=a.G;Object.assign(g,{scen:'hidden',atk:1,auto:false});for(let n=2;n<=10;n++){let i=g.holds517||6;g.holds517=await a.capacity517(()=>{if(i===n)return true;if(i<n){i++;return false}i--;return 'alt'});assert.equal(g.holds517,n);assert.equal(a.LIMIT_(0),Math.floor(n/2)*100);const b=a.patrol238(0,'gothic');assert(!a.buildWhy(b));console.log(n,a.buildPts(b))}
