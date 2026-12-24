// The five guided lessons: legal set-ups, and every step can be met with the real battle functions.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {guided} from '../academyCoach.js'
globalThis.bfgBench={}
const a=await loadGame('G start586 giveOrder moveShip pathFor endMovement endTurn declareBoard declareRam watchCoach alive touching distCm canBoard placeUnit layout fire bears launchOrder PRESETS enemy230 mates novaFire novaAim novaReady fireAtOrd ordReach mineN46'.split(' '))
const wait=async(f,n=4000)=>{for(let i=0;i<n&&!f();i++){const p=a.G.prompt,nav=a.G.nav;if(nav){a.G.nav=null;nav.done(null)}if(p?.res)p.res(!/orbit/i.test(p.title)&&!p.braceTarget);await new Promise(r=>setImmediate(r))}assert(f(),'stuck: '+[a.G.phase,a.G.busy,a.G.turn,a.G.actor,a.G.prompt?.title,JSON.stringify(a.G.log?.slice(0,3).map(l=>l.head||l.title||l.text||Object.values(l).join(' ').slice(0,140)))].join(' '))}
let n=0;const real=Math.random
const open=async k=>{n=k;a.start586(k,'');await wait(()=>a.G.phase==='move'&&!a.G.busy&&a.G.actor===0)}
const mix=(s,k)=>{const m=a.PRESETS(4,s).find(v=>v.join('')===k);assert(m,s.name+' lacks '+k);return m}
const mark=()=>(a.watchCoach(),a.G.academy586.step)
for(const k of [15,16,17,18,19,20,21]){
 await open(k);const g=a.G
 for(const [i,s] of g.ships.entries()){
  assert(Math.abs(s.x)+s.base<=6&&Math.abs(s.z)+s.base<=4,[k,s.name,s.x,s.z,s.base,'off camera'].join(' '))
  for(const t of g.ships.slice(i+1))assert(s.unit===t.unit||!a.touching(s,t),k+' overlap '+s.name+' '+t.name)
 }
 console.log(k,'opens at step',mark(),g.ships.map(s=>s.name+' '+s.hp).join(', '),g.terrain.map(t=>t.kind).join(' '))
 assert.equal(a.G.academy586.step,0)
}
const go=async(s,x,z)=>{const p=a.pathFor(s,x,z);assert(p?.valid!==false,'no course '+s.name);await a.moveShip(s,p);a.G.busy=false}
const low=()=>{Math.random=()=>.3}
await open(15);low();{const g=a.G,[p,q,r]=g.ships
 for(const [s,k] of [[p,'aaf'],[q,'ctnh'],[r,'retros']]){await a.giveOrder(s,k);assert.equal(s.order,k);s.moved||await go(s,s.x-(k==='aaf'?9:k==='retros'?.5:1.5),s.z);g.sel=0;console.log(k,'step',mark())}
 assert.equal(g.academy586.step,3)}
await open(18);low();{const g=a.G,[p,q]=g.ships
 await go(p,p.x-1.6,p.z);mark();assert.equal(g.academy586.step,1);await go(q,q.x-1.6,q.z);assert.equal(mark(),2)
 g.ships[2].orbitA=g.turn;assert.equal(mark(),3)}
await open(17);low();{const g=a.G,[p,q,r,x,y,z]=g.ships
 const run=a.giveOrder(p,'aaf');await wait(()=>p.order==='aaf'&&!g.busy);await run;if(!p.moved)await go(p,p.x-9,p.z)
 console.log('ram',!!p.ram,'murder',x.hp,'lunar',p.hp,'step',mark())
 for(const d of [1.2,1.25,1.3,1.35,1.4,1.5,1.6]){const h=a.pathFor(q,q.x-d,q.z);if(Math.hypot(h.x-y.x,h.z-y.z)<=q.base+y.base+.03){await go(q,q.x-d,q.z);break}}
 console.log('board choices',a.canBoard(q).length,'gap',a.distCm(q,y).toFixed(1))
 await go(r,r.x-1.6,r.z);console.log('raid range',a.distCm(r,z).toFixed(1))
 assert.equal(mark(),2)
 assert(a.canBoard(q).includes(y));assert(a.distCm(r,z)<=10)}
const settle=async p=>{let d=false,e;p.then(()=>d=true,x=>{d=true;e=x});await wait(()=>d);if(e)throw e;a.G.busy=false}
await open(19);low();{const g=a.G,[p,q,...swords]=g.ships.filter(s=>!s.team),[near,far,...idol]=g.ships.filter(s=>s.team)
 assert(p.moved&&q.moved&&!swords[0].moved,'only the Lunars are held')
 for(const s of swords)await go(s,s.x-2.2,s.z);mark();assert.equal(g.academy586.step,1);assert(swords.every(s=>!s.out),'formation')
 g.phase='shoot';assert.equal(mark(),2)
 for(const s of [p,q])for(const t of [near,far])assert(s.weapons.some(w=>a.bears(s,w,t)),s.name+' cannot reach '+t.name+' '+a.distCm(s,t).toFixed(0))
 assert(a.distCm(p,near)<a.distCm(p,far)&&a.distCm(q,near)<a.distCm(q,far))
 await settle(a.fire(p,near));assert.equal(mark(),3);await settle(a.fire(q,far));assert.equal(mark(),4)
 const t=idol.find(t=>swords.some(s=>s.weapons.some(w=>a.bears(s,w,t))));assert(t,'Swords reach no Idolator')
 await settle(a.fire(swords[0],t));assert.equal(mark(),5)}
await open(20);low();{const g=a.G,[p,q,x,y]=g.ships
 g.phase='shoot';assert.equal(mark(),1);console.log('strike range',a.distCm(p,x).toFixed(0))
 await settle(a.launchOrder(p,mix(p,'FFBB'),{ship:x}));assert.equal(mark(),2)
 await settle(a.launchOrder(q,mix(q,'FFFF'),{ship:q}));assert.equal(mark(),3)
 Math.random=real;const hp=x.hp;const turn=g.turn;g.busy=false;let broke;a.endTurn().catch(e=>broke=e);await wait(()=>g.turn>turn&&g.phase==='move'&&!g.busy&&g.actor===0||!!broke,200000);if(broke)throw broke;assert.equal(mark(),4)
 console.log('strike did',hp-x.hp,'hull; still flying',g.waves.filter(w=>!w.team).map(w=>w.sq.join('')+(w.cap?' cap':'')).join(' '));assert(!g.waves.some(w=>!w.team&&w.sq.includes('B')),'the strike lands in one ordnance phase');low()
 const run=a.giveOrder(p,'reload');await settle(run);assert.equal(mark(),5)
 g.phase='shoot';await settle(a.launchOrder(p,mix(p,'AAAA'),{ship:x.dead?y:x}));assert.equal(mark(),6)}
await open(21);low();{const g=a.G,[p,q,x,y]=g.ships
 assert.equal(a.mineN46(q),4);assert(!q.weapons.some(w=>w.bays));assert.equal(g.mines.length,2)
 g.phase='shoot';assert.equal(mark(),1);assert(a.novaReady(p));assert.equal(a.novaAim(p,[x.x,x.z]).why,'');assert(a.distCm(p,x)>32.5);assert(a.distCm(p,y)<30,'the near Murder is inside minimum range')
 await settle(a.novaFire(p,[x.x,x.z]));assert.equal(mark(),2)
 const far=[...g.mines].sort((m,n)=>Math.hypot(n.x-p.x,n.z-p.z)-Math.hypot(m.x-p.x,m.z-p.z))[0]
 await settle(a.launchOrder(p,mix(p,'FFFF'),{x:far.x,z:far.z}));assert.equal(mark(),3)
 Math.random=real;const turn=g.turn;g.busy=false;let broke;const board=[];a.endTurn().catch(e=>broke=e)
 await wait(()=>{mark();const t=g.prompt?.title;if(t&&board.at(-1)!==t)board.push(t);if(/Mine launchers/.test(t||'')){g.prompt.res(true)}return g.turn>turn&&g.phase==='move'&&!g.busy&&g.actor===0||!!broke},200000);if(broke)throw broke
 console.log(board.join(' | '),'enemy mines',g.mines.filter(m=>m.team).length,'mines left',g.mines.map(m=>m.team).join(''),'hp',g.ships.map(s=>s.hp).join(' '));assert(!g.mines.some(m=>m.team),'the fighters clear both mines');assert(!board.some(t=>/^Mine closing/.test(t)),'no mine gets past the fighters');assert.equal(mark(),6)}
Math.random=real
console.log('coach lessons ok');process.exit(0)
