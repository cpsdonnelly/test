import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G start586 act586'.split(' '));for(const x of [.15,.94]){Math.random=()=>x;a.start586(7,'');for(let j=0;j<2;j++)await a.act586('order');const z=a.G.academy586;console.log(z.report);assert.equal(z.page,'done')}
