import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['randomOption27','drawMatch27','currentRoll27','catalogue1399','treeOf','buildPts','buildWhy','LIMIT_','G'],{simulation:true})
globalThis.room={build:true}
const released=a.catalogue1399(false),pool=a.catalogue1399(true).filter(a.randomOption27)
assert(pool.every(k=>released.includes(k)))
for(const k of ['fleet','clash','chance','raid','convoy'])assert(pool.includes(k))
for(const k of ['pelu','mach','fan80102','fan40007'])assert(!pool.includes(k))
const names=new Set(),miss=[]
let count=0
for(const scen of pool)for(const atk of [0,1]){
 const g={scen,atk,mode:0};a.setup(g)
 const q=a.drawMatch27([scen]);assert.equal(a.G,g)
 if(!q){miss.push([scen,atk]);continue}
 g.roll27=q;assert.equal(a.currentRoll27(),q)
 g.build={lists:q.lists,side:0}
 const pair=q.lists.map((b,t)=>{
  const name=a.treeOf(b.list)[1];names.add(name)
  assert.equal(b.team,t);assert(b.units.length&&!a.buildWhy(b)&&a.buildPts(b)<=a.LIMIT_(t),scen);return name
 })
 assert.notEqual(pair[0],pair[1]);count++
}
assert.deepEqual(miss,[]);console.log({scenarios:pool.length,count,factions:names.size})
