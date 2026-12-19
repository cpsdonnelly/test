import {loadGame} from './loadgame.mjs'
import {fallingFleet,fallingPositions} from '../darkness1380.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf vp missionPlan PRESETS bayN'.split(' '))
for(const atk of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan40101',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 assert(a.missionPlan().noWithdrawal);a.muster([0,1].map(t=>a.fleetOf(fallingFleet(t,atk))))
 const rows=fallingPositions(g,atk);assert.equal(rows.length,4);for(const r of rows)for(const {s,x,z} of r.spots)Object.assign(s,{x,z,off:false})
 const m=g.ships.find(s=>s.boardingPrize),c=g.ships.find(s=>s.cls==='veil5');assert.equal(m.ld,8);assert.equal(m.speed,20);assert.equal(m.turn,45);assert.equal(a.bayN(m),2);assert.deepEqual(a.PRESETS(2,m),[['F','F']]);assert(g.ships.filter(s=>s.cls==='castellan').every(s=>s.speed===20&&s.weapons[0].arcs.length===3&&s.weapons[0].fp===3));assert.deepEqual([c.hp,c.turrets,c.speed,c.weapons[1].lance],[4,0,40,2]);const totals=[0,1].map(t=>g.units.reduce((v,u)=>v+(u.team===t?u.pts:0),0));console.log(atk,totals,c.pts);assert.equal(...totals)
 Object.assign(m,{dead:true,hp:0,hulk:'drifting'});let v=a.vp(1-atk);m.boardedHulk=true;console.log(v,a.vp(1-atk));assert.equal(a.vp(1-atk),2*v);assert(v>0)
}

let seed=27;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const sim=await loadGame(['newGame','G','scenarioPhase'],{simulation:true})
for(const seat of [0,1]){
 const bench=globalThis.bfgBench={scen:'fan40101',resetClock:true,seatLabels:['SEAT0','SEAT1'],left:1,skipDraft:true}
 globalThis.bfgAtk=seat;globalThis.bfgMind=['heur','heur'];globalThis.bfgSnap=()=>assert(sim.G.turn<45)
 sim.newGame();await sim.scenarioPhase();await new Promise(r=>setTimeout(r,0));assert(bench.done);assert.equal(sim.G.scen,'fan40101');assert(sim.G.ships.some(s=>s.cls==='veil5'));assert.equal(sim.G.ships.filter(s=>s.cls==='castellan').length,3);console.log('ambush',seat,sim.G.turn,sim.G.result)
}
