import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {guidusGroups,guidusManifest,slotContact,cacheCount,prototypeHulls} from '../rules.js'
import {setupByCode} from '../sheetSetup.js'
import {fan678} from '../fan678.js'
globalThis.bfgBench={}
const a=await loadGame('newGame G HW HD graph1056 resume1056 missionPlan musterUnit'.split(' '))
a.newGame()
const live=a.G,hw=a.HW,hd=a.HD
Object.assign(live,{scen:'fan90026',turn:2})
const g={scen:'fleet',turn:1,ships:[],units:[],terrain:[],blasts:[],waves:[],salvos:[],atk:1}
assert.equal(a.graph1056(g),'')
assert.match(a.graph1056(live),/Hiveship/)
for(const [code,reason] of Object.entries({70141:/search belt/,80506:/Attalid/,30511:/transports/,30202:/runner/,70211:/contact arrival/,10416:/generator planet/,70011:/caches/,40005:/relay/,90061:/relay/,90026:/Hiveship/})){
 const x={...g,scen:'fan'+code};assert.match(a.graph1056(x),reason);assert.throws(()=>a.resume1056(x,9,6),reason)
 assert.equal(a.G,live);assert.equal(a.HW,hw);assert.equal(a.HD,hd)
}
const u=a.musterUnit({list:'gothic',team:0,units:[]},0,{name:'Probe',ships:[['lunar','Test']]})
const s=u.ships[0];Object.assign(s,{off:false,x:4,z:1,yaw:0});Object.assign(g,{ships:[s],units:[u]})
assert.throws(()=>a.resume1056(g,3,2),/hulls and positions/)
a.resume1056(g,5,2);assert.equal(a.G,live);assert.equal(a.HW,hw);assert.equal(a.HD,hd)
const wave={x:1,z:1,sq:['F'],parts:[{at:[1,1,0,1]}],team:0,orders:[{role:'F',n:1,dest:{ship:s}}]}
g.waves=[wave];a.resume1056(g,5,2);wave.orders[0].dest.ship={...s};assert.throws(()=>a.resume1056(g,5,2),/split flight/)
wave.orders=[];wave.parts=[];assert.throws(()=>a.resume1056(g,5,2),/flight markers/)
assert.deepEqual(guidusGroups.map(g=>g.count),[3,3,5,2,4]);assert.equal(guidusManifest().length,17)
assert.equal(cacheCount,16);assert.deepEqual(slotContact.rows,[-3,-1,1,3]);assert.equal(prototypeHulls[0],'dauntless')
const select=(test)=>Object.keys(fan678).filter(key=>test(a.missionPlan({scen:key}),fan678[key].fan)).map(key=>key.slice(3)).sort()
for(const [test,codes] of [[p=>p.driftingEscorts,'30201 60002 60003 60203 90026 90145'],[p=>p.fleet==='siege','60202 60502 60503'],[p=>p.cacheHunt,'70011'],[p=>p.transports,'40006 40111'],[(_,r)=>r.contacts685,'40006 40007 40008'],[(_,r)=>r.contacts685&&r.n!==41,'40006 40007'],[p=>p.landingCraft,'60211'],[p=>p.guardFlag,'10021'],[p=>p.visions,'90104'],[p=>p.fleet==='slot','40005 90061']])assert.deepEqual(select(test),codes.split(' '))
for(const [code,plan] of Object.entries(setupByCode))assert.equal(a.missionPlan({scen:'fan'+code}),plan,code)
console.log('Candidate table isolation, saved references, manifest and mission selectors passed')
