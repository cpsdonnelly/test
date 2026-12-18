// Run from project root. Exercise live duel helpers in isolation, not a mock course solver.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const s=fs.readFileSync('online.js','utf8'),part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const {reload,course,crosses,reduced,sweep}=Function('radius','snapshot','destroy',`let turn=2,localThings=[];${part('const dist=(s,t)','function snapshot')}${part('function strip(m','function launchWave')}${part('function entry(x','function pick67')}return {reload,course,crosses,reduced,sweep}`)(()=>.16,()=>{},()=>{})
const ship=()=>({x:0,z:0,yaw:0,team:0,j:0,pivot:10,turn:45,hp:8,max:8,speed:20,weapons:[{torp:6},{bays:4},{mine:4}]})
for(const key of [0,8,16,24,32,40,48])for(const roll of [2,6]){
 const a=ship(),pass=roll===2&&key!==8
 reload({dice:()=>roll},[[a]],()=>key)
 assert.equal(!!reduced(a),pass&&key>=24)
 assert.equal(a.weapons.every(w=>!!w.loaded),pass&&key===0)
 assert.equal(a.lock54,pass&&key===16);assert.equal(a.brace54,pass&&key===32)
 assert.equal(a.boost,pass&&key===40?8:0);assert.equal(a.retros,pass&&key===48)
 assert.equal(a.heading257,pass&&key===24)
}
for(const n of [1,2,5,6]){
 const a={...ship(),speed:25,heading257:true},p=course(a,n)
 assert.equal(p.yaw,n>2?0:n===1?Math.PI/2:-Math.PI/2)
 const x=(p.second257.x+p.x)/2,z=(p.second257.z+p.z)/2
 assert(crosses({terrain:[{x,z,a:.04,b:.04}]},a,p))
 let hits=0;const B={waves:[{x:p.x,z:p.z,w:{},born:1,met:new Set(),n:3}],ships:[a],mines:[],books:[{online:{orders:{10:n}}}]}
 sweep({arc:()=>'',bearing:()=>0},B,true,()=>hits++)
 assert.equal(hits,1)
 assert(!course({...a,hp:4,speed:20},n).second257)
}
const a=ship(),b=ship(),c=ship();a.flagRolls=1
const D=[6,6,2,2,6,6];reload({dice:()=>D.shift()},[[a],[b],[c]],()=>64)
assert.equal(a.flagRolls,0);assert(a.weapons.every(w=>w.loaded));assert(!b.weapons.some(w=>w.loaded));assert(!c.weapons.some(w=>w.loaded));assert.equal(D.length,0)
console.log('14 order outcomes; 4 double courses including third-leg asteroid & wave contacts and shortfall; retry then block')
