import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G musterUnit beginSheetTable missionPlan over afterTurn'.split(' '));a.newGame();const g=a.G;Object.assign(g,{scen:'fan80102',mode:0,turn:1,first:0,atk:0,phase:'enemy',auto:false,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null],fleets:[]})
for(const i of [0,1]){const f={team:i,list:'gothic',units:[{name:'Trial',ships:[['lunar','Trial']]}]};g.fleets.push(f);a.musterUnit(f,i,f.units[0])}
await a.beginSheetTable(a.missionPlan(),{});assert.equal(g.ships.length,1);assert(g.rocks1048.length>=2);assert(!a.over());console.log('solo start',g.phase,g.rocks1048.length)
for(let i=2;i<=6;i++){g.rocks1048=[];await a.afterTurn(0);assert.equal(g.turn,i);assert.equal(g.phase,'move')}
g.drillKills=1;await a.afterTurn(0);assert.equal(g.phase,'over');console.log('scripted turn transitions',g.result)
