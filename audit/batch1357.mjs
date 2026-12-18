import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','inhabited1357','biosphere1357']);a.newGame();Object.assign(a.G,{scen:'fan50202',auto:false,ter:{}})
for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){
 const dice=[i,j,3,4,6,6],q=a.inhabited1357(()=>dice.shift());assert(q.name);assert.equal(q.retries,[6,7].includes(i+j)?2:0);assert.equal(q.name,['','','Forge World','Hive World','Civilised World','Civilised World','Penal Colony','Penal Colony','Agri-World','Agri-World','Mining World','Mining World','Penal Colony'][i+j])}
for(const b of [true,false]){await a.biosphere1357(()=>b,()=>1);assert.equal(a.G.ter.zone,b?3:2);assert.equal(a.G.planet1357.name,'Forge World')}
console.log('36 starts and both biosphere choices')
