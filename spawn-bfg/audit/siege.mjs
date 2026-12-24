// The Siege, BFG Magazine 9: the fort's price, its ring, the groups and their arrivals.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {siegePoints,siegeGroups,siegeForts} from '../siege.js'
import {sheetStop,sheetResult} from '../sheetGoals.js'
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit placeUnit laySiege siegeRelief zonesOf braceChance LIMIT_ siegeCore alive SC defaultBuild buildWhy buildPts'.split(' '))
assert.equal(siegePoints(3,1400,1500,500),90+375);assert.equal(siegePoints(1,1500,1500,40),70-30+30)
assert.deepEqual(siegeForts(true,null),['dormant490','blackstone'])
const api={alive:s=>!s.dead&&!s.off,reserves:()=>[],crippled:s=>s.hp<=s.maxHp/2}
for(const [list,core,cost] of [['gothic',null,400],['gothic','citadel304',875],['crusade','cloister304',875],['incursion','blackstone',750],['harvest',null,400],['craftworld',null,400]]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan80201',atk:1,auto:true,turn:1,phase:'deploy',terrain:[],ships:[],units:[],waves:[],salvos:[],cmd:[null,null],agreed:1500,pointsKey:'fan80201',build:null})
 g.fleets=[{list,core,total294:1500-cost},{list:'incursion',total294:1500}]
 assert.equal(a.LIMIT_(0),1500-cost);assert.equal(a.LIMIT_(1),1500)
 const hull={crusade:'smstrike',incursion:'murder',harvest:'scythe',craftworld:'dragon4'}[list]??'lunar'
 for(let i=0;i<6;i++)a.musterUnit(g.fleets[0],0,{name:'D'+i,ships:[[hull,'D'+i]]})
 await a.laySiege()
 const fort=g.ships.find(s=>s.marked);assert.equal(fort.cls,core??'dormant490');assert.equal(fort.x,0);assert(a.alive(fort))
 const n=siegeGroups(fort.cls);assert.equal(g.beacons.length,n-1);assert((n===5?[1,2]:[3]).includes(g.units.filter(u=>!u.placed).length))
 for(const s of g.ships)if(s.fixed&&s!==fort&&!s.off)assert(Math.hypot(s.x,s.z)<=6&&Math.abs(s.z)<=4.5,s.name)
 const z=a.zonesOf(0,g.units.find(u=>!u.placed))[0];assert.equal(z.ring.band,2)
 // nothing on turn one for a Blackstone; then one group an End phase, never on the attacker's edge or within 60cm
 g.siegeEdge=1;const foe=a.musterUnit(g.fleets[1],1,{name:'F',ships:[['murder','F']]});a.placeUnit(foe,{yaw:0,div:0,spots:[{s:foe.ships[0],x:8,z:0}]})
 const down=()=>g.beacons.filter(c=>c.done).length
 await a.siegeRelief(0);assert.equal(down(),n===5?1:0);g.turn=2;await a.siegeRelief(0);assert.equal(down(),n===5?2:1)
 for(const c of g.beacons.filter(c=>c.done))for(const s of c.us.flatMap(u=>u.ships)){assert(!s.off);assert(Math.hypot(s.x-8,s.z)>=6,'too near '+s.x+','+s.z);assert(s.z<4.5)}
 // the battle turns on the fort alone
 const r=a.SC().fan;assert(!sheetStop(r,g,1,api));assert.equal(sheetResult(r,g,1,0,null,api),0)
 fort.dead=true;assert(sheetStop(r,g,1,api));assert.equal(sheetResult(r,g,1,0,null,api),1)
}
console.log('the siege holds')
