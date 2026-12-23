import {loadGame} from './loadgame.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import * as mines from '../mineFits.js'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','POINTS','CLASSES','fleetOf','commandMenu','buildPts','LISTS']);a.newGame();a.G.scen='fleet'
const s=fs.readFileSync('online.js','utf8'),h={commandMenu:a.commandMenu,points:a.POINTS,classes:a.CLASSES,quota:()=>''}
const {roster,encode,inspect,unpack}=Function('allowed46','fee46','limit46',s.slice(s.indexOf('const options=['),s.indexOf('let edit=null,wing'))+';return {roster,encode,inspect,unpack}')(mines.allowed46,mines.fee46,mines.limit46)
for(const list of [11,12])for(const t of [0,1]){const b=roster(t,list);assert.equal(inspect(h,b).total,1000);assert.equal(a.buildPts(b),1000);assert.equal(a.fleetOf(b).cmd.ld,list===11?10:9);const fit=encode(b);assert.deepEqual(encode(unpack(h,{list,fit},t)),fit);fit[0]=2;assert(!unpack(h,{list,fit},t));}
console.log('two starter prices, both commands and fit roundtrips, both seats')
const dog=Function('let turn=1;'+s.slice(s.indexOf('function strip('),s.indexOf('function boats1064'))+s.slice(s.indexOf('function fighters1280'),s.indexOf('function sweep('))+';return dogfight1280')(),m={n:3,f:0,hawk1280:true},B={dice:()=>4};dog(B,m,3);assert.equal(m.n,3);dog(B,m,3);assert.equal(m.n,0)
// Measure the advancing marker, not the order label or the launch vector alone.
const flight=Function('spawn','dist',`let turn=1,localThings=[];${s.slice(s.indexOf('function launchWave('),s.indexOf('function pick67('))};return {launchWave,sweep}`)(q=>q,(p,q)=>Math.hypot(p.x-q.x,p.z-q.z))
for(const team of [0,1])for(const raid of [true,false])for(const marine1279 of [true,false]){
 const from={team,x:team?5:-5,z:0,marine1279},to={team:1-team,x:-from.x,z:0,hp:6},board={ships:[],waves:[],mines:[],terrain:[],mineId:0}
 flight.launchWave(board,from,to,{bays:2},2,false,raid)
 const wave=board.waves[0],expected=raid&&!marine1279?30:20
 assert.equal(Math.abs(wave.dx)*10,expected)
 for(let leg=1;leg<=2;leg++){
  flight.sweep({},board,false,null,wave,null)
  assert.equal(Math.abs(wave.x-from.x)*10,expected*leg)
 }
}
console.log('both sides, two open-space sweeps each: TH raid and bomb 20cm, regular raid 30cm')
