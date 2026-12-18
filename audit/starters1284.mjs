import {loadGame} from './loadgame.mjs'
import fs from 'node:fs';import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','POINTS','CLASSES','fleetOf','buildPts','LISTS','clash235','buildWhy']);a.newGame();a.G.scen='fleet'
const s=fs.readFileSync('online.js','utf8'),h={points:a.POINTS,classes:a.CLASSES}
const {options,unpack,encode,clashFleet1271,variants1292,swaps1285}=Function('size1278',s.slice(s.indexOf('const options=['),s.indexOf('let edit=null,wing'))+';return {options,unpack,encode,clashFleet1271,variants1292,swaps1285}')(()=>4)
assert.equal(new Set(options.map(o=>o[1])).size,Object.keys(a.LISTS).length)
for(let list=13;list<=options.length;list++)for(let team of [0,1]){let b=unpack(h,{list,fit:Array(11).fill(0)},team);assert.equal(a.buildPts(b),1000,b.list);assert(a.fleetOf(b).units.length);for(const c of options[list-1][6]){assert(a.clash235(b).includes(c),c);let q=clashFleet1271(list,team,4);for(let u of q.units)u.ships=[c];assert(unpack(h,{list,fit:encode(q),clash1271:true},team),c)}}console.log('starter and Clash fits passed')
let n=0;for(let list=13;list<=options.length;list++)for(let i=1;i<=(list>=30?variants1292[list-30]:swaps1285[options[list-1][1]]).length;i++)for(let team of [0,1]){const b=unpack(h,{list,fit:[i,...Array(10).fill(0)]},team);assert.equal(a.buildPts(b),1000);assert(!a.buildWhy(b),b.list);n++}console.log(n,'swap seat cases')
const {refit1285}=Function(s.slice(s.indexOf('const options=['),s.indexOf('let edit=null,wing'))+';return {refit1285}')()
let cases1303=0
for(let list=13;list<=options.length;list++)for(let i=0;i<=(list>=30?variants1292[list-30]:swaps1285[options[list-1][1]]).length;i++){
 const b=JSON.parse(JSON.stringify(refit1285(0,list,i))),fit=new Uint8Array(11);fit[0]=b.change1285||0
 for(const team of [0,1])for(const resume of [true,false]){const got=unpack(h,{list,fit},team,resume);assert.deepEqual(got.units,b.units);assert.equal(got.rank,b.rank);assert.deepEqual(got.adm,b.adm)}cases1303++
}console.log(cases1303,'lineups match both seats on join and restore')
