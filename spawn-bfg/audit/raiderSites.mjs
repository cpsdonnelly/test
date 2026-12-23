import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {findBase277,orderBase277} from '../sectorAssets267.js'
import {dispatch465} from '../orders465.js'
const storageMap=new Map()
Object.assign(globalThis,{time:{now:1},bfgBench:{},storage:{read:async k=>storageMap.get(k),write:async(k,v)=>storageMap.set(k,new TextEncoder().encode(v))}})
const fresh=async()=>{
 const a=await loadGame('G newGame systems records plotStart briefing375 targets91 settle91 raidDocks287 saveService openCampaign recallCampaign buildWhy muster91 buildPts chart hud LIMIT_'.split(' '))
 await new Promise(r=>setImmediate(r));a.newGame();return a
}
let a=await fresh(),count=0
const b={list:'gothic',goal:2,service:true}
const register=()=>({own:[0],rivals66:[6],renown:26,hulls:{},war91:{enemy:'incursion',games:2,player:26,rival:8,cursor:0,picks:['ork','dark'],bases:{ork:5,dark:4},outposts:{ork:{system:5,owner:'ork',renown:30}}}})
const g=a.G
Object.assign(g,{service:'gothic',ships:[],auto:false})
for(const roll of [1,2,3,4,5,6])for(const face of [1,2,3,4,5,6]){
 const dice=[roll,face],q=dispatch465(1,1,'ork',null,()=>dice.shift());assert(q.raid);assert.equal(q.major,roll>2)
 for(const atk of [0,1])for(const result of ['VICTORY','DEFEAT','DRAW']){
  const r=a.records.gothic=register();r.own.push(1)
  Object.assign(g,{atk,scen:q.key,result,raider91:'ork',majorRaid128:q.major,target278:null})
  const brief=a.briefing375(r,b,'ork',atk);assert.equal(brief.dest,atk?0:2);assert.equal(brief.cuts[0],20)
  g.location375=brief.dest;a.plotStart(b);assert.equal(g.dest,brief.dest);a.settle91(r)
  assert.deepEqual(r.own,[0,1]);assert.deepEqual(r.rivals66,[6]);assert.equal(r.war91.cursor,1)
  assert.equal(a.briefing375(r,b,'ork',atk).dest,atk?1:2);assert.equal(r.war91.bases.ork,5);count++
 }
}
const r=a.records.gothic=register(),w=r.war91
assert.deepEqual(findBase277(w,'ork','player',26,2,null,()=>3),[])
assert.deepEqual(findBase277(w,'ork','player',26,2,null,()=>1),[])
w.games++;assert.deepEqual(findBase277(w,'ork','player',26,3,'enemy',()=>2),[]);assert(w.outposts.ork.known)
w.games++;assert(findBase277(w,'ork','player',26,4,null,()=>assert.fail()).includes('assault'))
assert(orderBase277(w,'ork',4,'assault'));Object.assign(g,{scen:'assault',target278:'ork',raider91:'ork',atk:0,result:'VICTORY'})
g.location375=a.briefing375(r,b,'ork',0,true).dest;a.plotStart(b);assert.equal(g.dest,5);a.settle91(r);await a.saveService()
a=await fresh();const saved=a.records.gothic,war=saved.war91
assert(war.outposts.ork.lost);assert.deepEqual(war.picks,['ork','dark']);assert.equal(findBase277(war,'ork','player',26,5,null,()=>1),null)
assert.equal(a.briefing375(saved,b,'ork',0).dest,2);assert(!war.verdict)
for(const result of ['VICTORY','DEFEAT','DRAW']){
 const rr=register();Object.assign(a.G,{service:'greentide',second66:1,scen:'fleet',dest:2,atk:0,result});a.settle91(rr)
 assert.deepEqual(rr.own,result==='VICTORY'?[0,2,1]:[0]);assert.equal(rr.rivals66.length,result==='DEFEAT'?2:1);assert(rr.own.every(i=>!rr.rivals66.includes(i)))
}
console.log(count,'raid launches through plot and settlement, blocked and repeat searches, base loss across saved register, 3 double invasions')
