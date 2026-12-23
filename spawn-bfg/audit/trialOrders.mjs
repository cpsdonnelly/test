// Offline, staged outcomes; each reopen gets a fresh instance of the actual solo module.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const disk=new Map();let fail=false
Object.assign(globalThis,{storage:{read:async k=>disk.get(k),write:async(k,v)=>{if(fail)throw Error('simulated full disk');disk.set(k,new TextEncoder().encode(v))}},time:{now:0}})
const fresh=async()=>{
 const a=await loadGame(['campaignSetup','campaignTrial','campaignBook','G','newGame','records','saveService','writes28','readyLog','readFailure','openCampaign','recallCampaign','campaignStarter','prepareForces','recordCampaign','fleetOf','buildWhy','buildPts','muster','bind27','aftermath','offerSpoils','decideSpoils','resume33','appealStep','labels34','briefing375','LISTS','scars23','front','side91'])
 await new Promise(resolve=>setImmediate(resolve));a.newGame();a.G.phase='scenario';a.G.scenGo=()=>{a.G.phase='build'};return a
}
let a=await fresh(),ids=Object.keys(a.LISTS),bad=[]
const open=(a,id)=>{
 assert(a.openCampaign(id));const bb=a.G.build={side:0,lists:[]};a.recallCampaign(bb,id);assert.equal(bb.chart,1);assert.equal(bb.lists[0].list,id);return bb
}

import {trialOrders,trialPoints} from '../orders465.js'
globalThis.room={build:true}
for(const key of trialOrders){
 disk.clear();a=await fresh();const g=a.G,bb=open(a,'gothic'),[b,foe]=bb.lists
 const r=a.records.gothic={renown:1,hulls:{},turn:0,own:[0],rivals66:[6],war91:{enemy:foe.list,player:1,rival:1,games:0,cursor:0,bases:{},picks:[]}}
 g.scen=key;g.pointsKey=key;g.agreed=trialPoints(key);assert(!a.campaignTrial());bb.accept465={key,extra:true,raid:['fan90006','fan90411','fan30006','fan70106'].includes(key)};g.atk=0;a.campaignSetup();assert(a.campaignTrial());g.scriptedOrder=bb.accept465
 b.goal=1;a.bind27(b);a.recordCampaign(r,b,foe);g.roster27=structuredClone(b);const fleets=bb.lists.map(f=>a.fleetOf(f));g.build=null;a.muster(fleets);assert.equal(g.service,'gothic');assert(!g.practice385)
 for(const s of g.ships)s.unit.placed=true
 const ship=g.ships.find(s=>s.register&&!s.escort);ship.hp=1
 g.dest=1;g.result='VICTORY';g.phase='over';a.offerSpoils(200,0);if(g.scriptedOrder.raid)assert(!g.claimOffer);else a.decideSpoils(true);await a.writes28
 assert.equal(r.turn,1);assert.equal(r.own.includes(1),!g.scriptedOrder.raid);const next=await fresh();assert(next.records.gothic.hulls[ship.register].damage>0);console.log(key,'damage saved')
}
