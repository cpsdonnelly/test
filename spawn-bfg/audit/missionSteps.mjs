/* Task 0. Check both directions of dispatch, including inherited sheet recipes. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {setupByCode} from '../sheetSetup.js'
import {fan678} from '../fan678.js'
import {scenarioRules} from '../scenarioHooks.js'
const fields={fleetSeats:'FLEET_SEATS',beforeFormation:'BEFORE_FORMATION',afterDraft:'AFTER_DRAFT',
 firstPlacement:'FIRST_PLACEMENT',placementOverride:'PLACEMENT_OVERRIDE',placementStep:'PLACEMENT_STEP',
 placementHint:'PLACEMENT_HINT',initiative:'INITIATIVE_ROLL',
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
 g.scen='fan80211';assert.equal(api.PLACEMENT_OVERRIDE[api.missionPlan().placementOverride](),def)
 for(const [code,dice,top] of [['10053',[5,2],'top829'],['10093',[1,3],'top965'],['80106',[5,2],null]]){
  g.scen='fan'+code;const pick=api.FIRST_PLACEMENT[api.missionPlan().firstPlacement]
  for(const [l,r] of [dice,[...dice].reverse()]){
   const winner=l>r?0:1;assert.equal(await pick(l,r),winner);if(top)assert.equal(g[top],winner)
  }
 }
 g.scen='fan80201';g.dep.edge=atk;await api.PLACEMENT_STEP[api.missionPlan().placementStep]();assert.equal(g.siegeEdge,atk)
 g.scen='fan60101';g.alurmenLeft=atk;await api.PLACEMENT_STEP[api.missionPlan().placementStep]();assert.equal(g.alurmenLeft,atk)
 g.scen='fan80101';g.holdLeft=!!atk;await api.PLACEMENT_STEP[api.missionPlan().placementStep]();assert.equal(g.holdLeft,!!atk)
 g.scen='fan10002';g.plans728=['Picket','Convoy'];api.PLACEMENT_HINT[api.missionPlan().placementHint]({name:'Wing'});assert.match(g.log[0].line,/Picket · Wing/)
 g.scen='fan50202';api.PLACEMENT_HINT[api.missionPlan().placementHint]({name:'Wing'});assert.match(g.log[0].sub,atk?/clear planet/:/South corners/)
 const rand=Math.random
 try{
  for(let face=1;face<=6;face++){
   Math.random=()=>(face-.5)/6
   g.scen='fan30011';await api.INITIATIVE_ROLL[api.missionPlan().initiative]();assert.equal(g.first,face===1?def:atk)
   g.scen='fan60201';g.cmd=[{ld:8},{ld:8}];await api.INITIATIVE_ROLL[api.missionPlan().initiative]();assert.equal(g.first,2*face<=8?atk:def)
  }
 }finally{Math.random=rand}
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
