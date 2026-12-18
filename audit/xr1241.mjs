import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame('newGame G musterUnit speedM arcPower68 mdsFire mdsStart braceChance canOrder'.split(' '));let n=0
for(const team of [0,1]){
 a.newGame();const g=Object.assign(a.G,{turn:1,mode:0,scen:'ambush',auto:true,atk:1-team,phase:'shoot',fleets:[{},{}]});const s=a.musterUnit({team,list:'gothic'},team,{name:'Crew',ships:[['lunar','Crew']]}).ships[0];s.off=false;s.braceTried=new Set();s.ld=9;assert(!a.canOrder(s));const by={team:1-team,name:'attack'};await a.braceChance(s,by,20);assert(s.braceTried.has(by)||s.braced);n++
 s.ups=['energy'];for(const speed of [10,15,20,25])for(const slow of [0,1,3])for(const thrusters of [0,1])for(const hp of [1,8]){Object.assign(s,{speed,hp});Object.assign(s.crit,{slow,thrusters});const expected=Math.max(Math.min(15,speed),speed-slow*5-thrusters*10-(hp===1?5:0));assert(Math.abs(a.speedM(s)*10-expected)<.001);n++}
 s.ups=['tesla67'];for(let fp=1;fp<=15;fp++)for(let k=1;k<=4;k++){assert.equal(a.arcPower68(s,{closing:true,fp,arcs:Array(k).fill('front')}),Math.floor(Math.ceil(fp*1.5)/k));n++}
 Object.assign(s,{fortress:true,mds:1,hp:1});await a.mdsStart(team);assert.equal(s.mds,0);s.mds=3;await a.mdsFire(s,[1,0]);assert.equal(s.mds,0);n+=2
}console.log(n,'C10 Ambush, energy, Tesla and charge loss probes')
