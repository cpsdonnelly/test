/* Task 0. Check both directions of dispatch, including inherited sheet recipes. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {setupByCode} from '../sheetSetup.js'
import {fan678} from '../fan678.js'
import {scenarioRules} from '../scenarioHooks.js'
const fields={fleetSeats:'FLEET_SEATS',beforeFormation:'BEFORE_FORMATION',afterDraft:'AFTER_DRAFT',
 beforePlacement:'BEFORE_PLACEMENT',beforeRoll:'BEFORE_ROLL',nextPlacement:'NEXT_PLACEMENT',
 afterPlacement:'AFTER_PLACEMENT',afterInitiative:'AFTER_INITIATIVE',extraVP:'EXTRA_VP',finalReport:'FINAL_REPORT'}
globalThis.bfgBench={}
const api=await loadGame([...Object.values(fields),'newGame','G','nextDeployTeam','missionPlan','vp'],{simulation:true})
const affected=new Set()
let count=0
for(const [key,table] of Object.entries(fields)){
 const actions=api[table],unused=new Set(Object.keys(actions))
 for(const [code,recipe] of Object.entries(setupByCode)){
  const action=recipe[key];if(!action)continue
  const scen='fan'+code
  assert.equal(fan678[scen]?.fan?.setup?.[key],action,scen+' lost '+key)
  assert(Object.hasOwn(actions,action),scen+' unknown '+key+': '+action)
  const step=actions[action]
  assert.equal(typeof (key==='finalReport'?step.line:step),'function',scen+' '+key)
  unused.delete(action);affected.add(scen);count++
 }
 assert.deepEqual([...unused],[],table+' unclaimed')
}
for(const atk of [0,1]){
 api.newGame();const g=api.G,def=1-atk
 Object.assign(g,{atk,scen:'fan80211',auto:true,units:[],ships:[],terrain:[],dep:{turn:atk}})
 const unit=(team,o={})=>({team,ships:[],...o}),a=unit(atk),d=unit(def)
 function next(code,units,first=def){g.scen='fan'+code;return api.nextDeployTeam(api.missionPlan(),units,first)}
 assert.equal(next('80211',[a,unit(def,{ships:[{demi499:true}]})]),def)
 assert.equal(next('80211',[d,a]),atk)
 assert.equal(next('90153',[a,d]),def)
 assert.equal(next('90153',[a,unit(def,{marked:true})]),atk)
 assert.equal(next('40206',[a,d]),def)
 assert.equal(next('40206',[unit(atk,{jaw:'B'}),d]),atk)
 assert.equal(next('90011',[d,a]),def);assert.equal(next('90011',[a]),atk)
 assert.equal(next('90165',[a,d]),def);g.webGate={keeper:def};assert.equal(next('90165',[a,d]),atk)
 g.webGate=null;g.scen='fan90403';g.abhor={by:atk,end:'towed'}
 assert.equal(api.vp(atk),500);assert.equal(api.vp(def),0)
 assert.equal(api.vp(atk,true),500)
 g.scen='fleet';assert.equal(api.vp(atk),0,'wreck points cannot leak to a different sheet')
 assert.equal(api.FINAL_REPORT.prototype.winner({mine:500,theirs:500}),null)
 assert.equal(api.FINAL_REPORT.centris.winner({mine:400,theirs:500}),1)
}
assert(scenarioRules({scen:'snake'}).flagshipHunt)
assert(scenarioRules({scen:'conquest'}).orbitControl)
console.log(`${count} dispatches on ${affected.size} sheets; placement and VP assertions passed`)
process.exit(0)
