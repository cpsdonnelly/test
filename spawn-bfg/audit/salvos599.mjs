import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['sharpFleet','G','newGame']);a.newGame();const u={};a.G.ships=[2,2,7,6].map((torp,i)=>({team:i===3?1:0,pts:i===3?1000:500,unit:i<2?u:{},weapons:[{torp,bays:i===0?3:0}]}));a.G.mines=[{team:1},{team:1}];const f=a.sharpFleet(0),g=a.sharpFleet(1);for(const [k,v] of Object.entries({salv:4/6,esalv:1/6,tors:11/45,bays:3/18,mine:0,emine:2/6})){assert(Math.abs(f[k]-v)<1e-6);assert.equal(g[k.startsWith('e')?k.slice(1):'e'+k],f[k])}console.log('both perspectives passed')
