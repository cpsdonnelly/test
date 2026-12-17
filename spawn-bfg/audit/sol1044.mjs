import {loadGame} from './loadgame.mjs'
import {fan678,field678,outcome680} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G musterUnit fleet1044 deploy1044 callWave1044 landing1044 feed1044 standby1044 moveWave makePiece surge1044 barrage1044 free207 alive shipPts exit683 contact1044 assault1044 world1044'.split(' '))
let count=0
for(const code of ['60002','60203','60003','30201'])for(const atk of [0,1])for(const die of [1,3,6]){
 a.newGame();const g=a.G,key='fan'+code,r=fan678[key].fan
 Object.assign(g,{scen:key,turn:1,ships:[],units:[],cmd:[null,null],fleets:[],atk,auto:true,terrain:[],waves:[],blasts:[],salvos:[],mines:[],actor:atk,flakPhase:3})
 for(const team of [atk,1-atk]){const f=a.fleet1044(team);for(const u of f.units)a.musterUnit(f,team,{...u,name:u.ships[0],ships:u.ships.map(c=>[c,c])})}
 field678(r,a.makePiece,(p,x,z)=>g.terrain.push({...p,x,z}));a.deploy1044(atk?-1:1,()=>die)
 const sol=g.ships.filter(q=>q.team===atk),bugs=g.ships.filter(q=>q.team!==atk),s=sol[0],sum=arr=>arr.reduce((v,q)=>v+a.shipPts(q),0),result=()=>outcome680(r,g.ships,atk,g.turn,0,a.alive)
 assert.equal(sum(bugs),r.d,code);assert(sum(sol)<=r.a);assert(sol.every(a.alive));const check=()=>{for(const q of g.ships.filter(a.alive)){assert(Math.abs(q.x)+q.base<=9&&Math.abs(q.z)+q.base<=6,code);for(const t of g.ships.filter(a.alive))if(t!==q)assert(Math.hypot(q.x-t.x,q.z-t.z)>=q.base+t.base,code+' '+q.name+' '+t.name)}};check()
 const p=a.world1044()
 if(code==='60002'){assert.equal(g.band1044,die===1?'A':die===3?'B':'C');for(const q of sol)Object.assign(q,{x:p.x,z:p.z,ld:8});assert.equal(a.landing1044(()=>6),false);g.turn++;assert(a.landing1044(()=>1));assert.equal(result(),atk)}
 if(code==='60203'){assert.equal(sum(bugs.filter(a.alive)),750);g.turn++;assert.equal(a.callWave1044(1-atk,()=>3),false);g.turn++;assert(a.callWave1044(1-atk,()=>3));assert.equal(sum(bugs.filter(a.alive)),1500);g.turn++;assert(a.callWave1044(1-atk,()=>4));check();assert.equal(sum(bugs.filter(a.alive)),2000);for(const q of bugs){q.x=0;q.z=p.z;a.contact1044(q);a.contact1044(q);const n=a.assault1044();assert.equal(result(),n<8?atk:n<15?null:1-atk)}assert.equal(a.assault1044(),20)}
 if(code==='60003'){for(const q of bugs){assert(Math.abs(Math.hypot(q.x,q.z)-4.65)<1e-5);q.z=0;q.x=0}a.feed1044();g.turn++;a.feed1044();assert.equal(g.units.filter(u=>u.fed1044).length,3);for(const q of bugs)q.off=true;g.terrain=[p];s.x=2;s.z=0;s.weapons[0].loaded=false;await a.standby1044(s);assert(g.waves[0]?.drop1044);await a.moveWave(g.waves[0],true);assert.equal(g.drop1044,2);assert.equal(s.reserve983,4)}
 if(code==='30201'){assert.equal(a.barrage1044(s),8);for(const b of g.blasts){assert(Math.hypot(b.x-s.x,b.z-s.z)<=1.5);for(const c of g.blasts)if(c!==b)assert(Math.hypot(c.x-b.x,c.z-b.z)>.14)}assert.equal(a.free207().length,0);g.actor=1-atk;assert(a.free207().length);a.surge1044();assert.equal(g.front1044,null);g.turn++;a.surge1044();a.surge1044();assert.equal(g.front1044,-7.5);g.actor=atk;a.surge1044();assert.equal(g.front1044,-6);assert(!bugs.some(a.alive));assert.equal(result(),atk);for(const q of bugs){q.dead=false;q.escaped=true}assert.equal(result(),1-atk);assert(a.exit683(bugs[0],{x:0,z:6}));assert(!a.exit683(bugs[0],{x:-9,z:0}))}
 count++
}
console.log(count,'Solblade cases')
