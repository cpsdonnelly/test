import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame('G newGame musterUnit pack385 unpack385 hullLoss hullTrack settleAA'.split(' '));let count=0
for(const mode of [0,1,2,3])for(const actor of [0,1])for(const loss of [1,2,4,6]){
 a.newGame();const g=Object.assign(a.G,{scen:'fleet',mode,actor,turn:2,phase:'shoot',terrain:[],ships:[],units:[],auto:true,cmd:[null,null],fleets:[],blasts:[],pending:mode?new Map():null});for(const team of [0,1]){const cls=team?'murder':'lunar',f={list:team?'incursion':'gothic',units:[]};g.fleets.push(f);const u=a.musterUnit(f,team,{ships:[[cls,cls]]});Object.assign(u.ships[0],{off:false,x:team?3:-3,z:0})}
 a.hullLoss(g.ships[actor],loss);const copy=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]);Object.assign(g,copy);const t=g.ships[actor];assert.equal(t.hp,mode?8:8-loss);assert.equal(a.hullTrack(t).split('☒').length-1,mode?loss:0);if(mode)await a.settleAA();assert.equal(t.hp,8-loss);assert.equal(g.ships[1-actor].hp,8);count++
}console.log(count,'serialized damage states and settlements')
