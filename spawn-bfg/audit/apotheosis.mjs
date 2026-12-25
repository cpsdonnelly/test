/* Apotheosis: the corners, the stations, landing troops, the eight point lead, the Venturer and Ahriman. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {alurmen,conqueror,cornerLeg,inCorner,landing,nearestMark,stationCount} from '../apotheosis.js'
assert(Math.abs(cornerLeg-4.641)<.001)
assert(inCorner(false,-8.9,-5.9)&&!inCorner(false,-5,-4)&&inCorner(true,8.9,-5.9)&&!inCorner(true,-8.9,-5.9))
for(const [x,z] of [[-9+cornerLeg,-6],[-9,-6+cornerLeg]])assert(Math.abs(Math.hypot(x-alurmen.x,z-alurmen.z)-10)<.001,'100cm lines')
assert.equal(stationCount(3000),6)
const quiet={hp:8,maxHp:8,order:null,braced:0},far={edge:20,station:Infinity}
assert.equal(landing(quiet,far),2);assert.equal(landing({...quiet,hp:4},far),1)
assert.equal(landing(quiet,{edge:20,station:45}),0);assert.equal(landing(quiet,{edge:31,station:99}),0)
assert.equal(landing({...quiet,order:'lock'},far),0);assert.equal(landing({...quiet,braced:3},far),0);assert.equal(landing({...quiet,escort:true},far),0)
assert.equal(conqueror([9,2]),null);assert.equal(conqueror([10,2]),0);assert.equal(conqueror([0,8]),1)
const ship=d=>({d,ship:true}),torp=d=>({d,ship:false})
assert.equal(nearestMark([ship(46)],()=>1),null);assert.equal(nearestMark([torp(31),ship(40)],()=>1).d,40)
assert.equal(nearestMark([{d:5,fighters:true},torp(12),ship(20)],()=>1).d,12)
globalThis.bfgBench={}
const a=await loadGame('G newGame defaultBuild patrolStarter buildPts buildWhy LISTS CLASSES musterUnit placeUnit layAlurmen manAlurmen enemy230 facSave venturerAid over zonesOf landTroops sorcerer missionPlan thrustDice PRESETS isRace LO'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'fan60101',atk:0,auto:true,build:{lists:[]}})
assert(a.missionPlan().alurmen&&a.isRace())
for(const [t,list] of [[0,'incursion'],...Object.keys(a.LISTS).map(k=>[1,k])]){
 let b,why
 try{b=a.patrolStarter(t,list);why=a.buildWhy(b)}catch(e){why='THROWS '+e.message}
 const carries=b?.units.some(u=>u.ships.some(c=>a.CLASSES[c]?.transport))
 if(why||t===0||list==='gothic'||carries||a.buildPts(b)<2700)console.log(t,list,b&&a.buildPts(b),why||'ok',carries?'TRANSPORTS':'')
}
console.log('apotheosis holds');process.exit(0)
