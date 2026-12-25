// Fall of Ar'Cianr, Warp Rift 20 p.25-26: overrun airfields, the three objectives, withdrawal and synapse from orbit.
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {achieved,arcianrFinal,arcianrProgress,arcianrWinner,fallen,objectives,orbitLink,settled,tauHeld} from '../arcianr.js'
import {printedRosters} from '../printedRosters.js'
assert.deepEqual(fallen([4,3,6],0),[true,false,true]);assert.deepEqual(fallen([4,3,6],1),[false,false,true]);assert.deepEqual(fallen([6,6,6],3),[false,false,false])
const S=(team,o={})=>({team,hp:6,maxHp:6,...o})
const fleet=(tau,...bugs)=>[S(0,{aspiration:true}),S(0,tau),S(0,{escort:true}),...bugs.map(b=>S(1,b))]
let o=objectives(fleet({},{},{escort:true},{force:3,off:true}),0,0);assert.deepEqual([o.fleet,o.landing,o.hunt],[0,0,0]);assert(!settled(o))
o=objectives(fleet({},{dead:true},{escort:true,dead:true},{force:3,off:true}),0,0);assert.deepEqual([o.fleet,o.hunt],[1,1],'counts as complete until Force 3 arrives');assert(settled(o));assert.equal(arcianrWinner(o,0),0)
o=objectives(fleet({dead:true},{},{escort:true}),0,10);assert.deepEqual([o.fleet,o.landing,o.hunt],[-1,1,0]);assert(!settled(o));assert.equal(arcianrWinner(o,0),null)
o=objectives(fleet({dead:true},{disengaged:true,off:true},{escort:true}),0,9);assert.deepEqual([o.fleet,o.landing,o.hunt],[-1,0,-1]);assert(!settled(o))
const bases=[S(0,{fixed:true,airfield:true,hp:1})],done=[...fleet({dead:true},{disengaged:true,off:true},{escort:true}).map(s=>s.team?s:{...s,dead:true}),...bases]
assert(settled(objectives(done,0,9)));assert.equal(arcianrFinal(done,0,9).landed,10);assert.equal(achieved(arcianrFinal(done,0,9)),1);assert.equal(arcianrWinner(arcianrFinal(done,0,8),0),1)
const flag=S(0,{aspiration:true}),half=s=>s.hp<=s.maxHp/2
assert(tauHeld([flag],S(0),0,half)&&!tauHeld([flag],S(1),0,half)&&!tauHeld([{...flag,hp:3}],S(0),0,half))
assert(orbitLink({},{low:true})&&orbitLink({stationary50:true},{low:true})&&!orbitLink({stationary50:false},{low:true})&&!orbitLink({low:true},{low:true})&&!orbitLink({},{}))
assert(arcianrProgress(fleet({},{}),0,6)>arcianrProgress(fleet({},{}),0,0))
const n=(side,f)=>printedRosters.arcianr[side].rows.filter(r=>!f||r[6]?.force===f).flatMap(r=>r[3]).length
assert.deepEqual([n('def',1),n('def',2),n('def',3),n('atk')],[6,10,7,23])
globalThis.bfgBench={}
const a=await loadGame('G newGame fromOrbit synLd targets47 musterUnit worldArcianr mayDisengage troopWar buildPts UPS'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'fan60201',atk:0,auto:true,turn:2,phase:'move',terrain:[],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null],build:{lists:[]},fleets:[{list:'kororvesh',units:[]},{list:'hivefleet',units:[]}]})
assert(a.troopWar());a.worldArcianr();const P=g.apl;assert(Math.abs(P.x+P.r-(9-15))<1e-9)
const make=(team,cls,at)=>Object.assign(a.musterUnit(g.fleets[team],team,{name:cls,ships:[[cls,cls]]}).ships[0],{off:false,dead:false},at)
const hive=make(1,'charybdis',{x:P.x,z:P.z}),drone=make(1,'vdrone',{x:0,z:5,low:true});hive.force=1
assert(a.fromOrbit(hive,drone));assert.equal(a.synLd(drone),8);assert.equal(a.targets47(hive,[drone]).length,1)
hive.stationary50=false;assert(!a.fromOrbit(hive,drone));hive.stationary50=true;hive.x=8;assert(!a.fromOrbit(hive,drone),'only from orbit')
const lead=make(0,'custodian',{x:5,z:0}),ward=make(0,'warden5',{x:6,z:0});lead.aspiration=true
assert(!a.mayDisengage(ward)&&!a.mayDisengage(hive));lead.hp=1;assert(a.mayDisengage(ward))
const spent=k=>k.reduce((v,u)=>v+a.UPS[u].pts,70);assert(spent(['acid2x'])<=100&&spent(['acid2x','plasma3x'])<=120)
console.log("ar'cianr holds");process.exit(0)
