// Auto Fire at Will: the choice of target, then a real shooting phase.
import assert from 'node:assert/strict'
import {closestVolley} from '../fireAtWill.js'
const u={},v={},a={unit:u},b={unit:u},c={unit:v},m={},p={},q={},r={}
const o=(w,t,d)=>({m,w,t,d})
assert.equal(closestVolley([]),null)
let k=closestVolley([o(p,a,10),o(p,c,20),o(q,b,12),o(q,a,14),o(r,c,8.5),o(r,a,9)])
assert.equal(k.t,c);assert.deepEqual(k.shots.map(s=>s.w),[r],'only the gun whose closest enemy is c')
k=closestVolley([o(p,a,10),o(p,c,20),o(q,b,12),o(q,a,14)])
assert.equal(k.t,a);assert.equal(k.shots.length,2,'a squadron-mate of the closest is a legal shot')
const {loadGame}=await import('./loadgame.mjs')
globalThis.bfgBench={}
const g=await loadGame('G start586 fireAtWill willingSquads shotOptions bears distCm alive endMovement giveOrder orbitTurn'.split(' '))
const tick=()=>new Promise(r=>setImmediate(r)),titles=[]
const run=async(p,yes=()=>true)=>{let d=false,e;p.then(()=>d=true,x=>{d=true;e=x});for(let i=0;i<60000&&!d;i++){const z=g.G.prompt;if(z?.res){titles.push(z.title||(z.orbit?'orbit':'?'));z.res(yes(z))}await tick()}if(e)throw e;assert(d,'stuck '+g.G.phase+' '+g.G.prompt?.title)}
const open=async n=>{g.start586(n,'');for(let i=0;i<4000&&!(g.G.phase==='move'&&!g.G.busy&&g.G.actor===0);i++){if(g.G.prompt?.res)g.G.prompt.res(false);await tick()}}
await open(17)
const G=()=>g.G;G().phase='shoot'
for(const s of G().ships){s.moved=true;if(!s.team)s.yaw=0}
const mine=G().ships.filter(s=>!s.team),foes=G().ships.filter(s=>s.team)
const want=new Set(mine.flatMap(s=>s.weapons.filter(w=>foes.some(t=>g.bears(s,w,t)))));assert(want.size>2,'guns bear at the start')
await run(g.fireAtWill(),()=>false);assert(![...want].some(w=>w.fired),'cancel fires nothing')
titles.length=0;await run(g.fireAtWill())
assert(!titles.some(t=>/priority/i.test(t)),'no priority tests: '+titles)
assert(!G().busy&&!G().fireRun&&G().phase==='shoot')
for(const q of g.willingSquads())assert.equal(g.shotOptions(q,new Set()).length,0,'a gun that bears was left unfired')
for(const s of mine)for(const w of s.weapons)if(w.torp)assert(!w.fired&&w.loaded!==false,'torpedoes kept')
console.log('volleys used',[...want].filter(w=>w.fired).length,'of',want.size)
await open(18);Math.random=()=>.3
const s=G().ships[2],yaw=s.yaw,free=g.orbitTurn(s);titles.length=0;G().sel=2
let dial=0;await run(g.giveOrder(s,'aaf'),z=>{if(z.orbit?.begin)dial++;return !!z.orbit?.begin})
assert.equal(dial,1,'All Ahead Full offers the free turn before the burn');assert.equal(s.orbitA,G().turn);assert(s.moved&&Math.abs(free)>.1)
console.log('fire at will ok');process.exit(0)
