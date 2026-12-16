import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G start586 act586'.split(' '));for(const want of [true,false]){a.start586(8,'');const run=a.act586('incoming');for(let i=0;i<1000&&!a.G.prompt;i++)await Promise.resolve();assert(a.G.prompt?.braceTarget);a.G.prompt.res(want);await run;console.log(a.G.academy586.report);assert.equal(!!a.G.academy586.attempt,want)}
