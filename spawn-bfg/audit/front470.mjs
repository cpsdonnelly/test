// Staged campaign outcomes. Expose only the rules this check exercises.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G LISTS settle91 briefing375 targets91'.split(' '));a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let count=0
for(const atk of [0,1])for(const scen of ['fleet','raid'])for(const result of ['VICTORY','DEFEAT','DRAW'])for(const list of Object.keys(a.LISTS)){
 Object.assign(g,{atk,scen,result,service:list,raider91:null,second66:null,hunt314:null,target278:null});const r={own:[0],rivals66:[6],war91:{games:0},hulls:{}};g.dest=a.briefing375(r,{},null,atk).dest;assert(a.targets91(atk?r.rivals66:r.own).includes(g.dest));a.settle91(r);assert.equal(r.own.length,1+Number(!atk&&result==='VICTORY'&&scen==='fleet'));assert.equal(r.rivals66.length,1+Number(atk&&result==='DEFEAT'&&scen==='fleet'));assert.equal(r.war91.games,1);count++
}console.log(count,'sandbox outcomes, only victorious attackers advance')
