// Run with the consolidated batch from the world root. A red case is actionable,
// not an expected-failure exemption. No real storage or live room.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
let disk
const key='positions385', bytes=new TextEncoder()
globalThis.storage={async read(k){if(k===key&&disk)return bytes.encode(disk)},async write(k,v){if(k===key)disk=v}}
globalThis.bfgBench={}
const api='finish G HW HD POS385 newGame musterUnit edit385UI canSave385 savePos385 loadPos385 pack385 ordnance385'.split(' ')
const a=await loadGame(api), failures=[]
let total=0
function buttons(s){const out={};a.edit385UI(s,(name,cb)=>out[name]=cb);return out}
function fixture(){
 disk=undefined;a.POS385.length=0;a.newGame()
 const g=Object.assign(a.G,{scen:'fleet',mode:0,turn:3,atk:0,actor:0,phase:'move',practice385:true,auto:false,edit385:{page:0},mines:[],fleets:[]})
 for(const [team,list,cls] of [[0,'gothic','lunar'],[1,'incursion','murder']]){
  const f={list,team,units:[]};g.fleets.push(f)
  const u=a.musterUnit(f,team,{name:cls,ships:[[cls,cls]]});u.editorList827=list;u.placed=true
  Object.assign(u.ships[0],{x:team?2:-2,z:0,yaw:0,off:false})
 }
 return g
}
async function test(name,run){
 total++
 try{const g=fixture();await run(g,...g.ships)}catch(error){failures.push({name,error:String(error.stack||error).split('\n').slice(0,4).join('\n')})}
}
function done(g){buttons().DONE();assert(!g.edit385&&g.custom823&&g.practice385,'control failed to commit')}
function inject(g){a.POS385.unshift({name:'legacy',data:JSON.stringify({v:1,hw:8,hd:5,g:a.pack385(g)})})}
async function load(b=a,reject=false){
 b.newGame();const old=b.G;old.phase='scenario';const {HW,HD}=b
 const op=b.loadPos385();assert(old.prompt,'missing slot');old.prompt.res(true);await op
 if(reject){assert(b.G===old&&old.phase==='scenario'&&!old.prompt,'invalid slot replaced original');assert.equal(b.HW,HW);assert.equal(b.HD,HD);assert.equal(b.POS385.length,1)}
 else assert(b.G!==old&&b.G.practice385&&b.G.custom823&&!b.G.auto&&b.G.phase==='move','valid practice save failed to resume')
 return b.G
}
for(const field of ['hunt1067','raid1060'])await test('campaign on a core table: '+field,async g=>{
 done(g);g[field]={};inject(g);globalThis.room={build:false}
 try{await load(a,true);globalThis.room.build=true;await load(a,false)}finally{delete globalThis.room}
})
await test('public restore rejects build-only mission and keeps slot',async g=>{
 done(g);g.scen='fan40011';inject(g);globalThis.room={build:false}
 try{await load(a,true);globalThis.room.build=true;await load(a,false)}finally{delete globalThis.room}
})
// A fresh module must read the serialized slots, not reuse in-memory POS385.
await test('cold load: edited flights, marker, ship and unit identity',async(g,s)=>{
 for(const [kind,x] of [[1,1],[6,-1]]){
  const op=a.ordnance385(s);g.menu385.res(kind);await Promise.resolve();g.menu385.res(1);await op
  g.edit385.click.go([x,1]);g.edit385.click.go([2,0]);g.edit385.click=null
 }
 const op=buttons().BLASTS();g.menu385.res(0);await op;g.edit385.click.go([3,3]);g.edit385.click=null
 done(g);await a.savePos385();assert.equal(JSON.parse(disk).length,1)
 const b=await loadGame(api),r=await load(b),w=r.waves[0],v=r.salvos[0]
 assert(w.from===r.ships[0]&&w.goal.ship===r.ships[1]&&v.from===w.from&&w.from.unit===r.units[0]);assert.deepEqual(w.sq,['B','B']);assert.equal(v.str,2);assert(v.hitTurn instanceof Map&&v.immune instanceof Set);assert.equal(r.blasts.length,1);assert(b.canSave385())
 const check=await loadGame(['resume1056']);const invalid=(why)=>assert.throws(()=>check.resume1056(r,9,6),why)
 w.cap=r.ships[1];invalid(/patrol/i);w.cap=null;w.orders=[{n:2,dest:{ship:{}}}];invalid(/split flight/);w.orders=[];w.parts.pop();invalid(/flight markers/)

})
await test('dead removed ship remains legal',async(g,s)=>{
 g.edit385.page=1;buttons(s).REMOVE();done(g);await a.savePos385();const r=await load();assert(!r.ships.some(m=>m.cls==='lunar'&&!m.dead))
})
await test('legal centre near edge after movement: no write-only slot',async(g,s)=>{
 done(g);s.x=a.HW-s.base/2;s.moved=true;await a.savePos385();if(!a.POS385.length){assert(!disk);return}
 const r=await load();assert.equal(r.ships[0].x,s.x)
})
// Reactor-dependent getters are gameplay state, not scalar snapshots.
for(const damaged of [false,true])await test('dormant490 reactor '+(damaged?'repair':'damage')+' after load',async g=>{
 const u=a.musterUnit(g.fleets[0],0,{name:'station',ships:[['dormant490','station']]})
 const m=u.ships[0];Object.assign(m,{x:0,z:2,off:false,yaw:0});m.crit.reactor48=+damaged
 done(g);await a.savePos385();const r=await load(),q=r.ships.find(t=>t.cls==='dormant490')
 assert.equal(q.shields,m.shields);q.crit.reactor48=m.crit.reactor48=+!damaged
 assert.deepEqual([q.shields,q.turrets],[m.shields,m.turrets])
})
for(const field of ['head','aim','tbAim','wsel','menu385','type385','pending','resolving','prompt','busy','edit385','auto']){
 await test('idle gates: '+field,async g=>{
  done(g);g[field]={active:true};assert(!a.canSave385());await a.savePos385();assert(!a.POS385.length&&!disk);inject(g);await load(a,true)
 })
}
for(const [name,mutate] of [
 ['turn zero',g=>g.turn=0],['fractional turn',g=>g.turn=2.5],
 ['fractional shields',(g,s)=>s.shields=.5],['null leadership',(g,s)=>s.ld=null],
 ['null x',(g,s)=>s.x=null],['missing weapons',(g,s)=>delete s.weapons],
 ['negative fire count',(g,s)=>s.crit.fire=-1],['foreign team',(g,s)=>s.team=1],
 ['foreign board',(g,s)=>s.board={}],['self lock',(g,s)=>s.lockWith=s],['repeat grapple',(g,s,t)=>s.grappleGroup=[t,t]],['bad terrain',g=>g.terrain.push({x:1,z:1,a:-1})],
 ['duplicate ship',(g,s)=>g.ships.push(s)],['duplicate unit',(g,s)=>g.units.push(s.unit)],
 ['duplicate member',(g,s)=>s.unit.ships.push(s)],['second owner',(g,s,t)=>t.unit.ships.push(s)],
 ['unindexed member',g=>g.ships.pop()],['reserve NaN hull',(g,s)=>{s.unit.reserve=true;s.off=true;s.hp=NaN}],
 ['ordinary deployed speed NaN',(g,s)=>{delete s.unit.editorList827;s.speed=NaN}],
 ['invalid blast coordinates',g=>g.blasts.push({x:NaN,z:0})],['null terrain collection',g=>g.terrain=null],
 ['missing waves',g=>delete g.waves],['missing salvos',g=>delete g.salvos]
]){
 await test('DONE: '+name,(g,s,t)=>{mutate(g,s,t);g.edit385.next=1;buttons().DONE();assert(g.edit385&&g.phase==='move','invalid edit committed')})
 await test('LOAD custom: '+name,async(g,s,t)=>{done(g);mutate(g,s,t);inject(g);await load(a,true)})
}
for(const custom of [false,true])for(const [name,mutate] of [
 ['bad hits',s=>s.hp=0],['nonfinite yaw',s=>s.yaw=NaN],['missing owner',s=>s.unit=null]
])await test('LOAD custom='+custom+': '+name,async(g,s)=>{done(g);g.custom823=custom;delete s.unit.editorList827;mutate(s);inject(g);await load(a,true)})
for(const mode of [0,1,2,3])for(const defeat of [false,true])await test('restored result '+mode+' '+defeat,async g=>{
 g.mode=mode;done(g);await a.savePos385();const q=await load();const lost=q.ships[defeat?0:1];lost.hp=0;lost.dead=true
 const saved=disk;globalThis.bfgBench={left:1};a.finish(false);assert.equal(q.phase,'over');assert(q.practice385&&q.custom823);assert.equal(q.result,defeat?'DEFEAT':'VICTORY');assert.equal(disk,saved);assert(!q.campaignReport181)
})
await test('ten slots, damaged middle, delete, cold restart and both phases',async g=>{
 done(g)
 for(let n=1;n<=11;n++){g.turn=n;g.phase=n%2?'move':'shoot';await a.savePos385()}
 const slots=JSON.parse(disk);assert.equal(slots.length,10)
 const names=slots.map(x=>x.name);for(let j=0;j<10;j++)assert(names[j].includes('turn '+(11-j)+' ·'))
 slots[4].data='{';disk=JSON.stringify(slots)
 async function choose(b,index,del=false){
  b.newGame();const old=b.G;old.phase='scenario';const op=b.loadPos385()
  for(let j=0;j<index;j++){old.prompt.res(false);await Promise.resolve()}
  if(del){old.prompt.res('alt');await Promise.resolve()}
  old.prompt.res(true);await op;return b.G
 }
 const b=await loadGame(api),saved=disk
 for(let j=0;j<10;j++){
  const r=await choose(b,j);if(j===4){assert.equal(r.phase,'scenario');continue}
  assert.equal(r.turn,11-j);assert.equal(r.phase,j%2?'shoot':'move');assert(r.practice385&&r.custom823)
 }
 assert.equal(disk,saved);assert.equal((await choose(b,4,true)).turn,6)
 const c=await loadGame(api);names.splice(4,1);assert.deepEqual(c.POS385.map(x=>x.name),names);assert.equal((await choose(c,8)).turn,2)
})
console.log(JSON.stringify({suite:'editor1056',total,failures},null,2));assert.equal(failures.length,0,'editor1056: see cases above')
