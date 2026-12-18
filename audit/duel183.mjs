import fs from 'node:fs'
import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8'), check=Function(src.slice(src.indexOf('const empty=u=>'),src.indexOf('function moveDuel('))+';return reload')()
let n=0;for(let mask=1;mask<8;mask++)for(const roll of [1,4,5,6])for(const cmd of [0,8,16,32,40,48]){
const group=[1,2].map(()=>({ld:8,hp:3,weapons:['torp','bays','mine'].map((k,i)=>({[k]:2,loaded:!(mask&(1<<i))}))}));check({dice:()=>roll},[group],()=>cmd);for(const s of group)s.weapons.forEach((w,i)=>assert.equal(w.loaded,!((mask&(1<<i)))||(!cmd&&roll<=4)));n++}console.log(n,'mixed reload order checks')
