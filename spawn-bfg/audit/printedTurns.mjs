/* Rulebook missions run for the number of turns XR prints. Only missions without one use our ten. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {currentRules} from '../learned/rules-epoch.mjs'
const a=await loadGame(['maxTurns'],{simulation:true})
const turns=(scen,more={})=>{a.setup({scen,atk:0,auto:true,ships:[],units:[],turn:1,mode:0,limit112:undefined,...more});return a.maxTurns()}
const printed={clash:8,chance:6,raid:8,blockade:6,daemon131:6,rear:8,docks:8,alien135:8}
for(const [k,n] of Object.entries(printed)){
 assert.equal(turns(k),n,k);assert.equal(turns(k,{limit112:12}),12,k+' keeps a chosen limit');assert.equal(turns(k,{limit112:0}),Infinity)
 const rec=max=>({rules:251,scen:k,vp:[9,1],result:'SEAT0 WINS',caps:[1000,1000],snaps:[{turn:3,max,ships:[]}]})
 assert(!currentRules(rec(10),252)&&currentRules(rec(n),252),k+' old games')
}
for(const k of ['fleet','ambush','purge','domination','gauntlet'])assert.equal(turns(k),10,k)
assert.equal(turns('raid',{mode:1}),5)
console.log('printed turn lengths are used')
process.exit()
