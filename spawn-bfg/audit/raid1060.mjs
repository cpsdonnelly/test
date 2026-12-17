import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame roll1060 pack1060 buildPts buildWhy fleetOf muster crew1060 LISTKEY LIMIT_'.split(' '))
const errors=[]
for(let die=1;die<=6;die++)for(const atk of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan50021',phase:'setup',auto:true,atk});const key=await a.roll1060(()=>die);assert.equal(key,['blockade','surprise136','raid','convoy','convoy','assault'][die-1]);assert(a.LISTKEY().startsWith('fan50021:'));const bs=[0,1].map(a.pack1060);for(const b of bs){const why=a.buildWhy(b);if(why||!b.units.length||a.buildPts(b)>a.LIMIT_(b.team))errors.push([die,atk,b.team,b.list,a.buildPts(b),why])}a.muster(bs.map(a.fleetOf));assert(g.practice385&&g.ships.length);assert.equal(bs[atk].list,'wolf509');assert.equal(bs[1-atk].list,'gothic');for(const u of g.units.filter(u=>u.team===atk)){a.crew1060(u,()=>die);for(const s of u.ships)if(!s.cmd&&!s.elite333&&!s.transport&&!s.fixed&&!s.defence)assert.equal(s.ld,[6,6,7,7,8,8][die-1])}
}
console.log('12 raid rolls and rosters',errors);assert(!errors.length)
