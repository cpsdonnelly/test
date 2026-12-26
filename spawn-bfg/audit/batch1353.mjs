import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','rollDefenderReadiness','return1353','ldNow']);globalThis.bfgBench={left:true}
for(const atk of [0,1])for(let v=1;v<=6;v++){
a.newGame();const g=a.G;Object.assign(g,{scen:'fan50202',atk,auto:true});const team=1-atk,u={team,name:'Test',ships:[]};g.units=[u,{team:atk,ships:[]}];g.ships=u.ships=[0,1].map(x=>({team,unit:u,base:.15,bridge:0,ld:8,cls:'sword',x,z:0,weapons:[],ups:[],tag:{}}));let n=0;const roll=()=>{n++;return v};a.rollDefenderReadiness(roll);a.rollDefenderReadiness(roll);assert.equal(n,1);for(const s of u.ships){assert.equal(s.standby136,[2,3].includes(v));assert.equal(a.ldNow(s),[4,5].includes(v)?7:8)}if(v===1){await a.return1353(()=>2);await a.return1353(()=>1);assert(u.reserve);g.turn=2;await a.return1353(()=>2);assert(!u.reserve&&u.ships.every(s=>!s.off&&s.z< -5))}g.turn=2;assert.equal(a.ldNow(u.ships[0]),8)}console.log('12 readiness cases, both seats')
