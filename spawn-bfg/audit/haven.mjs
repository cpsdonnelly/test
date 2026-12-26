// The Eldar Haven, Warp Rift 16 pp.47-49: searching fields, the wearing Spire, standing patrols and the fleets that go on.
import assert from 'node:assert/strict'
import {fieldSpot,fieldVerdict,haven,havenZone,movedOn,newlySearched,worn} from '../haven.js'
import {sheets678} from '../fan678.js'
import {loadGame} from './loadgame.mjs'
const sheet=c=>sheets678.find(r=>r.code===c)
assert.equal(sheet('70136').goal.stop,'fields');assert.equal(sheet('50103').goal.stop,'haven')
/* p.47: "after 12 points of damage the Haven would be Shields 2. Turrets 2. Pulsars 2. WB 8. Bays 2. Torps 2." */
assert.deepEqual([5,5,5,20,5,5].map(v=>worn(v,8)),[2,2,2,8,2,2]);assert.equal(worn(20,17),20);assert.equal(worn(20,16),16)
for(let i=0;i<6;i++)for(const r of [.25,.75])for(const v of [0,.5,.999]){
 const p=fieldSpot(i,9,6,r,()=>v);assert(Math.abs(p.x)+r<=7.5+1e-9);assert.equal(Math.sign(p.z),i<3?-1:1);assert(Math.floor((p.x+9)/6)===i%3)}
const f=[{n:1,done:false,x:0},{n:2,done:true,x:5}],inside=(f,p)=>Math.abs(f.x-p.x)<1
assert.equal(newlySearched(f,[{team:0,x:0}],0,inside).length,1);assert.equal(newlySearched(f,[{team:0,x:0},{team:1,x:.5}],0,inside).length,0)
assert.equal(newlySearched(f,[{team:0,x:5}],0,inside).length,0)
const all=n=>Array.from({length:6},(_,i)=>({done:i<n}))
assert.equal(fieldVerdict(all(6),true,true),'hunters');assert.equal(fieldVerdict(all(5),true,true),'eldar');assert.equal(fieldVerdict(all(2),true,false),'hunters');assert.equal(fieldVerdict(all(2),false,false),'eldar')
assert.equal(havenZone(true,9,6)[0].ring.planet,haven.outer);assert(havenZone(false,9,6)[0].ring.band<haven.inner)
const rows=movedOn([{team:0,ships:[{hp:8},{hp:0,dead:true}]},{team:1,ships:[{hp:2,weak:true}]}],['a','b'],s=>!!s.weak,s=>!!s.dead)
assert.deepEqual(rows.map(r=>r.keep),[[[8,0]],[[0]]])
/* The live game. */
globalThis.bfgBench={}
const g=await loadGame('G newGame layFields layHaven searchFields standingPatrols hullLoss critRoll crippled musterUnit placeUnit trimMoved keepMoved shieldsNow moveRules terr isRocks ATK DEF'.split(' '),{simulation:true})
g.newGame();const G=g.G;G.fleets=[{list:'gothic'},{list:'corsair'}];G.cmd=[null,null];G.scen='fan70136';G.turn=1;G.auto=true;G.actor=0;G.terrain=[];G.waves=[];G.blasts=[]
const a=g.ATK(),d=g.DEF(),put=(team,cls,x,z,n=1)=>{const u=g.musterUnit(G.fleets[team],team,{name:cls,ships:Array(n).fill(0).map((_,i)=>[cls,cls+i])});g.placeUnit(u,{spots:u.ships.map((s,i)=>({s,x:x+i*.4,z})),yaw:0,div:0});for(const s of u.ships)if(!G.ships.includes(s))G.ships.push(s);if(!G.units.includes(u))G.units.push(u);return u}
G.fleets[a].list='gothic';G.fleets[d].list='corsair'
g.layFields();assert.equal(g.terr().filter(g.isRocks).length,6)
const t=G.terrain[G.fields[0].at],hunter=put(a,'lunar',t.x,t.z).ships[0]
g.searchFields(d);assert(!G.fields[0].done);g.searchFields(a);assert(G.fields[0].done);assert.equal(G.fields.filter(f=>f.done).length,1)
const t2=G.terrain[G.fields[4].at],eldar=put(d,'shadow',t2.x,t2.z).ships[0];hunter.x=t2.x;hunter.z=t2.z
g.searchFields(a);assert(!G.fields[4].done,'an Eldar ship in the field opposes the search');eldar.x=8.5;g.searchFields(a);assert(G.fields[4].done)
/* Lost and crippled ships stay behind; the rest keep their damage. */
G.scen='fan50103';G.terrain=[];const pair=put(a,'lunar',-7,4,2);G.moved=[];G.moved[a]=[[5],[0,8]];G.moved[d]=[[4]]
await g.layHaven();assert.equal(hunter.hp,5);assert.equal(pair.ships.length,1);assert.equal(eldar.hp,4)
const s=G.ships.find(q=>q.havenBase);assert(s&&s.team===d);assert.deepEqual([s.hp,s.shields,s.turrets,s.x,s.z],[20,5,5,0,0])
assert.deepEqual(g.critRoll(s,12),{name:'STRUCTURE',extra:1})
g.standingPatrols();const wave=G.waves.find(w=>w.cap===s);assert.equal(wave.sq.length,5);assert(wave.sq.every(k=>k==='F'));assert(s.weapons.find(w=>w.bays).loaded)
g.hullLoss(s,12);assert.deepEqual([s.hp,s.shields,s.turrets,...s.weapons.map(w=>w.lance??w.fp??w.bays??w.torp)],[8,2,2,2,8,2,2]);assert(!g.crippled(s));assert.equal(Math.round(g.moveRules(s).max*10),5)
console.log('haven holds');process.exit(0)
