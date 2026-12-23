import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {scenarioRules} from '../scenarioHooks.js'
import {bringReserves} from '../reserveEntry.js'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','zonesOf','placeUnit','aiPlace','incoming'])
for(const team of [0,1]){
 a.newGame();const g=Object.assign(a.G,{scen:'fan20201',auto:true,turn:1,atk:team,units:[],ships:[],terrain:[],phase:'deploy',dep:{}})
 const [x,f,y,d]=[team,team,team,1-team].map((team,i)=>{const u={team,pts:200,ships:[]},s={team,unit:u,cmd:i===1,base:.16,hp:2,off:true};u.ships=[s];g.units.push(u);g.ships.push(s);return u})
 const r=scenarioRules(g);r.place(g,1-team,a.placeUnit);assert(f.placed&&x.reserve&&y.reserve);assert.equal(f.ships[0].x,0);a.aiPlace([d],1-team);assert(d.ships[0].x<=-6);assert.equal(a.incoming(team).action,'trap')
 const answers=[false,true,true,false];const enter=()=>bringReserves(g,team,{individual:true,isAI:()=>false,reserves:t=>g.units.filter(u=>u.team===t&&u.reserve),ask:()=>answers.shift(),aiPlace:a.aiPlace,say(){},play(){},sleep(){},winName:String})
 await enter();assert(x.reserve&&y.ships[0].x>7);assert.equal(r.trapBonus(g),50);g.turn=4;await enter();assert(x.ships[0].x>=0&&x.ships[0].z< -4.8);y.ships[0].dead=true;assert.equal(r.trapBonus(g),100)
}
console.log('both roles passed')
