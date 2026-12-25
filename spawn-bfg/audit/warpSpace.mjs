/* Warp Space: long shots, the strips and markers, ordnance limits, the Geller field and the end. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {collapses,inStrip,tideScore,warpShots,warpStrip} from '../warpSpace.js'
const near={m:{d:30}},far={m:{d:31}},seq=(...v)=>()=>v.shift()
let W=warpShots([near,far,far],m=>m.d,seq(3,4));assert.deepEqual([W.kept.length,W.lost.length,W.dice.length],[2,1,2],'one die for each weapon past 30cm')
assert.deepEqual(warpStrip(true,9,6),{x0:-7.5,x1:7.5,z0:-6,z1:-4.5});assert.deepEqual(warpStrip(false,9,6),{x0:-7.5,x1:7.5,z0:4.5,z1:6})
assert(!inStrip(warpStrip(true,9,6),8,-5));assert.equal(collapses({shieldsGone:true}),1);assert.equal(collapses({faction:'necrons',crit:{monument:2}}),2)
assert.equal(tideScore([{team:1,p:185},{team:0,p:900}],0,s=>s.p,()=>true),18)
globalThis.bfgBench={}
const a=await loadGame('G newGame defaultBuild fleetOf muster beaconSetup range45 torpReady baysReady canPort loadChoices afterDamage navigation257 vp maxTurns fire ordnancePhase inWarp warpAim'.split(' '))
for(const [x,y] of [['gothic','incursion'],['harvest','corsair'],['greentide','hivefleet'],['kabal5','expedition']]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan90129',atk:0,auto:true,build:{lists:[]},terrain:[],turn:1,phase:'enemy',effects:{flares:0,bursts:0}});g.limit112=8;assert(a.inWarp())
 a.muster([x,y].map((l,t)=>a.fleetOf(a.defaultBuild(t,l))));await a.beaconSetup()
 assert(g.ships.every(s=>s.unit.placed&&!s.unit.reserve&&!s.off),x+' '+y+' everyone is on the table')
 for(const c of g.beacons){assert(Math.abs(c.x)<=7.5&&Math.abs(c.z)>=4.5);assert(c.done)}
 for(const t of [0,1]){const c=g.beacons.filter(q=>q.team===t);assert(c.length>0&&c.length<=5);assert(c.every(q=>q.z*c[0].z>0))}
 for(const s of g.ships){assert(g.beacons.some(c=>c.team===s.team&&Math.hypot(c.x-s.x,c.z-s.z)<=1.0001),s.name+' within 10cm of a marker');assert(!a.canPort(s));assert(!a.baysReady(s)||s.demi499);assert(s.faction==='tyranids'?!a.torpReady(s):!a.loadChoices(s).includes('boarding'))}
 const s=g.ships.find(q=>q.team===0&&!q.escort),t=g.ships.find(q=>q.team===1&&!q.escort)
 assert.equal(a.range45(s,t,15),-2);assert.equal(a.range45(s,t,20),0)
 const roll=Math.random;Math.random=()=>0;assert(!await a.warpAim(s,40));t.shieldsGone=true;await a.afterDamage(t,s,{dmg:0,names:[]},false);Math.random=roll
 assert(t.dead,'a 1 on the Geller field');const base=a.vp(1);g.turn=9;assert(a.vp(1)>=base)
 console.log(x,y,g.beacons.length,'markers')
}
console.log('warp space holds');process.exit(0)
