/* The Hammer Needs an Anvil, Warp Rift 34: where Lart hides, searches, raids, the escape pod and the endings. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {lartFate,lartSuspects,lartWinner,podHeld,podStep,sparesLart} from '../hammer.js'

const crowe=(o={})=>({huntsLart:true,team:0,x:0,...o}),boat=(o={})=>({lartFleet:true,team:1,x:0,hp:1,escort:true,...o})
const fate=(c,l,g={})=>lartFate({ships:[crowe(c),boat({lart:true,...l})],...g},9)
assert.equal(fate(),'');assert.equal(fate({},{off:true,x:-9.2}),'escaped');assert.equal(fate({},{off:true,x:9.2}),'gone')
assert.equal(fate({dead:true}),'free');assert.equal(fate({},{dead:true}),'gone');assert.equal(fate({},{dead:true},{pod:{x:0,z:0}}),'')
assert.equal(fate({},{},{lartTaken:true}),'taken');assert.equal(fate({},{dead:true},{podAway:true}),'escaped')
assert.deepEqual(['taken','escaped','free','gone'].map(f=>lartWinner(f,0)),[0,1,1,null])
const all=[boat({searched:true}),boat({lart:true}),boat()],up=s=>!s.dead
assert.equal(lartSuspects(all,up).length,2,'the computer does not know which');all[1].lartShown=true;assert.deepEqual(lartSuspects(all,up),[all[1]])
assert(sparesLart({team:0},boat(),0)&&!sparesLart({team:0},boat({searched:true}),0)&&!sparesLart({team:0},boat({escort:false,hp:8}),0))
assert.deepEqual(podStep({x:0,z:0},{x:-4,z:0}),{x:-1.5,z:0});assert.deepEqual(podStep({x:0,z:0},{x:-1,z:0}),{x:-1,z:0})
assert(podHeld({x:0,z:0},[{x:.2,z:0}])&&!podHeld({x:0,z:0},[{x:.5,z:0}]))

globalThis.bfgBench={}
const a=await loadGame(['G','newGame','musterUnit','placeUnit','fleetOf','defaultBuild','boardedLart','hullLoss','podFlight','catchPod'])
a.newGame();const g=a.G;Object.assign(g,{scen:'fan30036',atk:0,auto:true,turn:3,phase:'move',ships:[],units:[],terrain:[],waves:[]})
g.build={lists:[a.defaultBuild(0,'gothic'),a.defaultBuild(1,'gothic')]};g.fleets=g.build.lists.map(a.fleetOf)
const lay=(team,cls,x,o)=>{const u=a.musterUnit(g.fleets[team],team,{name:cls,ships:[[cls,cls]]}),s=u.ships[0];a.placeUnit(u,{spots:[{s,x,z:0}],yaw:0,div:0});return Object.assign(s,o)}
const df=lay(0,'lunar',6,{huntsLart:true}),one=lay(1,'transport',0,{lartFleet:true,lart:true}),two=lay(1,'transport',-2,{lartFleet:true}),three=lay(1,'transport',5,{lartFleet:true})
assert.equal(a.boardedLart(three),false);assert(three.searched&&!g.lartTaken)
a.hullLoss(one,1,true);assert(one.lartShown&&g.pod?.x===0,'a raid that destroys his ship launches the pod')
one.dead=true;await a.podFlight(0);assert.equal(g.pod.x,0);await a.podFlight(1);assert.equal(g.pod.x,-1.5);await a.podFlight(1)
assert(!g.pod&&two.lart&&!one.lart,'it docks with the nearest friendly ship')
a.hullLoss(two,1,true);two.dead=true;a.catchPod(df,{pts:[[6,0],[2,0]]});assert(!g.lartTaken);a.catchPod(df,{pts:[[2,0],[-3,0]]});assert(g.lartTaken&&!g.pod)
console.log('Lart’s hiding place, searches, escape pod and endings passed')
