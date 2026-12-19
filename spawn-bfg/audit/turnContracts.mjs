import assert from 'node:assert/strict'
import {entryPlan,beforeService,afterClearance} from '../turnRules.js'
import {bringReserves} from '../reserveEntry.js'
import {scenarioRules} from '../scenarioHooks.js'
import {setupByCode} from '../sheetSetup.js'
import {dock} from '../docks.js'
const cases={
 bait:'trap',rear:'trap',parol132:'trap',fan20111:'trap',fan60203:'wave',fan10256:'flank',
 alien135:[null,'wing'],surprise136:[null,'alert'],pelu:['orkWave',null],fan50202:[null,'return'],
 fan70501:[null,'alert'],fan70506:[null,'alert'],fan10073:[null,'alert'],
 docks:'orbital',spaceport:'orbital',fan70211:null
}
for(const atk of [0,1])for(const team of [0,1]){
 for(const [scen,value] of Object.entries(cases)){
  const g={scen,ships:[]},sheet=setupByCode[scen.slice(3)]??{}
  const plan=entryPlan(g,team,atk,scenarioRules(g),sheet,false)
  assert.equal(plan.action??null,Array.isArray(value)?value[+(team!==atk)]:value,scen)
  assert.equal(plan.optional,value==='trap')
 }
 const choose=(extra,sheet={},patrol=false)=>entryPlan({ships:[],...extra},team,atk,{},sheet,patrol)
 const defending=team!==atk
 assert.equal(choose({contacts71:[],pk:true,iy:true}).action,defending?'gate':'killer')
 assert.equal(choose({contacts71:[]},{},true).action,defending?'alert':'contact')
 for(const cls of ['city496','security489','dormant490','nest494']){
  const plan=choose({ships:[{cls}]})
  assert.equal(plan.orbital,defending);assert.equal(plan.action,'orbital')
 }
 assert.deepEqual(beforeService(setupByCode['60003'],defending),defending?['sol','feed']:['sol'])
 for(const code of ['30201','60002','60203','90026','90145'])assert.deepEqual(beforeService(setupByCode[code],defending),['sol'])
 for(const code of ['10025','10029'])assert.equal(afterClearance(setupByCode[code]),'orbit')
 const waiting=[{reserve:true,pts:20},{reserve:true,pts:70}],g={turn:2},tried=[]
 const answers=[true,'alt',false]
 await bringReserves(g,team,{
  reserves:()=>waiting.filter(u=>u.reserve),isAI:()=>false,ask:async()=>answers.shift(),
  aiPlace:([u])=>{tried.push([u.pts,g.reinf.edge]);return u.pts===20},
  say(){},sleep(){},winName:()=>'',play(){}
 })
 assert.deepEqual(tried,[[70,2],[20,1]])
 assert.equal(g.reinf,null);assert.deepEqual(waiting.map(u=>u.reserve),[false,true])
}
for(const [speed,target] of [[15,5],[20,5],[21,4],[29,4],[30,3]])for(const misses of [0,1,2,3,10]){
 assert.equal(dock.need({ships:[{speed:40},{speed}],dockFails:misses}),Math.max(1,target-Math.floor(misses/2)))
}
console.log('Entry precedence, choice, blocked reserves, dock retries and mission settlement passed')
