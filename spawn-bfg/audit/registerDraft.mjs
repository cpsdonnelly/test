import {loadGame} from './loadgame.mjs'
import {plates} from '../atlasWar.js'
import {mainLists,warRaiders} from '../warOrders.js'
import assert from 'node:assert/strict'
let disk=null
Object.assign(globalThis,{storage:{read:async()=>disk,write:async(k,t)=>disk=new TextEncoder().encode(t)},time:{now:0}})
const a=await loadGame(['G','newGame','draftPrinted','confirmPrinted','activeBook','records','buildPts','buildWhy','LIMIT_','writes28'])
await new Promise(r=>setImmediate(r))
const root=a.records
root.gothic={renown:24,hulls:{},own:[0,1],rivals66:[3]}
for(const war of ['gothic','crusade','armageddon'])for(const list of mainLists(war)){
 const p=plates.find(p=>p.war===war&&!p.blocked),args=[p.id,list,0,{you:4,rival:2,enemy:null},Object.keys(warRaiders(war)),{off:['raid']}]
 let runs=0
 function begin(){a.newGame();a.G.scenGo=()=>runs++;assert(a.draftPrinted(...args))}
 begin();assert(!a.activeBook());assert(!a.records.gothic);assert.equal(a.LIMIT_(0),2000)
 const b=a.G.build;b.lists[0].units=[];assert(!a.confirmPrinted(b));assert(!runs)
 begin();const bb=a.G.build,v=bb.lists[0];assert(!a.buildWhy(v),a.buildWhy(v));assert(a.buildPts(v)<=2000)
 v.units.push(...structuredClone(v.units));assert(!a.confirmPrinted(bb));bb.lists[0]=structuredClone(bb.draft.suggestion)
 const f=bb.lists[0],cost=a.buildPts(f);f.units.pop();if(a.buildWhy(f))bb.lists[0]=structuredClone(bb.draft.suggestion)
 const final=a.buildPts(bb.lists[0]);assert(a.confirmPrinted(bb));assert.equal(runs,1);assert(!a.confirmPrinted(bb))
 const r=a.activeBook();assert.equal(a.buildPts(r.origin31),final);assert.deepEqual(r.scenarioPrefs,args[5]);assert.equal(r.renown,1);assert.equal(Object.keys(r.opponents).length,1+args[4].length)
 for(const u of r.origin31.units)for(const id of u.sq27?[u.sq27]:u.ids27)assert(r.hulls[id].ld>0)
 a.newGame();assert.equal(root,a.records);assert.equal(root.gothic.renown,24);console.log(war,list,cost,final)
}
await a.writes28
