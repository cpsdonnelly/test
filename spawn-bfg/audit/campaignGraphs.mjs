// Read-only strategic audit. Run via campaignMaps.py. No training, platform writes or play eligibility.
import {loadGame} from './loadgame.mjs'
import {readFileSync as read} from 'node:fs'
import assert from 'node:assert/strict'
const disk=new Map()
Object.assign(globalThis,{storage:{read:async k=>disk.get(k),write:async(k,v)=>disk.set(k,new TextEncoder().encode(v))},time:{now:0},bfgBench:{}})
const a=await loadGame(['systems','routes','yards23','campaignBook','records','G','newGame','openCampaign','recallCampaign','front','targets91','briefing375','settle91','drawWarMap','raidDocks287','buildWhy','docks23','grade61','LISTS'])
await new Promise(r=>setImmediate(r))
const maps=[161,177,190].flatMap(p=>JSON.parse(read(`audit/atlas${p}.json`)))
const ids=a.campaignBook().rows.map(r=>r.id), unique=new Set(), results={}
const eq=assert.deepEqual, sys=a.systems, all=sys.map((_,i)=>i)
assert.equal(ids.length,Object.keys(a.LISTS).length)
for(const id of ids){
 a.newGame();a.G.scenGo=()=>{};assert(a.openCampaign(id))
 const bb=a.G.build={lists:[],side:0};a.recallCampaign(bb,id)
 const b=bb.lists[0],cards=[]
 a.drawWarMap(bb,b,a.records[id],(i,x,y,w,h,t)=>{cards[i]=t;return false},0,410)
 const names=cards.slice(5,12).map(t=>t.split('\n')[0].replace(/^[★✕⚑◇] /,''));eq(names,sys);unique.add(names.join('|'))
 results[id]={start:a.front(b),errors:bb.lists.map(f=>a.buildWhy(f)).filter(Boolean)}
}
const start={own:[0],rivals66:[6],renown:1,hulls:{},war91:{games:0,cursor:0}},B={list:'gothic',service:true}
const labels=maps.filter(m=>m.nodes.length===sys.length&&sys.every(n=>m.nodes.some(q=>q[0]===n))).map(m=>m.name)
const out={lists:ids.length,unique:[...unique],matches:labels,listsNeedingEdits:ids.filter(id=>results[id].errors.length),edges:0,holdings:0,briefings:0,checks:0,issues:{}}
for(const i of all){assert(!a.routes[i].includes(i));for(const j of a.routes[i]){assert(a.routes[j].includes(i));if(i<j)out.edges++}}
const expected=owned=>all.filter(i=>!owned.includes(i)&&owned.some(j=>a.routes[j].includes(i)))
for(let mask=1;mask<2**sys.length;mask++){
 const own=all.filter(i=>mask&(1<<i)),other=all.filter(i=>!own.includes(i));out.holdings++
 const R=a.records.gothic={...start,own,rivals66:other};eq(a.front(B),expected(own));eq(a.targets91(own),expected(own))
 if(!other.length)continue
 for(const goal of expected(own)){
  const x=a.briefing375(R,{...B,goal},null,0);eq(x.dest,goal);out.briefings++
 }
 assert(expected(other).includes(a.briefing375(R,B,null,1).dest))
}
// These are fabricated test states, never source data. Exercise both roles and all outcomes at the actual settlement boundary.
const run=(label,R,atk,result,dest,scen='fleet')=>{
 const r=structuredClone(R);a.records.gothic=r
 Object.assign(a.G,{service:'gothic',atk,scen,result,dest,standing89:'',raider91:null,hunt314:null,second66:null,target278:null})
 a.settle91(r);out.checks++
 const take=R[atk?'rivals66':'own'],attackerWon=result===(atk?'DEFEAT':'VICTORY')
 const changed=r.own.join()!=R.own.join()||r.rivals66.join()!=R.rivals66.join()
 const gained=[...r.own.filter(i=>!R.own.includes(i)),...r.rivals66.filter(i=>!R.rivals66.includes(i))]
 if(changed&&(!attackerWon||scen!=='fleet'||!expected(take).includes(dest)||gained.length!==1||gained[0]!==dest)){
  const key=label+' · '+(atk?'enemy attacks':'player attacks')+' · '+result
  out.issues[key]=`${sys[dest]} → ${a.G.standing89}`
 }
 if(scen==='raid'&&atk===0&&attackerWon){const repairs=a.raidDocks287(r);assert(repairs.own.includes(dest));eq(r.own,R.own)}
}
for(const atk of [0,1])for(const result of ['VICTORY','DEFEAT','DRAW'])for(const scen of ['fleet','raid']){
 const dest=a.briefing375(start,{...B,goal:2},null,atk).dest
 run('opening',start,atk,result,dest,scen)
}
run('stale target',start,0,'VICTORY',6)
run('two adjacent holdings',{...start,own:[3,4,5]},1,'DEFEAT',5)
for(const [tier,renown] of [1,6,11,21,31,51].entries())for(const [grade,income] of Object.entries({Agri:[1,1,1,2,2,3],Mining:[2,2,2,2,3,4],Civilised:[1,2,3,4,5,6],Hive:[3,3,4,5,6,12],Forge:[3,3,4,5,6,12],Uninhabited:[1,1,1,1,1,1],Penal:[1,2,3,4,5,6]})){
 const r={...start,renown,grades61:{0:grade}};eq(a.docks23(r,()=>6),income[tier])
}
const supply={...start,grades61:{2:'Uninhabited'}};eq(a.briefing375(supply,{...B,goal:2},null,0).cuts,[0,100]);eq(disk.size,0)
console.log(JSON.stringify(out))
eq(out.issues,{})
