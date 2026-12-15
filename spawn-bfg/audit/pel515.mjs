import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','pelFleet515','POINTS']);a.newGame();for(const auto of [false,true]){let arr=[true,...Array(9).fill(false),true,true,true,true,true,'alt',false,'alt',true];const f=await a.pelFleet515(0,()=>{assert(arr.length);return arr.shift()},auto);const pts=f.units.reduce((v,u)=>v+a.POINTS[u.ships[0][0]],40*f.fields);console.log(pts,f.fields);assert.equal(pts,auto?1500:300)}
