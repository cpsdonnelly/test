// From the world root in the consolidated offline batch. Failures are not exempted.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
let disk,writes
const key='positions385'
globalThis.storage={async read(k){if(k===key&&disk)return new TextEncoder().encode(disk)},async write(k,v){if(k===key){disk=v;writes++}}}
globalThis.bfgBench={}
globalThis.room={build:true} // archived draft markers belong to the build room
const names='G POS385 HW HD newGame musterUnit edit385UI pack385 savePos385 loadPos385 collect774 pass774 haul774 manifest784 collect780 salvageReport800 orbitalMine mineVP514 removeMine collide1048 chip1048'.split(' ')
const a=await loadGame(names), failures=[]
let total=0
const scenarios={cache:'fan70011',wreck:'fan90046',stone:'fan90145',contact:'fan60502',mine:'fleet',flight:'fleet'}
function fixture(kind){
 disk=undefined;writes=0;a.POS385.length=0;a.newGame()
 const g=Object.assign(a.G,{scen:scenarios[kind],turn:3,phase:'move',mode:0,actor:0,atk:1,practice385:true,auto:false,edit385:{page:1},mines:[],fleets:[]})
 for(const [team,list,cls] of [[0,'gothic','lunar'],[1,'incursion','murder']]){
  const f={team,list,units:[]};g.fleets.push(f)
  const u=a.musterUnit(f,team,{name:cls,ships:[[cls,cls]]});u.placed=true
  Object.assign(u.ships[0],{x:team?2:-2,z:0,yaw:0,off:false})
 }
 const [s,t]=g.ships
 if(kind==='cache'){
  g.plan774=1;g.caches774=Array.from({length:16},(_,i)=>({id:i+1,x:-7+2*(i%8),z:i<8?-3:3,owner:null}))
  // Two previously acquired tokens, still carrying their pickup coordinates.
  for(const c of g.caches774.slice(0,2))c.owner=s
 }else if(kind==='wreck'){
  g.haul780=[0,0];g.field780=[-2,2].flatMap(z=>[-7,-3.5,0,3.5,7].map(x=>({x,z,taken:false,value:2})))
  Object.assign(g.field780[0],{taken:true,collector784:s});g.haul780[0]=4
 }else if(kind==='stone'){
  g.line1048=1;g.past1048=0;g.rocks1048=[{stone1048:true,team:0,from:s,hp:2,escort:true,armor:4,armorFront:4,base:.12,x:3,z:0,yaw:-Math.PI/2,dx:1,dz:0,touched:new Set([t]),rifts:new Set()}]
 }else if(kind==='contact'){
  s.off=true;s.unit.placed=false;s.unit.reserve=true;g.contacts1053=[{team:0,id:1,u:s.unit,x:1,z:6,checked:3}]
 }else if(kind==='mine'){
  for(const team of [0,1])a.orbitalMine(team,0,team?1:-1,'orbmine',true)
 }else{
  g.waves.push({team:0,from:s,x:0,z:1,low:false,sq:['B'],goal:{ship:t},cap:null,parts:[{at:{x:0,y:0,z:1}}],born:2,readyPhase:0})
  g.salvos.push({team:0,from:s,x:0,z:-1,yaw:0,str:1,parts:[],immune:new Set(),hitTurn:new Map(),arcs61:[]})
 }
 return g
}
function press(label,s){const buttons={};a.edit385UI(s,(k,fn)=>buttons[k]=fn);buttons[label]()}
function commit(g){press('DONE');assert(!g.edit385&&g.custom823&&g.practice385,'valid setup refused')}
async function resume(b,bad=false){
 b.newGame();const old=b.G,{HW,HD}=b;old.phase='scenario';const slot=b.POS385[0]?.data
 const op=b.loadPos385();assert(old.prompt,'missing slot prompt');old.prompt.res(true);await op
 if(bad){assert(b.G===old&&old.phase==='scenario'&&!old.prompt,'invalid slot replaced original');assert.equal(b.HW,HW);assert.equal(b.HD,HD);assert.equal(b.POS385[0]?.data,slot)}
 else assert(b.G!==old&&b.G.phase==='move'&&b.G.practice385&&b.G.custom823&&!b.G.auto,'valid resume rejected')
 return b.G
}
async function save(g){commit(g);await a.savePos385();assert.equal(writes,1);assert.equal(JSON.parse(disk).length,1)}
async function test(name,kind,fn){total++;try{const g=fixture(kind);await fn(g,...g.ships)}catch(e){failures.push([name,String(e.stack||e).split('\n').slice(0,4).join('\n')])}}
await test('cache: cold restore, seize, drop, recover, resave','cache',async g=>{
 await save(g);const b=await loadGame(names),r=await resume(b),[s,t]=r.ships
 assert(r.caches774.slice(0,2).every(c=>c.owner===s));assert.equal(b.haul774(0),350);assert.match(b.manifest784(s)[0],/350 VP/)
 b.pass774(s,t);assert.deepEqual([b.haul774(0),b.haul774(1)],[0,350]);b.pass774(t,null)
 assert(r.caches774.slice(0,2).every(c=>!c.owner&&c.x===t.x&&c.z===t.z));b.collect774(t);b.collect774(t);assert.equal(b.haul774(1),350)
 await b.savePos385();assert.equal(writes,2);const next=await resume(b);assert(next.caches774[0].owner===next.ships[1]);assert.equal(b.haul774(1),350)
})
await test('cache: REMOVE releases every token at current stem','cache',async(g,s)=>{
 press('REMOVE',s);await save(g);const r=await resume(a),t=r.ships[1]
 assert(r.caches774.slice(0,2).every(c=>!c.owner&&c.x===s.x&&c.z===s.z),'cargo stranded on removed ship or returned to old pickup location')
 t.x=s.x;t.z=s.z;a.collect774(t);assert.equal(a.haul774(1),350)
})
await test('wreck: REMOVE preserves historical collector and bank','wreck',async(g,s)=>{
 press('REMOVE',s);await save(g);const r=await resume(a),t=r.ships[1]
 assert(r.field780[0].collector784===r.ships[0]&&r.ships[0].dead);assert.match(a.salvageReport800(),/Base 2 : 0 · bonus 2 : 0/)
 t.x=-7;t.z=-2;a.collect780(t);assert.deepEqual(r.haul780,[4,0])
})
await test('stone: dead launcher, hit dedup, destruction','stone',async(g,s)=>{
 press('REMOVE',s);await save(g);const r=await resume(a),o=r.rocks1048[0],t=r.ships[1]
 assert(o.from===r.ships[0]&&o.from.dead&&o.touched.has(t)&&o.rifts instanceof Set)
 await a.collide1048(o,t,()=>assert.fail('second collision'));a.chip1048(o,1);assert.equal(o.hp,1);a.chip1048(o,1);assert.equal(r.rocks1048.length,0);assert.equal(r.blasts.length,1)
})
await test('contact: checked reserve division remains canonical','contact',async g=>{
 await save(g);const r=await resume(a),m=r.contacts1053[0];assert(m.u===r.units[0]&&m.u.ships[0]===r.ships[0]&&m.u.reserve&&m.checked===r.turn)
})
await test('mine: paid losses credited once per opposite team','mine',async g=>{
 await save(g);const r=await resume(a),m=r.mines[0];assert.deepEqual([a.mineVP514(0),a.mineVP514(1)],[0,0]);a.removeMine(m);a.removeMine(m);assert.deepEqual([a.mineVP514(0),a.mineVP514(1)],[0,5])
})
await test('flight: removed target becomes point, launcher references survive','flight',async(g,s,t)=>{
 g.waves[0].orders=[{role:'B',n:1,dest:{ship:t}}];g.salvos[0].goal61=t;press('REMOVE',t);await save(g);const r=await resume(a);assert.deepEqual(r.waves[0].orders[0].dest,{x:t.x,z:t.z});assert(!r.salvos[0].goal61);assert.deepEqual(r.waves[0].goal,{x:t.x,z:t.z});assert(r.waves[0].from===r.ships[0]&&r.salvos[0].from===r.ships[0])
})
// Use shallow copies to challenge identity, not just class/team/coordinate checks.
const corrupt=[
 ['cache','detached owner',(g,s)=>g.caches774[0].owner={...s}],
 ['cache','duplicate id',g=>g.caches774[1].id=1],
 ['cache','missing plan',g=>g.plan774=99],
 ['cache','nonfinite loose position',g=>g.caches774[2].x=NaN],
 ['wreck','detached collector',(g,s)=>g.field780[0].collector784={...s}],
 ['wreck','impossible value',g=>g.field780[1].value=-1],
 ['stone','detached launcher',(g,s)=>g.rocks1048[0].from={...s}],
 ['stone','detached hit',(g,s,t)=>g.rocks1048[0].touched=new Set([{...t}])],
 ['stone','lost set',g=>g.rocks1048[0].touched=[]],
 ['stone','nonfinite vector',g=>g.rocks1048[0].dx=Infinity],
 ['contact','detached unit',(g,s)=>g.contacts1053[0].u={...s.unit}],
 ['contact','wrong side',g=>g.contacts1053[0].team=1],
 ['mine','invalid owner',g=>g.mines[0].team=9],
 ['mine','null z',g=>g.mines[0].z=null],
 ['flight','detached split',(g,s,t)=>g.waves[0].orders=[{role:'B',n:1,dest:{ship:{...t}}}]],
 ['flight','invalid split count',g=>g.waves[0].orders=[{role:'B',n:0,dest:{x:1,z:0}}]],
 ['flight','missing split role',g=>g.waves[0].orders=[{n:1,dest:{x:1,z:0}}]],
 ['flight','detached target',(g,s,t)=>g.waves[0].goal.ship={...t}],
 ['flight','detached CAP',(g,s)=>Object.assign(g.waves[0],{sq:['F'],cap:{...s},goal:{ship:s,cap:true}})],
 ['flight','detached wave origin',(g,s)=>g.waves[0].from={...s}],
 ['flight','orphan salvo target',(g,s,t)=>g.salvos[0].goal61={...t}],
 ['flight','detached salvo origin',(g,s)=>g.salvos[0].from={...s}]
]
for(const [kind,label,damage] of corrupt)for(const gate of ['DONE','SAVE','LOAD','LOAD noncustom'])await test(`${gate}: ${kind} ${label}`,kind,async(g,s,t)=>{
 if(gate!=='DONE')commit(g)
 damage(g,s,t)
 if(gate==='DONE'){g.edit385.next=1;press('DONE');assert(g.edit385&&g.phase==='move','invalid edit committed');return}
 if(gate==='SAVE'){
  const slots=Array.from({length:10},(_,i)=>({name:'old '+i,data:String(i)}));a.POS385.push(...slots);disk=JSON.stringify(slots)
  await a.savePos385();assert.equal(writes,0,'invalid position written');assert.deepEqual(a.POS385,slots);return
 }
 g.custom823=gate==='LOAD';a.POS385.push({name:'legacy',data:JSON.stringify({v:1,hw:10,hd:7,g:a.pack385(g)})});await resume(a,true)
})
console.log(JSON.stringify({suite:'markers1065',total,failures},null,2));assert.equal(failures.length,0,'markers1065: see named cases above')
