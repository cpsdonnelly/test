import {ambushCritical} from '../rules.js'
import {loadGame} from './loadgame.mjs'
import {barrage1385} from '../darkness1380.js'
import {fan678,outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf deployBarrage zonesOf layout aiPlace lowPhase steerSalvo runs61 ageMissiles tauMissile wellOf bearing arcOf bombardmentOrder commitBombardment launch torpAttack torpAim clash63 directLaunch ammo torpReady torpStr shieldedBarrage bayN'.split(' '))
for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan60004',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(barrage1385(t,atk))));a.deployBarrage();const r=g.ships.find(s=>s.relic1385);assert(r.low&&r.hp===4&&!r.weapons.length);assert.equal(g.ships.length,28);assert.equal(g.ships.filter(s=>s.low).length,3)
 assert.equal(r.skin79,'relicVault');assert(r.ground&&r.fixed&&r.armor===6&&!r.turrets&&!r.shields)
 const surface=g.ships.find(s=>s.skin79==='surfaceGun'),silo=g.ships.find(s=>s.cls==='msilo');assert(surface.low&&surface.ground&&surface.weapons[0].fp===6);assert(silo.ground&&silo.low&&silo.weapons[0].torp===6);assert.equal(g.ships.filter(s=>s.cls==='wplat'&&!s.low&&!s.ground).length,2)
 const zone=a.zonesOf(1-atk)[0],fleet=g.units.filter(u=>u.team!==atk&&!u.ships[0].fixed&&!u.placed)
 assert(zone.ring);assert(fleet.length);assert(!a.layout(fleet[0],[zone.x0,zone.z0]).ok)
 for(let i=0;i<fleet.length;i++)assert.notEqual(a.aiPlace(fleet.filter(u=>!u.placed),1-atk),false)
 for(const u of fleet)for(const q of u.ships){const {x,z,planet,band}=zone.ring,d=Math.hypot(q.x-x,q.z-z);assert(d>=planet+q.base&&d<=planet+band+.000001)}
 console.log('Chaos ring',atk,fleet.length)
 for(const s of g.ships)s.off=false
 const m=g.ships.find(s=>s.advancedMissiles);assert(m);
 for(const src of [m,{from:m}]){
  const t={team:1-atk};for(const turn of [1,2]){assert.equal(ambushCritical(t,src,turn,6),5);assert.equal(ambushCritical({...t,faction:'eldar'},src,turn,5),3)}
  assert.equal(ambushCritical(t,src,3,6),6);assert.equal(ambushCritical(t,src,1,7),7);assert.equal(ambushCritical(m,src,1,6),6)
 }
 assert.equal(ambushCritical({team:1-atk},{...m,commandLost79:true},1,6),6);console.log('ambush',atk)
 const planet=g.lop;assert(planet);m.low=false;Object.assign(m,{x:planet.x+planet.r+planet.well*.5,z:planet.z+.2});assert.equal(a.wellOf(m),planet)
 const units=g.units;g.units=[m.unit];g.waves=[];g.salvos=[];g.blasts=[];await a.lowPhase(atk);assert(m.low);assert.equal(a.arcOf(a.bearing(m,r.x,r.z)),'front');g.turn++;m.yaw=0;await a.lowPhase(atk);assert.equal(a.arcOf(a.bearing(m,r.x,r.z)),'front');assert(a.bombardmentOrder(m));g.units=units;console.log('well, entry, gravity and firing arc',atk)
 
 assert.equal(a.ammo(m),'barrage');assert.equal(a.torpStr([m]),7);assert(!a.shieldedBarrage({from:m,kind:'barrage'}));assert(a.shieldedBarrage({kind:'barrage'}))
 const gun=m.weapons.find(w=>w.fp);gun.fired=true;assert.equal(a.torpReady(m),null);gun.fired=false
 const tube=a.torpReady(m);tube.fired=true;assert.equal(a.bayN(m),0);tube.fired=false;m.low=false;assert.notEqual(a.ammo(m),'barrage')
 const result=()=>outcome680(fan678.fan60004.fan,g.ships,atk,2,0,s=>!s.dead);assert.equal(result(),1-atk);r.dead=true;assert.equal(result(),atk);for(const s of g.ships)if(s.team===atk&&!s.escort)s.dead=true;assert.equal(result(),null);console.log('Barrage',atk,'setup and three outcomes passed')
 for(const [mask,choices] of [[0,[[7],[5,2],[3,2,2]]],[1,[[4],[2,2]]],[2,[[5],[3,2]]],[4,[[5],[3,2]]],[3,[[2]]],[5,[[2]]],[6,[[3]]]])for(const [index,expected] of choices.entries()){
  Object.assign(m,{dead:false,low:true,x:r.x-2,z:r.z,yaw:-Math.PI/2});g.turn=2;g.salvos=[];g.waves=[];g.combine=false;g.aim='torp';g.phase='shoot';r.dead=false;r.hp=4
  Object.assign(m.crit,{prow:mask&1,port:mask&2,starboard:mask&4})
  for(const w of m.weapons){w.fired=false;w.loaded=true}
  const start=a.directLaunch(m,[r.x,r.z]);
  if(choices.length>1){assert.equal(g.prompt.yes,choices[1].join(' + '));assert.equal(g.prompt.alt,choices[2]?.join(' + '));g.prompt.res([false,true,'alt'][index])}else assert(!g.prompt)
  await start
  for(let i=1;i<expected.length;i++){
   await a.directLaunch(m,[r.x,r.z]);assert.equal(g.salvos.length,0);assert(a.torpReady(m));assert.equal(g.fork.lanes.length,i)
   await a.directLaunch(m,[r.x,r.z+(i===1?.7:-.7)])
  }
  assert(!g.fork);assert.deepEqual(g.salvos.map(v=>v.str),expected);assert(m.weapons.every(w=>w.fired));assert.equal(a.bayN(m),0)
  if(expected.length===3){const [one,two]=g.salvos;one.x+=2;assert(!a.clash63(one));assert(!a.clash63(two));assert.equal(g.salvos.length,3)}
  if(expected[0]===7){const rand=Math.random;let seed=90;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);await a.torpAttack(g.salvos[0],r);Math.random=rand;console.log('impact',atk,r.hp)}
 }
 Object.assign(m.crit,{prow:0,port:0,starboard:0});for(const w of m.weapons){w.fired=false;w.loaded=true}
 g.salvos=[];g.ships=[m,r];g.terrain=[];g.blasts=[];r.dead=false;r.hp=4;m.yaw=Math.PI/2
 assert.equal(a.bombardmentOrder(m),null);m.yaw=-Math.PI/2
 const order=a.bombardmentOrder(m);assert(order&&order.target===r);assert(a.commitBombardment(m,order));assert(g.lastLaunch63.goal61===r);assert.equal(g.lastLaunch63.str,7);assert(!a.bombardmentOrder(m));assert(!a.bayN(m))
 const salvo=g.lastLaunch63;assert(a.tauMissile(salvo));assert(!a.tauMissile({kind:'barrage'}));assert.equal(salvo.kind,'barrage');assert(!a.shieldedBarrage(salvo))
 const lengths=a.runs61(salvo);assert.equal(Math.min(...lengths),20);assert.equal(Math.max(...lengths),40)
 const yaw=salvo.yaw;await a.steerSalvo(salvo);assert(lengths.includes(salvo.run));assert(Math.abs(yaw-salvo.yaw)<1e-5)
 a.ageMissiles(()=>1);assert.equal(salvo.str,7);salvo.fresh=false;let rolls=0;a.ageMissiles(()=>++rolls===1?1:6);assert.equal(salvo.str,6)
 r.z+=1;await a.steerSalvo(salvo);assert(Math.abs(salvo.yaw-yaw)>0&&Math.abs(salvo.yaw-yaw)<=Math.PI/4+.00001);console.log('Barrage guidance and drive loss',atk)
 console.log('Marauder prompt, surviving banks, duplicate headings and three-lane separation',atk)
}
