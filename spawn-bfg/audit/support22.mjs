// Defensive Ring and Destroy the Docks field the printed system ships for every list; only Necrons (Dirge) and Tyranids (none) differ.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','LISTS','ringSetup','systemShips'])
const printed=['Defender','Commander','Enforcer','dmon']
for(const [list,l] of Object.entries(a.LISTS)){
 a.newGame();const g=a.G
 Object.assign(g,{scen:'fan50116',atk:1,auto:true,turn:1,phase:'deploy',terrain:[],ships:[],units:[],fleets:[{list},{list:'gothic'}],cmd:[null,null]})
 // station, then one roll each for the Defender cruiser, the Monitor and the Enforcer cruiser
 const rolls=[5,4,1,1,5,4,3];await a.ringSetup(()=>rolls.shift())
 const got=g.ships.filter(s=>s.system||s.cls==='dirge'||printed.includes(s.cls)).map(s=>s.cls),own=g.ships.filter(s=>s.team===0).map(s=>s.cls)
 if(l.fac==='tyranids')assert.deepEqual(own,['nest494'])
 else if(l.fac==='necrons')assert(got.length&&got.every(c=>c==='dirge'))
 else assert.deepEqual(got,['Defender','dmon','Enforcer'],list)
}
console.log('support22 pass',Object.keys(a.LISTS).length,'lists')
