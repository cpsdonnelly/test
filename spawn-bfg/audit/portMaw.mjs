// Port Maw, Battlefleet Gothic Invasion: berths, clamps, thrusters, low power and the four to one points.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {portGap} from '../portMaw.js'
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit placeUnit layPort facTurn portFire shieldsNow halves output torpStr capacity983 column50 LIMIT_ zonesOf alive reach vp'.split(' '))
const fixed=async(v,f)=>{const real=Math.random;Math.random=()=>v;try{return await f()}finally{Math.random=real}}
a.newGame();const g=a.G;Object.assign(g,{scen:'fan80121',atk:1,auto:true,turn:1,phase:'deploy',terrain:[],ships:[],units:[],waves:[],salvos:[],blasts:[],cmd:[null,null],build:null})
g.fleets=[{list:'gothic',total294:2000},{list:'incursion',total294:500}]
assert.equal(a.LIMIT_(0),2000);assert.equal(a.LIMIT_(1),500)
for(const h of [['lunar'],['dictator'],['emperor'],['lunar'],['dauntless'],['dominator'],['sword','sword','sword'],...Array(4).fill(['cobra','cobra','cobra','cobra'])])a.musterUnit(g.fleets[0],0,{name:h[0]+g.units.length,ships:h.map((c,i)=>[c,c+i])})
await a.layPort()
const port=g.ships.find(s=>s.portMaw),docked=g.ships.filter(s=>s.berthed)
assert.equal(docked.length,6+3+16);assert(g.units.every(u=>u.placed));assert.equal(port.team,2)
for(const s of docked){assert(portGap(s)>=0);assert(Math.abs(s.x)<9&&Math.abs(s.z)<6,s.name);for(const q of docked)if(q!==s)assert(Math.hypot(q.x-s.x,q.z-s.z)>=q.base+s.base-1e-6,s.name+' on '+q.name)}
const s=docked[0],w=s.weapons.find(q=>q.fp)
assert.equal(a.shieldsNow(s),0);assert.equal(a.output(s,8,0),4);assert.equal(a.column50(s,'left'),0);assert.equal(a.torpStr([s]),3)
g.phase='enemy';g.actor=1
const foe=a.musterUnit(g.fleets[1],1,{name:'F',ships:[['murder','F']]}).ships[0];a.placeUnit(foe.unit,{yaw:0,div:0,spots:[{s:foe,x:0,z:5.8}]})
assert(!a.reach(foe,foe.weapons.find(q=>q.fp),port),'the station is no target')
// a 1 holds every clamp; a 6 opens them all, and it takes two turns of thrusters to get clear
await fixed(.01,()=>a.facTurn(0));assert(docked.every(q=>q.berthed&&q.moved))
const gap=portGap(s);await fixed(.99,()=>a.facTurn(0));assert(docked.every(q=>!q.berthed));assert.equal(a.shieldsNow(s),s.shields);assert.equal(a.output(s,8,0),8)
assert(Math.abs(portGap(s)-gap-.5)<1e-6);assert(s.moved)
await fixed(.01,()=>a.facTurn(0));assert(portGap(s)>=1);for(const q of g.ships)q.moved=false
await fixed(.01,()=>a.facTurn(0));assert(!s.moved&&!s.thrusting)
// low power: one hit on a 4+, only in the defender's phase and only within 30cm of the station
const marks=()=>g.blasts.length;await fixed(.99,()=>a.portFire(1));assert.equal(marks(),0);await fixed(.99,()=>a.portFire(0));assert.equal(marks(),1)
a.placeUnit(foe.unit,{yaw:0,div:0,spots:[{s:foe,x:8.5,z:0}]});g.blasts.length=0;await fixed(.99,()=>a.portFire(0));assert.equal(marks(),0)
console.log('Port Maw stands')
