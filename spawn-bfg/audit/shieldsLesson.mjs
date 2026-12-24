// Lesson 4: two ships fire once each at one target; the drill ends either way.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G start586 act586'.split(' '))
let won=0
for(let i=0;i<60;i++){a.start586(4,'');const z=a.G.academy586;for(let j=0;j<2&&!z.page;j++)await a.act586('fire');assert.equal(z.page,'done');if(!z.repeat)won++}
console.log('hull reached in',won,'of 60');assert(won>15)
