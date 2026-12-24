import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G start586 act586'.split(' '));for(const x of [.15,.94]){Math.random=()=>x;a.start586(7,'');const z=a.G.academy586
 await a.act586('order');assert.equal(z.page,'');console.log(z.detail)
 if(x<.5){await a.act586('fire');console.log(z.report);assert.equal(z.page,'done')}
 else {assert.equal(a.G.ships[0].order,null);await a.act586('again');assert.equal(z.issued1265,false)}}
