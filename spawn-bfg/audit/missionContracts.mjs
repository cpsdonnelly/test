/* What the seeded comparison doesn't cover: identical hulls in different jobs,
   no speculative writes during objective queries and both kinds of early stop. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {sheetStop,goals} from '../sheetGoals.js'
import {scenarioRules} from '../scenarioHooks.js'
const frozen=Object.freeze
const api={alive:s=>!s.dead&&!s.off}
const sheet=n=>({goal:goals[n]})
for(const atk of [0,1]){
 const leader=frozen({team:atk}),ally=frozen({team:atk}),hostage=frozen({team:1-atk,freight683:true})
 const city=frozen({ships:[leader,ally],nua895:leader,mantis895:ally,city895:1})
 assert.equal(sheetStop(sheet(79),city,atk,api),false)
 assert.deepEqual(sheetStop(sheet(79),frozen({...city,safe895:true}),atk,api),{rescued:true})
 assert.deepEqual(sheetStop(sheet(79),frozen({...city,safe895:true,city895:0}),atk,api),{rescued:false})
 const convoy=frozen({ships:[leader,hostage],host703:true})
 assert.deepEqual(sheetStop(sheet(80),convoy,atk,api),{captured:1})
 assert.equal(sheetStop(sheet(80),{...convoy,host703:false},atk,api),undefined)
 const report=scenarioRules({scen:'chance'}).flagResult
 const battle=frozen({ships:[frozen({team:atk,offDef:true})],attacker:atk,crippled:f=>f.crippled})
 assert.equal(report(leader,battle),undefined)
 assert.equal(report({...leader,offDef:true},battle).winner,atk)
 assert.equal(report({...leader,offDef:true,crippled:true},battle).winner,1-atk)
 assert.equal(report({...leader,dead:true},battle).heroic,true)
}
globalThis.bfgBench={}
const a=await loadGame('newGame G crownFleet fleetOf muster prepareCrown'.split(' '))
for(const atk of [0,1]){
 a.newGame()
 const g=Object.assign(a.G,{scen:'fan80111',atk,turn:1,phase:'move',auto:true,mode:0,cmd:[null,null]})
 const fleets=[0,1].map(t=>a.crownFleet(t)),list=fleets[1-atk]
 /* Deliberately place a guns platform before the dock so hull guessing cannot pass. */
 list.units.splice(4,0,{ships:['wplat'],up:[],missionRole:'defence'})
 list.units.push({ships:['lplat'],up:[],missionRole:'defence'})
 const ready=fleets.map(a.fleetOf)
 assert.deepEqual(ready[1-atk].units.slice(-3).map(u=>u.missionRole),['defence','dock','defence'])
 a.muster(ready)
 const posts=g.ships.filter(s=>s.missionRole)
 assert.deepEqual(posts.map(s=>s.missionRole),['defence','dock','defence'])
 assert.ok(posts.every(s=>s.missionRole===s.unit.missionRole))
 a.prepareCrown()
 assert.equal(g.dock1051,posts[1])
 assert.equal(g.dock1051.pts,90)
 assert.ok(!posts[0].dock1051)
}
console.log('Both seats: roles, rescue, hostages, flagship outcomes match their contracts')

/* Exercise the human path missing from AI-only replays, up to the second field. */
{
 const {dock}=await import('../docks.js')
 const {showFieldSites}=await loadGame(['showFieldSites'])
 const stars=new Set(),g={atk:0},placed=[]
 const original={spawn:globalThis.spawn,destroy:globalThis.destroy}
 const stop=Symbol('end of field phase')
 try{
  globalThis.spawn=tag=>{stars.add(tag);return tag}
  globalThis.destroy=tag=>assert(stars.delete(tag))
  Object.defineProperty(g,'units',{get(){throw stop}})
  const result=dock.setup(g,{
   rollSun:async()=>{},makePiece:kind=>({kind}),isAI:()=>false,say(){},showFieldSites,
   addPiece(p,x,z){
    if(p.kind==='planet')return p
    assert.equal(stars.size,0)
    placed.push([x,z]);g.terrain.push({...p,x,z})

   }
  }).catch(e=>e)
  await Promise.resolve()
  assert.equal(stars.size,4)
  const star=[...stars][0]
  assert.equal(star.text,'✧')
  g.dockTap([0,0])
  assert.equal(stars.size,4)
  assert.equal(placed.length,0)
  g.dockTap([star.at[1],star.at[3]])
  await Promise.resolve();await Promise.resolve()
  assert.equal(stars.size,3)
  g.dockTap([5,0])
  assert.equal(await result,stop)
  assert.equal(g.dockTap,null)
  assert.equal(stars.size,0)
  assert.deepEqual(placed,[[star.at[1],star.at[3]],[5,0]])
  console.log('Dock taps: invalid, gold site, free site; markers released')
 }finally{Object.assign(globalThis,original)}
}

// Rifts are lethal to the objective ship only; a proper gate transit still decides by escape.
import {riftDestroys,sheetResult} from '../sheetGoals.js'
for(const atk of [0,1]){
 const q=sheet(102), s={team:atk,runner882:true,off:true,lost:true,hp:13}
 const g={ships:[s],soul882:s}
 assert.equal(riftDestroys(q,s),true)
 assert.equal(riftDestroys(q,{team:atk}),false)
 assert.equal(riftDestroys(undefined,s),false)
 assert.equal(sheetStop(q,g,atk,api),true)
 assert.equal(sheetResult(q,g,atk,0,null,api),1-atk)
 Object.assign(s,{lost:false,escaped:true})
 assert.equal(sheetResult(q,g,atk,0,null,api),atk)
}
