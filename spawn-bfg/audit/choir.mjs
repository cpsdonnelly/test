/* Choir of a Thousand Voices, Warp Rift 9 p.31-33: the rite, the exits, the markers and the four endings. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {choirWinner,markerAllowed,markerSpots,riteTarget,riteWorks,strandsBlackShip} from '../choir.js'
import {limitIssue,sideLimits} from '../fleetLimits.js'

const ship=(o={})=>({choirShip:true,team:1,quest:1,x:-8,z:0,...o})
for(const [raid,v,ok] of [[1,6,false],[2,3,false],[2,4,true],[6,6,true]])assert.equal(riteWorks(raid,v),ok)
assert(riteTarget({team:0,x:-6.5,z:0},[ship()]));assert.equal(riteTarget({team:0,x:-6.4,z:0},[ship()]),null)
assert.equal(riteTarget({team:0,x:-8,z:0},[ship({team:0})]),null)
assert(strandsBlackShip(ship(),0,true,9)&&!strandsBlackShip(ship(),9.1,true,9));assert(strandsBlackShip(ship({quest:-1}),9.1,true,9)&&!strandsBlackShip({x:0},0,true,9))
for(const [s,winner] of [[{off:true},1],[{dead:true,defiled:true},1],[{dead:true},0],[{off:true,defiled:true},0],[{},null]])assert.equal(choirWinner([ship(s)],0),winner)
const spots=markerSpots(4,[{x:-8.5,z:0},{x:-7,z:1}],9,6);assert.equal(spots.length,4)
for(const [x,z] of spots)assert(markerAllowed(x,z,[{x:-8.5,z:0},{x:-7,z:1}])&&Math.abs(z)===5.8)

const kind=c=>({sword:'esc',lunar:'cr'})[c],b=u=>({units:u.map(ships=>({ships}))}),api={kindOf:kind,facOf:()=>'imperial',price:()=>1,total:()=>1}
assert.match(limitIssue(sideLimits('fan90066',false),b([['lunar'],['lunar'],Array(3).fill('sword'),Array(2).fill('sword')]),api),/single squadron/)
assert.equal(limitIssue(sideLimits('fan90066',false),b([['lunar'],['lunar'],Array(5).fill('sword')]),api),'')

globalThis.bfgBench={}
const a=await loadGame(['G','newGame','desecrate','musterUnit','placeUnit','fleetOf','defaultBuild'])
a.newGame();const g=a.G;Object.assign(g,{scen:'fan90066',atk:0,auto:true,turn:3,phase:'move',ships:[],units:[],terrain:[]})
g.build={lists:[a.defaultBuild(0,'incursion'),a.defaultBuild(1,'gothic')]};g.fleets=g.build.lists.map(a.fleetOf)
const lay=(team,cls,x)=>{const u=a.musterUnit(g.fleets[team],team,{name:cls,ships:[[cls,cls]]}),s=u.ships[0];a.placeUnit(u,{spots:[{s,x,z:0}],yaw:-Math.PI/2,div:0});return s}
const raider=lay(0,'murder',2),black=lay(1,'starLiner',1);Object.assign(black,{choirShip:true,quest:1})
assert.equal(await a.desecrate(raider),false,'shields stop the rite');black.shieldsGone=true
const hits=black.hp;let tries=0;while(!black.defiled&&tries++<200)assert(await a.desecrate(raider))
assert(black.defiled&&black.team===0&&black.unit.team===0&&black.quest===-1&&black.hp===hits,'a daemon ship, undamaged, heading home')
assert(black.moved);assert.equal(await a.desecrate(raider),false)
console.log('Black Ship rite, exits, markers and endings passed')
