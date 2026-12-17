// Offline consolidated batch. Each case gets a new tabletop; never contact device storage.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
let slot
const enc=new TextEncoder()
globalThis.storage={async read(k){if(k==='positions385'&&slot)return enc.encode(slot)},async write(k,v){if(k==='positions385')slot=v}}
globalThis.bfgBench={}
const a=await loadGame('G HW HD POS385 newGame musterUnit edit385UI savePos385 canSave385 loadPos385 pack385 unpack385 hullLoss hullTrack settleAA'.split(' '))
const failures=[]
let total=0
async function test(name,run){
 total++
 try{
  slot=null;a.POS385.length=0;a.newGame()
  const g=Object.assign(a.G,{scen:'fleet',atk:0,mode:0,phase:'move',actor:0,auto:false,practice385:true,turn:3,fleets:[],mines:[],edit385:{page:0}})
  for(const [team,list,cls] of [[0,'gothic','lunar'],[1,'incursion','murder']]){
   const u=a.musterUnit({team,list,units:[]},team,{name:cls,ships:[[cls,cls]]});u.editorList827=list
   Object.assign(u.ships[0],{x:team?2:-2,z:0,yaw:0,off:false})
  }
  await run(g,...g.ships)
 }catch(e){failures.push({name,error:String(e.stack||e).split('\n').slice(0,4).join('\n')})}
}
function actions(s){const b={};a.edit385UI(s,(key,fn)=>b[key]=fn);return b}
function commit(g){actions().DONE();assert(!g.edit385&&g.custom823&&g.practice385,'valid position not committed')}
async function load(){
 a.newGame();const menu=a.G;menu.phase='scenario'
 const op=a.loadPos385();menu.prompt?.res(true);await op
 return a.G
}
function inject(g){a.POS385.unshift({name:'older practice slot',data:JSON.stringify({v:1,hw:a.HW,hd:a.HD,g:a.pack385(g)})})}
function activation(g,s){Object.assign(g,{mode:1,activationPhase:g.phase,aaUnit:s.unit,aaChoices:[s.unit],aaDone:()=>{},pending:new Map(),rams:[]});a.hullLoss(s,2)}
for(const phase of ['move','shoot']){
 await test(phase+' standard hit → DONE → SAVE HERE → LOAD → hit',async(g,s)=>{
  actions(s)['HITS −']();g.edit385.next=Number(phase==='shoot');commit(g)
  assert.equal(g.phase,phase);assert(a.canSave385());await a.savePos385();assert.equal(JSON.parse(slot).length,1)
  const r=await load(),q=r.ships[0];assert.equal(r.phase,phase);assert(r.practice385&&r.custom823&&!r.auto&&!r.busy)
  assert(q.unit===r.units[0]&&q.unit.ships[0]===q);assert.equal(q.hp,7);assert(!r.pending)
  a.hullLoss(q,2);assert.equal(q.hp,5);assert.equal(a.hullTrack(q),'■■■■■□□□')
 })
 await test(phase+' live draw must be resumable or unsavable',async(g,s)=>{
  commit(g);g.phase=phase;activation(g,s);await a.savePos385()
  if(!a.POS385.length)return
  const r=await load();assert.equal(typeof r.aaDone,'function','SAVE HERE produced a draw without END UNIT');assert(r.aaUnit===r.units[0]);assert.equal(r.pending.get(r.ships[0]).loss,2)
 })
}
await test('legacy draw without continuation must not enter play',async(g,s)=>{
 commit(g);activation(g,s);inject(g);const r=await load();assert(r.phase==='scenario'||typeof r.aaDone==='function','stranded loaded activation')
})
for(const [name,change] of [
 ['invalid heading',s=>s.yaw=NaN],['zero hull',s=>s.hp=0],['overlap',(s,t)=>s.x=t.x],['off table',s=>s.x=a.HW],['stale list',s=>s.unit.editorList827='incursion']
]){
 await test('DONE rejects '+name,async(g,s,t)=>{
  change(s,t);g.edit385.next=1;actions().DONE();assert(g.edit385&&g.phase==='move');await a.savePos385();assert(!a.POS385.length)
 })
 await test('LOAD rejects or opens for repair: '+name,async(g,s,t)=>{
  commit(g);change(s,t);inject(g);const r=await load();assert(r.phase==='scenario'||r.edit385,'invalid saved editor position went directly into play')
 })
}
await test('pending damage: display, repair delta, source identity and settlement',async(g,s,t)=>{
 commit(g);s.crit.fire=1;activation(g,s);const p=g.pending.get(s);p.source=t;p.crit.fire++;s.crit.fire=0
 const r=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))));Object.assign(g,r)
 const q=g.ships[0];assert(g.pending.get(q).source===g.ships[1]);assert.equal(q.hp,8);assert.equal(a.hullTrack(q),'■■■■■■☒☒')
 await a.settleAA();assert(!g.pending);assert.equal(q.hp,6);assert.equal(q.crit.fire,1);assert.equal(a.hullTrack(q),'■■■■■■□□')
})
await test('overkill caps pending crosses at remaining hull',async(g,s)=>{
 commit(g);s.hp=3;activation(g,s);a.hullLoss(s,4);assert.equal(s.hp,3);assert.equal(a.hullTrack(s),'☒☒☒□□□□□')
})
await test('pending wreck rolls survive graph round trip',async(g,s,t)=>{
 commit(g);activation(g,s);Object.assign(t,{hp:0,dead:true,hulk:'burning'});g.pending.wrecks=[[t,s]]
 const r=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))))
 assert.equal(r.pending.wrecks?.length,1,'pending Map lost its queued wrecks');assert(r.pending.wrecks[0][0]===r.ships[1]&&r.pending.wrecks[0][1]===r.ships[0])
})
console.log(JSON.stringify({suite:'editor1043',total,failures},null,2));assert.equal(failures.length,0,'editor1043 failures above')
