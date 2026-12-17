// Offline lane of the combined batch. No training, saved records or duel state.
import assert from 'node:assert/strict'
import { loadGame } from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(`G newGame musterUnit commandMenu fleetOf ldNow unitLd cmdLd
 flags80 swapLead73 buildWhy command critRoll settleAA shipPts fallen79 relicScore480
 rerollOK pool738 lose79`.split(/\s+/))
let passed=0,failed=0
async function test(team,label,fn){
 try{
  a.newGame()
  Object.assign(a.G,{scen:'fleet',auto:true,atk:team,actor:team,phase:'move',mode:0,fleets:[{},{}]})
  await fn(a.G);passed++
 }catch(e){failed++;console.error(`commands1066 · seat ${team} · ${label}`,e.stack)}
}
async function roll(face,fn){
 const saved=Math.random
 try{Math.random=()=>(face-.5)/6;return await fn()}finally{Math.random=saved}
}
function unit(team,list,hulls,up=[],cmd=null){
 const u={name:hulls.join('/'),ships:hulls.map((c,i)=>[c,c+' '+i]),up}
 const f={list,team,units:[u],cmd:cmd&&{...cmd,aboard:u.ships[0][1]}}
 const ships=a.musterUnit(f,team,u).ships
 for(const s of ships)s.off=false
 return ships
}
function dead(s){s.dead=true;s.hp=0;a.lose79(s)}
function flag(team){
 const b={list:'gothic',team,cmd:true,adm:{u:0,s:0},units:[{ships:['lunar']},{ships:['gothic']}]}
 b.rank=a.commandMenu(b).findIndex(c=>c.ld===8&&c.rerolls===3)
 assert.ok(b.rank>=0)
 const f=a.fleetOf(b);a.G.fleets[team]=f
 for(const u of f.units)a.musterUnit(f,team,u)
 const c=a.G.cmd[team],s=c.ship,other=a.G.ships.find(t=>t.team===team&&t!==s)
 s.off=other.off=false
 assert.deepEqual([c.pts,c.rerolls,s.cls],[100,3,'lunar'])
 return {c,s,other,b}
}
const failBrace=s=>roll(6,()=>a.command(s,'BRACE FOR IMPACT'))
for(const team of [0,1]){
 for(const list of ['banisher','banishergk'])for(const first of [false,true])for(let face=1;face<=6;face++){
  await test(team,`${list} mixed / Knight first ${first} / ${face}`,async()=>{
   const hulls=['sword','gknova','cobra','gkhunter']
   const ships=await roll(face,()=>unit(team,list,first?hulls.reverse():hulls))
   const knights=ships.filter(s=>s.cls.startsWith('gk')),rest=ships.filter(s=>!knights.includes(s))
   const ld=[8,8,9,9,10,10][face-1]
   for(const s of ships)assert.deepEqual([s.crew80,s.ld,a.ldNow(s)],[ld,ld,ld])
   dead(knights[0]);assert.equal(a.unitLd(rest[0]),ld)
   dead(knights[1])
   for(const s of rest)assert.deepEqual([s.crew80,a.ldNow(s),a.unitLd(s),a.cmdLd(s)],[ld,ld-1,ld-1,ld-1])
   dead(rest[0]);assert.equal(a.unitLd(rest[1]),ld-1)
  })
 }
 await test(team,'pure Knight escorts do not lose mixed bonus',async()=>{
  const [s,t]=await roll(3,()=>unit(team,'banisher',['gkhunter','gknova']))
  dead(s);assert.equal(a.unitLd(t),9)
 })
 await test(team,'after-roll Navy transfer carries paid package, not crew',async g=>{
  const {b,c,s,other}=flag(team)
  s.crew80=9;other.ld=other.crew80=6
  const total=s.unit.pts+other.unit.pts
  await a.flags80(b)
  assert.ok(c.ship===other);assert.ok(!s.cmd)
  assert.deepEqual([s.ld,other.ld,other.crew80,c.rerolls],[9,8,6,3])
  assert.equal(s.unit.pts+other.unit.pts,total)
  dead(s);assert.equal(a.pool738(other,false)===c,true)
  dead(other);assert.equal(g.cmd[team].rerolls,0);assert.equal(a.fallen79(other),100)
 })
 await test(team,'Chaos lowest roll cannot poach the star',async g=>{
  const b={team,list:'incursion',cmd:true,adm:{u:0,s:0},units:['devastation','murder','slaughter'].map(c=>({ships:[c]}))}
  assert.ok(!a.buildWhy(b),a.buildWhy(b));assert.match(a.buildWhy({...b,adm:{u:1,s:0}}),/most expensive/i)
  const f=a.fleetOf(b);g.fleets[team]=f
  for(const u of f.units)a.musterUnit(f,team,u)
  const c=g.cmd[team];for(const q of g.ships)q.crew80=q===c.ship?9:6
  await a.flags80(b);assert.equal(c.ship.cls,'devastation')
 })
 for(const kaptin of [false,true])await test(team,`Ork natural swap / Freebooter ${kaptin}`,async g=>{
  const cmd=a.commandMenu({team,list:'greentide'})[kaptin?6:0]
  const [boss]=unit(team,'greentide',['dethdeala'],[],cmd),[cr]=unit(team,'greentide',['killkroozer'])
  boss.crew80=5;cr.crew80=cr.ld=8
  await a.swapLead73()
  const ld=kaptin?9:8
  assert.deepEqual([boss.crew80,boss.ld,boss.cmd.ld,g.cmd[team].ld,cr.ld,cr.crew80],[8,ld,ld,ld,5,5])
 })
 for(const pending of [false,true])for(const spend of [0,1,3])await test(team,`bridge / pending ${pending} / spent ${spend}`,async g=>{
  const {c,s,other}=flag(team),enemy=flag(1-team)
  const full=a.shipPts(s);s.crew80=6
  for(let i=0;i<spend;i++){
   assert.equal(await failBrace(other),false)
   assert.equal(c.rerolls,2-i,'one failed check cannot chain retries')
  }
  if(pending){g.mode=1;g.pending=new Map()}
  a.critRoll(s,9)
  if(pending){
   assert.equal(a.ldNow(s),8);assert.ok(g.pending.get(s)?.bridge);assert.equal(s.bridge,0)
   assert.deepEqual([a.fallen79(s),c.rerolls,!!a.rerollOK(team,other)],[0,3-spend,spend<3])
   await a.settleAA()
  }
  assert.deepEqual([!!s.bridge,c.rerolls,s.cmd.rerolls,!!a.rerollOK(team,other)],[true,0,0,false])
  assert.equal(a.ldNow(s),3);assert.equal(a.fallen79(s),100);assert.equal(a.relicScore480(s,false),100)
  dead(s);assert.equal(a.relicScore480(s,true),full,'do not pay officer twice')
  assert.equal(enemy.c.rerolls,3);assert.ok(a.rerollOK(1-team,enemy.other))
 })
 await test(team,'Bakka escort local charge survives flagship death, not two failures',async()=>{
  const [flagship]=unit(team,'bakka',['lunar'],[],{title:'Vice Admiral',ld:8,pts:50,rerolls:1})
  const [vet,wing]=await roll(2,()=>unit(team,'bakka',['sword','sword'],['vetRoll352']))
  assert.equal(a.unitLd(wing),8);dead(flagship)
  assert.ok(vet.elite333&&a.pool738(wing,false)===vet.elite333)
  assert.equal(await failBrace(wing),false);assert.equal(vet.elite333.rerolls,0)
  assert.ok(!a.rerollOK(team,wing));assert.equal(a.unitLd(wing),8)
  dead(vet);assert.equal(a.unitLd(wing),7);assert.equal(a.fallen79(vet),45)
 })
 await test(team,'allied support cannot spend Lord Captain charge',async g=>{
  const [lord]=unit(team,'expedition',['rtgrand'],[],{title:'Lord Captain',ld:8,pts:50,rerolls:1})
  const u={name:'Support',support66:'gothic',ships:[['lunar','Visitor']]}
  const [visitor]=a.musterUnit({list:'expedition',team,units:[u]},team,u).ships;visitor.off=false
  assert.ok(!a.rerollOK(team,visitor));assert.equal(await failBrace(visitor),false)
  assert.equal(g.cmd[team].rerolls,1);assert.ok(a.rerollOK(team,lord))
 })
}
console.log('Solo command 1066',{passed,failed});if(failed)process.exitCode=1
for(const team of [0,1])for(const lord of [0,1])for(const delayed of [false,true]){a.newGame();const g=Object.assign(a.G,{scen:'fleet',auto:true,atk:team,actor:team,phase:'move',mode:0,fleets:[{},{}]});const s=a.musterUnit({list:'gothic',team},team,{name:'Test',ships:[['lunar','Visitor']],up:['attach411Xenos'+lord]}).ships[0];s.off=false;s.crew80=6;assert.equal(a.ldNow(s),9+lord);if(delayed)g.pending=new Map();const t=delayed?{...s,crit:{...s.crit},old54:{...s.crit},loss:0}:s;t.bridge=1;a.lose79(t);if(delayed){assert.equal(a.ldNow(s),9+lord);g.pending.set(s,t);await a.settleAA()}assert.equal(a.ldNow(s),3)}
// 1153 · the 30cm command radius must not outlive the admiral.
for(const delayed of [true,false]){
 a.newGame();const g=Object.assign(a.G,{scen:'fleet',auto:true,atk:0,actor:0,phase:'move',mode:0,fleets:[{},{}],subQuest:3});const spawn=()=>a.musterUnit({team:0,list:'gothic'},0,{name:'Line',ships:[['lunar','Crew']],up:[]}).ships[0];const flag=spawn(),crew=spawn();for(const m of [flag,crew])Object.assign(m,{off:false,x:0,z:0,ld:6,crew80:6});flag.cmd={pts:100,ld:9,rerolls:2};g.cmd[0]={...flag.cmd,ship:flag};crew.x=3;assert.equal(a.unitLd(crew),9);crew.x=3.1;assert.equal(a.unitLd(crew),6);crew.x=2;if(delayed)g.pending=new Map();const t=delayed?{...flag,crit:{...flag.crit},old54:{...flag.crit},loss:0}:flag;t.bridge=1;a.lose79(t);if(delayed){assert.equal(a.unitLd(crew),9);g.pending.set(flag,t);await a.settleAA()}assert.equal(a.unitLd(crew),6);assert.equal(g.cmd[0].rerolls,0)
}
