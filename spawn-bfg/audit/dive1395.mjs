import {loadGame} from './loadgame.mjs'
import {conceal,contactPoint,driveTurn} from '../warpDrive.js'
import {setupByCode} from '../sheetSetup.js'
import {warpContact} from '../rules.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G muster fleetOf fleet1393 positions1393 moveMantis fitEmissary torpStr torpReady bayN alive alarm1394 canBoard canHit fire pack385 unpack385 relicScore480'.split(' '))
for(const atk of [0,1])for(const r of [3,4]){
 a.newGame()
 const g=Object.assign(a.G,{scen:'fan90502',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(a.fleet1393(t))))
 a.positions1393(0)
 const m=g.ships.find(q=>q.team===atk),d=g.ships.find(q=>q.cls==='city496')
 const probe={...m,off:false,crit:{}};a.fitEmissary(probe,false)
 assert.equal(probe.skin79,'marauderVolley');assert.equal(m.skin79,'mantisDive')
 for(let k=0;k<8;k++){
  const prow=k&1,port=(k>>1)&1,starboard=k>>2;Object.assign(probe.crit,{prow,port,starboard})
  assert.equal(a.torpReady(probe)?a.torpStr([probe]):0,7-prow*3-port*2-starboard*2)
 }
 assert.equal(a.bayN(probe),1);probe.crit.dorsal=1;assert.equal(a.bayN(probe),0)
 assert(m.warpDrive);conceal(m,()=>{});m.warpInitial=true
 const no=()=>assert.fail('unexpected die')
 await a.moveMantis(1-atk,no);assert(!g.marker1395)
 await a.moveMantis(atk,no);assert(!a.alive(m));assert.equal(g.marker1395.tauToken,warpContact)
 assert(!a.canHit(d,m));assert(!a.canHit(m,d));assert(!await a.fire(d,m));assert(!await a.fire(m,d))
 assert(!a.canBoard(m).length);assert(!a.canBoard(d).includes(m))
 await a.alarm1394(1-atk,no);await a.moveMantis(atk,no)
 const restored=a.unpack385(a.pack385({ships:[m],marker1395:g.marker1395}))
 assert(restored.ships[0].warpHidden);assert.equal(restored.marker1395.tauToken,warpContact)
 g.turn++;await a.moveMantis(atk,()=>r)
 assert(a.alive(m)&&!m.disengaged&&!m.unit.reserve&&!g.marker1395)
 assert.equal(m.driveBroken,r===4)
 assert.equal(a.relicScore480(m,false),r===4?15:0)
 assert.equal(a.relicScore480(m,true),150)
}
const board={width:9,depth:6}
assert.deepEqual(contactPoint({x:-4,z:0},5,0,false,board,2.5),{x:-1.5,z:0})
assert.deepEqual(contactPoint({},20,-12,true,board,2.5),{x:9,z:-6})
for(const code of ['10516','70111','10077','90502'])for(const r of [3,4]){
 const rule=setupByCode[code].drive
 const m={unit:{},x:1,z:1,base:.16},g={turn:rule.first-1}
 let asks=[],dice=[],points=[],placed
 const pop=q=>{assert(q.length,code);return q.shift()}
 const api={board,speed:2.5,cm:25,ai:false,ask:async()=>pop(asks),point:async()=>pop(points),roll:()=>pop(dice),marker:s=>({x:s.x,z:s.z}),remove(){},say(){},record(){},place(u,l){placed=l; m.off=false}}
 const next=()=>driveTurn(g,m,rule,api)
 if(rule.delay||rule.edge){conceal(m,api.remove);m.warpInitial=true}
 await next();g.turn++
 if(rule.delay){asks.push(false);await next();assert(!g.marker1395);g.turn++;asks.push(true)}
 if(!m.warpHidden){asks.push(true);dice.push(r);if(r===4){await next();assert(m.driveBroken&&!m.off&&!m.warpPenalty);g.turn++;await next();continue}}
 points.push([8,1]);await next();assert(m.off&&m.unit.reserve);assert.equal(m.x,rule.delay||rule.edge?8:3.5)
 await next();g.turn++;asks.push(false);points.push([-5,1]);await next();assert.equal(m.x,rule.delay||rule.edge?5.5:1)
 g.turn++;asks.push(true);points.push([m.x-1,m.z]);dice.push(r);await next()
 assert.equal(placed.yaw,Math.PI/2);assert(!m.off&&!m.unit.reserve&&!m.warpHidden);assert.equal(m.warpPenalty,r===4)
 assert(!asks.length&&!points.length&&!dice.length)
}
console.log('Mantis: both seats, four drive windows, hidden targeting, movement, saved contact and VP only')
