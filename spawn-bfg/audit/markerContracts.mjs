import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {directShot,markerPass} from '../rules.js'
import {draw253} from '../fittings253.js'
globalThis.bfgBench={seatLabels:['A','B']}
const a=await loadGame('newGame G muster fleetOf tale709 placeUnit saveShuttle evShot sharpVolley canHit finalCol757 moveRules fire pack385 unpack385'.split(' '))
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,`${x} ≠ ${y}`)
for(const atk of [0,1])for(const garit of [true,false]){
 a.newGame();const g=Object.assign(a.G,{scen:garit?'fan30106':'fan40131',atk,auto:true,actor:atk,mode:0,turn:1,phase:'shoot',terrain:[],units:[],ships:[],cmd:[null,null]})
 a.muster([0,1].map(t=>a.fleetOf(a.tale709(t))))
 const pilot=g.ships.find(q=>q.team!==atk),foe=g.ships.find(q=>q.team===atk)
 for(const s of [pilot,foe]){a.placeUnit(s.unit,{yaw:0,spots:[{s,x:0,z:s===pilot?-1:0}],div:0});s.tag={text:''}}
 assert.equal(pilot.cls,garit?'garitShuttle':'lytanShuttle');assert.equal(foe.cls,garit?'barracudaMarker':'trader62')
 assert.equal(pilot.speed,garit?20:15);assert.equal(pilot.hp,1);near(pilot.base,.1)
 for(const c of [-5,0,2,4,7])assert.equal(a.finalCol757(pilot,c),4)
 for(let v=1;v<=6;v++)assert.equal(a.saveShuttle(pilot,foe,true,()=>v),v>=4)
 assert(!a.saveShuttle(pilot,pilot,true,()=>6));assert(!a.saveShuttle(pilot,foe,false,()=>6))
 if(!garit){assert(!pilot.weapons.length);assert(a.canHit(foe,pilot));continue}
 assert.equal(foe.speed,25)
 for(const [s,t,n] of [[pilot,foe,6],[foe,pilot,5]]){
  const w=s.weapons[0];assert(!w.lance&&!w.fp);assert.equal(w.direct,n);assert.equal(w.range,15)
  assert.equal(draw253(s.cls).tauToken,s.token);assert.equal(a.moveRules(s).max,s.speed*.1)
  for(let v=1;v<=6;v++)assert.equal(directShot(w,v).hit,v>=n)
  const z=t.z;t.z=s.z+1.501;assert(!a.canHit(s,t));t.z=s.z+1.5;assert(a.canHit(s,t));t.z=z
  near(a.evShot(s,t),(7-n)/6*markerPass(t));near(a.sharpVolley(s,t)[1],(7-n)/6)
 }
 const rnd=Math.random;Math.random=()=>.999
 try{
  assert(await a.fire(foe,pilot));assert.equal(g.dice[0].need,5);assert.equal(pilot.hp,1);assert(foe.weapons[0].fired)
  assert(await a.fire(pilot,foe));assert.equal(g.dice[0].need,6);assert(foe.dead);assert(!g.blasts.length)
 }finally{Math.random=rnd}
 const prev={cls:'orca4',pilot709:true,marker713:true,hp:1,weapons:[{fired:true,lance:1}]}
 const restored=a.unpack385(a.pack385({ships:[prev]})).ships[0];assert.equal(restored.cls,'garitShuttle');assert(restored.weapons[0].fired&&restored.weapons[0].direct===6)
}
console.log('Both seats: two shuttle profiles, direct dice, range, jinx, AI, fire, legacy load')
