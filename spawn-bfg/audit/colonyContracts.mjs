import {loadGame} from './loadgame.mjs'
import {wingOptions,colonyRoster,heldIntact} from '../colonyFleet.js'
import {colonyHulls} from '../rules.js'
import {draw253} from '../fittings253.js'
import assert from 'node:assert/strict'
const a=await loadGame('newGame G muster fleetOf layout placeUnit buildPts canLeave50 cmdLd navigation257 boardMods raidMod disengageLd pack385 unpack385 alive hurt onTable sideOf'.split(' '))
globalThis.bfgBench={}
const seen=new Set()
for(const atk of [0,1])for(const [i,w] of wingOptions.entries()){
 a.newGame();const team=1-atk,g=Object.assign(a.G,{scen:'fan80002',atk,actor:team,mode:0,phase:'deploy',auto:true})
 const list=colonyRoster(team,i),patrol={list:'gothic',team:atk,cmd:false,units:[{ships:['lunar'],up:[]}]}
 assert.equal(a.sideOf(list),'DIASPOREX');assert.equal(a.buildPts(list),w.price);assert(w.price<=250)
 a.muster([0,1].map(t=>a.fleetOf(t===team?list:patrol)))
 const mice=g.ships.filter(s=>s.team===team),enemy=g.ships.find(s=>s.team===atk)
 for(const u of g.units.filter(u=>u.team===team).reverse()){
  const spot=a.layout(u,[0,0]);assert(spot.ok);a.placeUnit(u,spot)
 }
 enemy.off=false;enemy.x=8;enemy.z=0
 const s=mice[0]
 for(const q of mice){
  seen.add(q.cls);assert.equal(q.faction,'diasporex');assert(colonyHulls[q.cls]);assert.equal(q.pts,colonyHulls[q.cls].pts)
  assert([7,8,9].includes(q.ld));assert.equal(q.thing.colonyHull,draw253(q.cls).colonyHull)
  for(const m of mice)if(q!==m){const d=Math.hypot(m.x-q.x,m.z-q.z);assert(d<=1&&d>=q.base+m.base)}
  assert.equal(a.navigation257(q),10);assert.equal(a.navigation257(q,true),10)
  assert.equal(a.raidMod(enemy,q),-1);assert.equal(a.raidMod(q,enemy),0)
 }
 assert.deepEqual(a.boardMods(enemy,s,[enemy],4,4),{ma:-1,md:0});assert.deepEqual(a.boardMods(s,enemy,[s],4,4),{ma:0,md:-1})
 for(const q of mice)q.ld=7
 assert.equal(a.disengageLd(s).ld,8);enemy.order='lock';assert.equal(a.cmdLd(s),mice.some(q=>q.contactRelay)?9:8)
 g.turn=10;assert(!a.canLeave50(s));assert.equal(heldIntact(mice,team,10,a.alive,a.onTable,a.hurt),undefined)
 g.turn=11;assert(a.canLeave50(s));assert(heldIntact(mice,team,11,a.alive,a.onTable,a.hurt))
 const save=a.unpack385(a.pack385({ships:mice}));assert.equal(save.ships[0].cls,s.cls)
 for(const q of mice)q.dead=true
 assert.equal(heldIntact(mice,team,11,a.alive,a.onTable,a.hurt),false)
}
assert.equal(seen.size,8)
for(const cls of ['firestorm','sword']){
 const save=a.unpack385(a.pack385({ships:[{cls,title:'Diasporex Terran escort',hp:0,ld:7,thing:{[cls]:true},weapons:[{fired:true}]}]}))
 const s=save.ships[0];assert(s.thing.colonyHull&&!s.thing[cls]);assert(s.weapons[0].fired&&s.hp===0&&s.ld===7)
}
console.log('Six wing presets, both seats, deployment, 8 class IDs, command, navigation, boarding, withdrawal, restore')
