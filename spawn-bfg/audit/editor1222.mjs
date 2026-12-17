import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame('G newGame muster fleetOf fleet1071 position1071 fleet1073 setup1073 setup1150 graph1056 pack385 unpack385'.split(' '))
for(const atk of [0,1])for(const scen of ['fan10416','fan30202','fan70211']){
 a.newGame();const g=Object.assign(a.G,{scen,atk,turn:1,auto:true,phase:'move'});if(scen==='fan10416')await a.setup1150();else{a.muster([0,1].map(scen==='fan30202'?a.fleet1071:a.fleet1073).map(a.fleetOf));if(scen==='fan30202')a.position1071();else a.setup1073()}
 const q=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]);assert(!a.graph1056(q),a.graph1056(q));if(scen==='fan10416')q.terrain.push({...q.world1150});else if(scen==='fan30202')for(const u of q.ships)u.infiltrate1071=false;else q.ships[0].weapons=[];assert(a.graph1056(q))
}console.log('6 restored drafts plus malformed mission state')
