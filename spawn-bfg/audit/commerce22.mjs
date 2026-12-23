import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {sheetTotal} from '../sheetPoints.js'
import {sheetStop} from '../sheetGoals.js'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','SC','crossesExit'])
for(const t of [0,1]){
 a.newGame();const d=1-t,s={team:d,freight683:true},e={team:t},g=Object.assign(a.G,{scen:'fan40202',atk:t,ships:[s,e,{team:d,dead:true},{...s,dead:true},{...s,escaped:true,off:true}]})
 const r=a.SC().fan;assert(a.SC().defFirst);assert(a.SC().atkFirst)
 for(const [z,ok] of [[3,true],[-3,true],[3.1,false],[-4,false]])assert.equal(a.crossesExit(s,{pts:[[8,z],[10,z]]}),ok)
 const score=k=>sheetTotal(g,r.awards,k,t,d,60,{}),stop=()=>sheetStop(r,g,t,{alive:q=>!q.dead&&!q.off})
 assert.equal(score(t),100);assert.equal(score(d),160);assert(!stop());e.dead=true;assert(stop());assert.equal(score(d),260)
}
console.log('both seats passed')
import {commerceSetup,commerceWave,tradeEdges} from '../reserveEntry.js'
for(const atk of [0,1]){
 const units=[atk,atk,atk,1-atk,1-atk].map(team=>({team,ships:[{team}]}));units[4].ships[0].freight683=true
 const g={units,turn:1,ships:units.flatMap(u=>u.ships)}
 const api={isAI:()=>false,ask:async p=>p.yes==='TURN 2',alive:s=>!s.off,place:async(u,edges)=>{u.placed=true;u.ships[0].off=false}}
 await commerceSetup(g,atk,api);assert(!units[4].reserve);assert(units[3].reserve)
 await commerceWave(g,atk,api);assert(units[2].placed);assert(units[0].reserve);assert(units[3].reserve)
 g.turn++;api.ask=async()=>true;await commerceWave(g,atk,api);assert(!units.some(u=>u.reserve))
 for(let i=1;i<=7;i++){let e=tradeEdges(i,true);assert.equal(e.length,i===1?3:2);assert.equal(e[0].x0,Math.max(-9,9-3*i))}
}
console.log('entry windows and player decisions passed')
import {leaderRoom,convoyRanks} from '../reserveEntry.js'
for(const team of [0,1]){
 const make=pts=>({team,pts,ships:[{}]})
 const front=make(100),wing=make(200),main=make(400),rear=make(200),cargo=make(0),enemy=make(1000)
 const units=[front,wing,main,rear,cargo,enemy]
 enemy.team=1-team;rear.reserve=true;cargo.ships[0].freight683=true
 front.placed=true;front.ships[0].x=-5
 assert(leaderRoom(units,wing));assert(!leaderRoom(units,main));assert(!leaderRoom(units,cargo))
 rear.pts--;assert(!leaderRoom(units,wing));front.ships[0].x=-7;assert(leaderRoom(units,wing))
 const spots=Array.from({length:6},()=>({}))
 convoyRanks(spots,{x0:-9,x1:-6,z0:-.75,z1:.75},[-6,0],.16,.332)
 assert(spots.every(v=>Math.abs(v.z)<=.59&&v.x<=-6.16&&v.x>=-8.84))
}
console.log('one third, overspend, reserves, cargo exclusion and ranks passed')
import {commerceManifest,freight500} from '../freight500.js'
import {load683,fan678} from '../fan678.js'
const prices={bulk500:40,clip500:20,armed500:10}
for(const [limit,spare,buttons,fee] of [[750,0,[],0],[1500,19,[],0],[750,40,[true],40],[1000,40,['alt',true],40],[750,30,[true],30],[750,20,[true],20],[750,120,[true,true,false],80],[750,120,[],0]]){
 const cargo=await commerceManifest(limit,limit-spare,prices,buttons.length?async()=>{assert(buttons.length);return buttons.shift()}:null)
 assert.equal(cargo.reduce((n,c)=>n+(freight500[c.cls]?.transport??1),0),Math.ceil(limit/100));assert.equal(cargo.reduce((n,c)=>n+c.fee,0),fee)
 const sheet=fan678.fan40202.fan,ships=[]
 load683(sheet,1,{},(_,team,u)=>{const group=u.ships.map(([cls])=>({cls,team,dead:true}));ships.push(...group);return {ships:group}},cargo)
 const points=t=>sheetTotal({ships},sheet.awards,t,0,1,0,{})
 assert.equal(points(0),100*ships.length+fee);for(const s of ships){s.dead=false;s.escaped=true}assert.equal(points(1),100*ships.length+fee)
}
console.log('8 manifest budgets, swaps, grouping and both scoring paths passed')
import {commerceDecoys} from '../freight500.js'
const real=await loadGame(['G','newGame','musterUnit','POINTS','reveal502'])
for(const team of [0,1]){
 real.newGame();const g=Object.assign(real.G,{scen:'fan40202',atk:1-team,units:[],ships:[]})
 const force={list:'gothic',total294:840},cost=real.POINTS.decoy502
 assert.equal(await commerceDecoys(1000,force,team,101,cost,async()=>true,real.musterUnit),0)
 assert.equal(await commerceDecoys(1000,force,team,40,cost,async()=>true,real.musterUnit),120)
 assert.equal(g.ships.length,2)
 await commerceSetup(g,1-team,{isAI:()=>false,ask:async()=>true})
 for(const s of g.ships){assert(!s.freight683&&!s.unit.reserve);assert(!leaderRoom(g.units,s.unit));assert.equal(s.cls,'decoy502');s.dead=true}
 assert.equal(sheetTotal(g,{commerce:true},1-team,1-team,team,120,{}),0)
}
console.log('both seats: real Q-ship muster, budget, convoy placement and zero transport VP passed')
import {commerceSupport} from '../freight500.js'
const lists=(await loadGame(['LISTS'])).LISTS
const excluded=['harvest','dynasty','hivefleet','vanguard4','gestating','corsair','craftworld','kabal5']
for(const [key,list] of Object.entries(lists)){
 const ok=!excluded.includes(key)
 assert.equal(commerceSupport(list),ok,key)
 const buy=commerceSupport(list)?async()=>true:null
 const m=await commerceManifest(1000,960,prices,buy)
 assert.equal(m.some(v=>v.cls==='bulk500'),ok,key)
 assert.equal(await commerceDecoys(1000,{list:key,total294:940},0,0,60,buy,()=>{}),ok?60:0,key)
}
assert.equal(commerceSupport(null),false)
console.log('eligible lists',Object.values(lists).filter(commerceSupport).length,'of',Object.keys(lists).length)
