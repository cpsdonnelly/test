import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {buttonLaunch23,toggleLaunch23} from '../controls181.js'
const a=await loadGame('G newGame musterUnit click heldAim23 directLaunch'.split(' '))
Object.assign(globalThis,{pointer:{touch:true},bfgBench:{}})
a.newGame();const g=a.G
Object.assign(g,{scen:'fleet',auto:false,turn:3,phase:'shoot',actor:0,busy:false,sel:0,aim:'torp',atk:0,fleets:[{list:'gothic'},{list:'incursion'}]})
const u=a.musterUnit(g.fleets[0],0,{name:'Lead',ships:[['lunar','Lead']]});u.placed=true
const s=u.ships[0];Object.assign(s,{off:false,x:0,z:1,yaw:0})
assert(buttonLaunch23());for(const p of [[0,-1],[.5,-1],[-.6,-1]]){a.click(p);assert.deepEqual(a.heldAim23.point,p);assert.equal(g.salvos.length,0);assert(s.weapons.find(w=>w.torp).loaded)}
await a.directLaunch(s,a.heldAim23.point);assert.equal(g.salvos.length,1)
pointer.touch=false;assert(!buttonLaunch23());toggleLaunch23();assert(buttonLaunch23());pointer.touch=true;toggleLaunch23();assert(!buttonLaunch23());pointer.touch=false;assert(buttonLaunch23())
console.log('Tap, retarget twice, confirm once, and independent input choices passed')
