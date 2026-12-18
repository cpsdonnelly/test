import fs from 'node:fs'
import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8');const reload=Function(src.slice(src.indexOf('const empty=u=>'),src.indexOf('function moveDuel('))+';return reload')();let n=0
for(const ld of [6,8,9,10])for(const request of [0,16,32,40,48])for(const other of [0,16,32,40,48])for(let x=1;x<=6;x++)for(let y=1;y<=6;y++){
 const results=[0,1].map(side=>{const fleets=[0,1].map(i=>[[{hp:1,ld:i===side?ld:8,weapons:[{torp:2,loaded:false}],request:i===side?request:other}]]);for(const [i,f] of fleets.entries()){const dice=i===side?[x,y]:[3,4];reload({dice:()=>dice.shift()||3},f,s=>s.request)}return fleets[side][0].reload});assert.equal(...results);n++}
console.log(n,'matched dice order checks per seat')
