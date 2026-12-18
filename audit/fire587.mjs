import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G start586 act586 tap586'.split(' '));for(const n of [3,4,5]){a.start586(n,'');let x=a.G.academy586;for(let j=0;j<40&&!x.page;j++)await a.act586('fire');console.log(n,x.page,x.hits,x.detail);assert.equal(x.page,'done')}
