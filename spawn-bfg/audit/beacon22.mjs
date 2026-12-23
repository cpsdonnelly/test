import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G beaconSetup beaconTurn beaconEnd beaconReveal musterUnit zonesOf ringSetup'.split(' '))
for(const code of [10131,50116,60106,10202,10231,70206,60201,30002,30003,70116,90129,90066])for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan'+code,atk,auto:true,turn:1,phase:'enemy',terrain:[],ships:[],units:[],fleets:[{list:'gothic'},{list:'gothic'}],cmd:[null,null]})
 for(let t=0;t<2;t++)for(let j=0;j<5;j++)a.musterUnit(g.fleets[t],t,{name:'Ship '+j,ships:[['lunar','test']]})
 if(code===50116)await a.ringSetup(()=>1)
 await a.beaconSetup();if(code===10131){g.shortStrip=true;for(const t of [0,1]){let z=a.zonesOf(t,null,true)[0];assert.equal(z.x1-z.x0,4.5);assert.equal(z.z1-z.z0,1.5)}continue}
 assert(g.beacons.length);if(code===60106)assert(g.ships.filter(s=>s.cls==='lunar').every(s=>s.off))
 if(code===60201)g.beacons[0].called=true
 for(g.turn=1;g.turn<=30;g.turn++)for(let t=0;t<2;t++){await a.beaconTurn(t);await a.beaconEnd(t);a.beaconReveal(t)}
 assert(g.beacons.every(c=>c.done||!c.us.length));assert(!g.units.some(u=>u.reserve));console.log(code,atk,g.beacons.length)
}
