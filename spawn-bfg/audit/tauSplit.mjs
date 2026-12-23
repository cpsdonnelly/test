import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {wrongDivision} from '../tauEmpire.js'
import {readFileSync} from 'node:fs'
const a=await loadGame(['newGame','G','LISTS','sharedCheck','buildWhy','defaultBuild','buildPts']);a.newGame();a.G.scen='fleet'
const s=readFileSync('online.js','utf8');const kit=Function('wrongDivision',s.slice(s.indexOf('const options=['),s.indexOf('let edit=null,wing'))+';return {options,availableRefits,clashHull1271,refit1285}')(wrongDivision)
const lines={merchantfleet:['explorer4','hero4','trader62','defender62','messenger4','orca4'],kororvesh:['custodian','protector','emissary','castellan','warden5']}
for(const [list,own] of Object.entries(lines)){
 const id=kit.options.findIndex(q=>q[1]===list)+1
 const blocked=lines[list==='merchantfleet'?'kororvesh':'merchantfleet']
 assert(own.every(c=>a.LISTS[list].ships.includes(c)));assert(kit.clashHull1271(list).every(c=>own.includes(c)))
 for(const i of kit.availableRefits(id,list))assert(!wrongDivision(kit.refit1285(0,id,i)))
 for(const team of [0,1]){
 const b=a.defaultBuild(team,list,true);console.log(list,team,a.buildPts(b),a.buildWhy(b),a.sharedCheck(b));assert(!a.buildWhy(b));assert(!a.sharedCheck(b))
 for(const c of blocked){assert(!a.LISTS[list].ships.includes(c));const f={...b,units:[...b.units,{ships:[c]}]};assert.match(a.buildWhy(f),/cannot join/);assert.match(a.sharedCheck(f),/cannot join/)}
 }
}
