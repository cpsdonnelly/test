import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','orbitalMine','mineVP514']);a.newGame();let g=a.G;g.mines=[];g.atk=1;for(let i of [0,1]){a.orbitalMine(i,1,1,'orbmine',true);assert.equal(a.mineVP514(1-i),0);g.mines.pop();assert.equal(a.mineVP514(1-i),5)}console.log('both owners')
