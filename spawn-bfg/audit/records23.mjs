import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('G start586 click inspectCourse23 enemyRecord23 helm'.split(' '))
Object.assign(globalThis,{pointer:{},bfgBench:{}})
for(const touch of [false,true]){
 pointer.touch=touch;a.start586(10,'');const g=a.G,[one,two]=g.ships,enemy=g.ships.find(q=>q.team)
 Object.assign(g,{phase:"move",actor:0,busy:false,sel:0,auto:false})
 const inspect=q=>a.inspectCourse23([q.x,q.z]),tap=q=>a.click([q.x,q.z]);assert(!two.team)
 tap(two);assert.equal(g.ships[g.sel],two);assert(a.helm.show)
 tap(two);assert(!g.head&&!g.plan&&!g.busy)
 one.moved=true;inspect(one);assert.equal(a.enemyRecord23(),one);assert.equal(g.ships[g.sel],two)
 inspect(one);assert(!a.enemyRecord23());one.moved=false
 for(const k of ['plan','head']){
 const plot=g[k]={s:two};inspect(one);assert.equal(a.enemyRecord23(),one);inspect(enemy);assert.equal(a.enemyRecord23(),enemy);inspect(enemy);assert(!a.enemyRecord23());assert.equal(g[k],plot);assert.equal(g.ships[g.sel],two);g[k]=null
 }
 g.phase='shoot';tap(one);assert.equal(g.ships[g.sel],one);assert(a.helm.show);assert(!g.busy)
}
let bytes=new Uint8Array([1,3]);globalThis.storage={read:async()=>bytes,write:async(k,v)=>{bytes=v}}
const u=await import('../academyProgress23.js?one');await u.recordDrill23({page:'done',n:7});await u.recordDrill23({page:'done',n:7});await u.recordDrill23({page:'done',n:8,repeat:true});await u.recordDrill23({page:'done',n:12,surrender23:true});await u.recordDrill23({page:'intro',n:6});const v=await import('../academyProgress23.js?two');await v.readDrills23();assert.deepEqual([...bytes].sort(),[1,3,7]);assert(v.drillDone23(7));assert(!v.drillDone23(8));console.log('friendly ready/moved, course, heading, enemy swap, shooting and lesson reload passed')
