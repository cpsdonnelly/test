import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G start586 act586 tap586'.split(' '));for(const target of [[-1,0],[-1,2]]){a.start586(6,'');await a.act586('arm1264');a.tap586(target);await a.act586('torps');const x=a.G.academy586;console.log(x.report);assert.equal(x.page,'done');assert.equal(!!x.pd,!target[1])}
