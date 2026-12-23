import {loadGame} from './loadgame.mjs'
import {plates,plateGrade} from '../atlasWar.js'
import {mainLists,warRaiders,nextChapter} from '../warOrders.js'
import {issueOrders} from '../warConsole.js'
import {slot,worldProfile} from '../warRecord.js'
import assert from 'node:assert/strict'
let disk=null
Object.assign(globalThis,{storage:{read:async()=>disk,write:async(k,t)=>disk=new TextEncoder().encode(t)},time:{now:0}})
let seed=321;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
async function fresh(){const a=await loadGame(['G','newGame','campaignBook','records','activeBook','startPrinted','saveService','writes28','openCampaign','recallCampaign','prepareBook','printedIssue','settle91','offerSpoils','decideSpoils','previewBook','warAPI','front','grade61','buildPts','fleetOf','muster','systems','routes','bind27','LISTS','serviceBook1325','docks23','appealStep']);await new Promise(r=>setImmediate(r));return a}
const a=await fresh(),fail=[],summary={},all=[]
let maps=0,edges=0,starts=0,launches=0,battles=0
const reset=()=>{a.newGame();a.G.scenGo=()=>{};a.G.phase='build'}
const err=(k,s)=>{if(!fail.some(x=>x[0]===k))fail.push([k,s])}
reset();const legacy=a.records.gothic={renown:7,hulls:{},own:[0,2],rivals66:[6]}
for(const p of plates){
 for(const [i,e] of p.routes.entries())for(const j of e){assert(p.routes[j].includes(i));edges++}
 for(const list of mainLists(p.war)){
  reset();const picks=Object.keys(warRaiders(p.war)).filter(k=>p.war!=='crusade'||k===(list==='bastion'?'dark':'eldar'))
  try{
   const ok=a.startPrinted(p.id,list,0,{you:6,rival:2,enemy:null},picks)
   if(p.blocked){assert(!ok);continue}
   assert(ok,'Could not commission');const r=a.activeBook();starts++;all.push([p.id,list])
   assert.equal(a.systems,p.systems);assert.deepEqual(a.front({list}).sort(),p.routes[0].slice().sort());assert.notEqual(r.rivals66[0],0)
   for(const [i,node] of p.nodes.entries()){assert(a.grade61(r,i));if(node[1]==='I')assert.equal(plateGrade(r,i,true),'Civilised');if(node[0]==='Port Maw')assert(worldProfile(r,i,0).port)}
   if(!summary[list])summary[list]=a.buildPts(r.origin31)
   assert(a.buildPts(r.origin31)<=2000)
   for(const [id,foe] of Object.entries(r.opponents))assert(a.buildPts(foe.origin31)<=(id===r.war91.enemy?2000:1500))
   const bb=a.G.build={lists:[],side:0};a.recallCampaign(bb,list)
   if(!summary['tested:'+list+p.war]){
    summary['tested:'+list+p.war]=true
    const pending=[];let cursor=0
    for(;cursor<8;cursor++){
     const q=nextChapter(r);if(!q)break
     issueOrders(r,'chapter',a.warAPI());pending.push(r.order);delete r.order;r.war91.chapter++
    }
    r.war91.chapter=0
    for(const key of ['raid','blockade','convoy','rear','navigate','docks','purge','alien135','surprise136','assault','escalation','engage'])for(const atk of [0,1])pending.push({key,raid:pending.length<12,atk,points:['raid','blockade','convoy','rear'].includes(key)?750:1000})
    for(const id of picks)for(const atk of [0,1])pending.push({id,key:'blockade',raid:true,major:true,points:1000,atk})
    for(const q of pending){
     const label=list+':'+q.key+':'+q.atk+':'+(q.id||'-');r.order=q
     try{const result=a.prepareBook(bb,r);if(!result)throw Error(bb.error+' '+bb.caps);const why=a.printedIssue(bb,r);if(why)throw Error(why);launches++}
     catch(e){err(label,e.message+' '+e.stack?.split('\n')[1])}
    }
    const chapters=pending.filter(x=>x.scripted);if(!chapters.length)chapters.push({key:'engage',atk:0,points:1000})
    for(const q of chapters){
     reset();assert(a.openCampaign(slot(p.id,list)));const g=a.G,b=g.build={lists:[],side:0};a.recallCampaign(b,list);r.order=q
     if(!a.prepareBook(b,r)||a.printedIssue(b,r))continue
     const where=a.previewBook(r).dest;g.scriptedOrder=q;g.service=list;g.dest=where;g.roster27=q.cadia?null:structuredClone(b.lists[0]);g.build=null
     a.muster(b.lists.map(v=>a.fleetOf(v)));g.result='STALEMATE';g.phase='over';g.underStrength=true;for(const s of g.ships)s.unit.placed=true
     a.offerSpoils(0,0);if(g.appeals)a.appealStep('pass');assert(!r.order);battles++
    }
    assert(!nextChapter(r),'chapter not completed')
   }
   await a.saveService()
   if(list===mainLists(p.war)[0])maps++
  }catch(e){err(p.id+':'+list,e.stack?.slice(0,450))}
 }
}
await a.writes28
const z=await fresh();z.newGame();assert.deepEqual(z.records.gothic,legacy)
for(const [p,list] of all){z.newGame();z.G.scenGo=()=>{};assert(z.openCampaign(slot(p,list)));assert.equal(z.activeBook().chartId,p)}
console.log(JSON.stringify({maps,edges:edges/2,starts,launches,battles,reopened:all.length,summary,fail},null,1))
assert.equal(fail.length,0);assert.equal(starts,46)
