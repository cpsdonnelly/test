import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame('G newGame muster raceFleet1061 fleetOf deploy1061 LO assaults win1061 buildPts'.split(' '))
for(const atk of [0,1])for(const goal of [6,10,15]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan60016',turn:1,atk,actor:atk,auto:true,goal1061:goal,phase:'move'}),bs=[0,1].map(a.raceFleet1061);a.muster(bs.map(a.fleetOf));a.deploy1061();assert.deepEqual(bs.map(q=>a.buildPts(q)),[555,555]);assert.equal(a.win1061(),null)
 for(const s of g.ships){assert(Math.abs(Math.hypot(s.x,s.z)-8)<.0001);if(s.team===atk)assert(!s.transport);for(const t of g.ships)if(s!==t)assert(Math.hypot(t.x-s.x,t.z-s.z)>=t.base+s.base)}
 for(const t of [atk,1-atk]){const s=g.ships.find(q=>q.team===t&&(t===atk?!q.escort:q.transport));Object.assign(s,{low:true,x:a.LO.x1-2,z:t?1:-1});await a.assaults(t);assert.equal(g.race1061[t],2)}assert.equal(a.win1061(),null);await a.assaults(1-atk);assert.equal(a.win1061(),1-atk);console.log(atk,goal,bs.map(q=>a.buildPts(q)),g.race1061)
}
