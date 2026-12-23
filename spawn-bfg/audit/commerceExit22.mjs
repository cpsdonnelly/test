import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame('newGame G moveShip pathFor musterUnit placeUnit vp crossesExit'.split(' '))
for(const team of [0,1])for(const [x,z,dx,dz,ok] of [[8.4,0,1,0,true],[8.4,3,1,0,true],[8.4,-3,1,0,true],[8.4,3.1,1,0,false],[8.4,-3.1,1,0,false],[-8.4,0,-1,0,false],[0,5.4,0,1,false],[0,-5.4,0,-1,false],[8.6,2.7,1,.6,true],[8.6,3.4,1,-.6,false]]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan40202',atk:1-team,turn:3,phase:'move',actor:team,ships:[],units:[],cmd:[null,null],fleets:[0,1].map(team=>({team,list:'gothic',units:[]})),terrain:[],mines:[],blasts:[],waves:[],salvos:[],auto:true,failed:[false,false]})
 const u=a.musterUnit(g.fleets[team],team,{ships:[['transport','Cargo']],name:'Convoy'}),s=u.ships[0];s.freight683=true
 a.placeUnit(u,{div:0,yaw:Math.atan2(-dx,-dz),spots:[{s,x,z}]})
 const p=a.pathFor(s,x+dx,z+dz);assert(p.valid&&p.off);assert(!a.crossesExit({...s,freight683:false},p));await a.moveShip(s,p)
 assert(s.off);assert.equal(!!s.escaped,ok);assert.equal(a.vp(team),ok?100:0);assert.equal(a.vp(1-team),0)
}
console.log('20 course exits and scoring checked')
import {cargoReport} from '../sheetGoals.js'
import {fan678} from '../fan678.js'
const cargo=[{dead:true},{disengaged:true},{escaped:true,disengaged:true},{}].map(s=>({...s,freight683:true}))
assert.equal(cargoReport(fan678.fan40202.fan,cargo,1).line,'1/4 escaped · 1 destroyed · 1 withdrew')
