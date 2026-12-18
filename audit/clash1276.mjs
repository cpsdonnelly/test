import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G worlds507 planet504 muster fleetOf buildPts'.split(' '))
for(const d of [0,1])for(const auto of [true,false])for(const size of ['small','medium','large']){
 a.newGame();const g=Object.assign(a.G,{scen:'clash',auto,owner507:d,atk:1-d});const bs=['lunar','carnage'].map((cls,team)=>({team,list:team?'incursion':'gothic',cmd:false,units:Array.from({length:3},()=>({ships:[cls],up:[]}))}));assert.deepEqual(bs.map(a.buildPts),[540,540]);a.muster(bs.map(a.fleetOf));const p={kind:'planet',x:-5,z:2,size,r:1,well:2};g.terrain=[p];const fail=()=>assert.fail('defence budget rolled or offered');const ledger=await a.worlds507([p,p],d,540,fail,fail);await a.planet504(p,540,false,fail,fail,d);assert.equal(ledger.bank,0);assert.equal(g.ships.length,6);assert.equal(g.units.length,6);assert(!g.defPts);assert.equal(g.terrain.length,1)
}console.log('12 Clash deployments: 540 each, no support rolls or purchases')
