/* Eliarenath's Gift, Warp Rift 11: markers, belts, the lure and the two subplots. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {gift,giftBonus,giftFields,giftMarkerAllowed,giftMarkers,luring} from '../gift.js'
import {fan678} from '../fan678.js'

const laid=[];for(const p of giftMarkers){assert(giftMarkerAllowed(p.x,p.z,laid,9,6));laid.push(p)}
assert(!giftMarkerAllowed(-3.5,5,[],9,6)&&!giftMarkerAllowed(0,0,[],9,6)&&!giftMarkerAllowed(2,3,laid,9,6))
const rocks=giftFields(()=>3,()=>6,Math.random);assert.equal(rocks.length,16);assert.equal(rocks.filter(p=>p.x<3).length,6)
for(const p of rocks)assert(Math.hypot(p.x-gift.at.x,p.z)>=gift.rockGap)
const gone={off:true,disengaged:true,x:9.1};assert.equal(giftBonus([{team:1,lure:true,...gone}],1,0,9),100);assert.equal(giftBonus([{team:1,lure:true,...gone,x:-9.1}],1,0,9),0)
assert.equal(giftBonus([{team:0,...gone},{team:0,...gone}],0,0,9),200,'the first ship only');assert.equal(giftBonus([{team:1,...gone}],1,0,9),0)
assert(luring({lure:true},false)&&!luring({lure:true},true)&&!luring({},false));assert.equal(fan678.fan70116.defMoves,true)

globalThis.bfgBench={}
const a=await loadGame(['G','newGame','layGift','beaconReveal','beaconTurn','protected703','fleetOf','defaultBuild','muster','pool738'])
a.newGame();const g=a.G;Object.assign(g,{scen:'fan70116',atk:0,auto:true,turn:1,phase:'move',terrain:[]})
g.build={lists:[a.defaultBuild(0,'gothic'),a.defaultBuild(1,'greentide')]};a.muster(g.build.lists.map(a.fleetOf));await a.layGift()
const lure=g.ships.find(s=>s.lure),navy=g.ships.find(s=>s.name==='Daecis III');assert.equal(g.beacons.length,4)
navy.off=false /* he re-rolls once his ship is on the table */
assert.deepEqual([lure.ld,navy.ld,a.pool738(lure).rerolls,a.pool738(navy).title],[10,8,1,'Captain Durhan'])
assert(a.protected703(navy,lure)&&a.protected703(lure,navy),'no shots either way before the trap')
await a.beaconTurn(1);assert(!g.sprung,'markers only move on turn one')
Object.assign(navy,{off:false,x:g.beacons[0].x-2.9,z:g.beacons[0].z});a.beaconReveal(0);assert(g.sprung&&g.beacons[0].done)
assert(!a.protected703(navy,lure)&&!a.protected703(lure,navy))
console.log('Eliarenath’s Gift markers, lure and subplots passed')
