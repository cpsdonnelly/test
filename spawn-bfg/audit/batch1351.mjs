import {loadGame} from './loadgame.mjs'
import {fan678,outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','ended1351','maxTurns','over']);const c=fan678.fan50202
for(const atk of [0,1]){
a.newGame();const g=a.G,r={team:atk},d={team:1-atk};Object.assign(g,{scen:'fan50202',atk,phase:'move',turn:11,limit112:c.turns,ships:[r,d]});assert.equal(a.maxTurns(),Infinity);assert(!a.over());d.dead=true;assert(a.ended1351());const reserve={team:d.team,off:true,unit:{reserve:true}};g.ships.push(reserve);assert(!a.ended1351());r.disengaged=true;assert(a.ended1351());r.disengaged=false;r.hulk=true;assert(a.ended1351());r.hulk=false;r.dead=true;assert(a.ended1351());for(const diff of [-1,0,1])assert.equal(outcome680(c.fan,g.ships,atk,11,diff),diff===0?null:diff>0?0:1)
}
console.log('Both seats: turn 11 continues; reserve, wipe, exit, hulk and 1-point margins passed')
