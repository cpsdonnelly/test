import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('G newGame say bookText23 boardSpeed23'.split(' '))
a.newGame();const g=a.G
Object.assign(g,{scen:'fleet',phase:'terrain',auto:false,turn:1,ter:{step:'rolling',mode:'random',turn:-1},speed:2,setupSpeed23:8,dice:[{v:4,hit:true},{v:5,hit:true}]})
a.say('The near left square: 4, then 5','Small planet, 11cm across')
assert.equal(g.log[0].logOnly,true);assert.match(a.bookText23(),/near left square: 4, then 5\n4✓  5✓\nSmall planet/)
assert(a.boardSpeed23(g));g.prompt={};assert(!a.boardSpeed23(g));g.prompt=null;g.auto=true;assert(!a.boardSpeed23(g));g.auto=false
g.ter.step='place';g.ter.turn=0;assert(!a.boardSpeed23(g));g.ter.turn=1;assert(a.boardSpeed23(g));g.ter.step='review';assert(!a.boardSpeed23(g))
g.phase='deploy';assert(!a.boardSpeed23(g));assert.equal(g.speed,2)
console.log('Setup log, dice, Watch, placement, prompts, review and speed isolation passed')
