import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {sheetTotal} from '../sheetPoints.js'
import {fractionVP,scoreHull79} from '../victory.js'
globalThis.bfgBench={}
const a=await loadGame(['G','SC','newGame','crossesExit','deployBearingStep','shipPts','hurt'])
for(const team of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan30006',atk:team,dep:{},setup:false})
 const s={team,pts:200,hp:8,maxHp:8},u={team:1-team,ships:[{}]}
 assert.equal(a.deployBearingStep(u),5)
 assert.equal(a.deployBearingStep({...u,team}),0)
 for(const [pts,ok] of [[[[0,0],[0,-7]],true],[[[0,0],[0,7]],false],[[[8,-5],[11,-7]],false],[[[8,-5],[10,-8]],true],[[[8,-5],[10,-5.99]],false],[[[8,-5],[10,-5],[10,-7]],false]]){
 const p={pts,x:pts.at(-1)[0],z:pts.at(-1)[1],off:true}
 assert.equal(a.crossesExit(s,p),ok);assert.equal(a.crossesExit({...s,team:1-team},p),false)
 }
 s.disengaged=true;g.ships=[s];const score=()=>sheetTotal(g,a.SC().fan.awards,team,team,1-team,0,{shipPts:a.shipPts,hurt:a.hurt,fractionVP})
 s.escaped=false;assert.equal(score(),0);s.escaped=true;assert.equal(score(),100);assert.equal(scoreHull79(200,false,false,true),20)
 s.hp=4;assert.equal(score(),50);assert.equal(scoreHull79(200,false,true,true),50);s.dead=true;assert.equal(score(),0)
}
console.log('both seats: headings, first crossing, award and disengagement values passed')
