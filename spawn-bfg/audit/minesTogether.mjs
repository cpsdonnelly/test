/* However many mines are on the table, moving them takes one short glide, and each ends 10cm nearer its target. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['clock','G','newGame','musterUnit','huntMines','orbitalMine'])
async function run(n,x){
 globalThis.bfgBench={};a.newGame();const g=a.G
 Object.assign(g,{sel:0,phase:'ordnance',actor:0,atk:0,scen:'fleet',ships:[],units:[],fleets:[],turn:5,first:0,cmd:[null,null],terrain:[],waves:[],salvos:[],mines:[],blasts:[],failed:[false,false]})
 for(const team of [0,1]){const f={list:team?'despoilers':'expedition',units:[]};g.fleets.push(f);a.musterUnit(f,team,{name:'U'+team,ships:[[team?'murder':'hero4','S'+team]]})}
 g.ships.forEach(s=>Object.assign(s,{off:false,x:s.team?6:-6,z:0,moved:true}))
 for(let i=0;i<n;i++)a.orbitalMine(0,x,i*.02,'orbmine')
 const from=g.mines.map(m=>[m.x,m.z]),t=a.clock;await a.huntMines(0);return {g,from,time:a.clock-t}
}
for(const n of [1,12,48]){
 const {g,from,time}=await run(n,-5);assert(time<.5,n+' mines took '+time+'s')
 g.mines.forEach((m,i)=>{assert(Math.abs(Math.hypot(m.x-from[i][0],m.z-from[i][1])-1)<1e-6);assert(Math.abs(m.body.at.x-m.x)<1e-6&&Math.abs(m.tag.at.z-m.z)<1e-6)})
}
const hit=await run(6,5.2);assert(hit.g.mines.length<6,'mines in reach still strike');assert(hit.g.mines.every(m=>Math.abs((m.body.at.x??m.body.at[1])-m.x)<1e-6))   /* a mine that never moved keeps its list */
console.log('Forty-eight mines move as quickly as one, 10cm each, and those in reach still strike')
