import {loadGame} from './loadgame.mjs'
import {gates586} from '../academy586.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G start586 act586 tap586'.split(' '));a.start586(1,'');for(const p of gates586){a.tap586(p);let h=a.G.head.path;console.log(h.x,h.z,h.len,h.yaw,h.valid);await a.act586('fly')};assert.equal(a.G.academy586.page,'done')
a.start586(2,'');a.tap586([.1,0]);await a.act586('fly');assert.equal(a.G.academy586.page,'done');console.log('port 30cm passed')
