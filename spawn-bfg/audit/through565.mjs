import {compile} from '../scenarios/parts531.mjs'
import {trial} from '../scenarios/trial559.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const r=id=>JSON.parse(fs.readFileSync('scenarios/data/'+id+'.json'))
const convoy=r('40006-tv-bbgm-convoy'),blockade=r('30006-tv-bbgm-blockade-run')
for(const q of [convoy,blockade]){assert(!q.approved);assert.throws(()=>trial(q),/unimplemented/)}
const c=compile(convoy),b=compile(blockade);let runs=0,checks=0
for(const [entry,exit] of [['left','right'],['right','left']]){
 for(let mask=0;mask<64;mask++)for(const miss of [{dead:true,exit},{exit:entry},{exit:'top'},{exit:'bottom'},{lost:true}]){
  const units=Array.from({length:6},(_,i)=>({id:'t'+i,side:'d',type:'transport',capacity:.5,...(mask&(1<<i)?{exit}:miss)}));const n=mask.toString(2).split('1').length-1;units.push({type:'transport',side:'a',exit,id:'decoy'},{type:'capital',side:'d',exit,id:'cruiser'})
  assert.equal(c.outcome({units,entry,end:false}).winner,null);assert.deepEqual(c.outcome({units,entry,end:true}),{count:n,winner:n>=2?'d':'a',grade:n===1||n===2?'marginal':'full'});assert.deepEqual(c.score({units,entry}),{a:0,d:n});runs++
 }
}
const cap=compile({...convoy,outcome:{...convoy.outcome,count:'capacity'}});for(let i=0;i<=10;i++)assert.equal(cap.outcome({units:Array.from({length:i},(_,k)=>({id:'v'+k,type:'transport',side:'d',capacity:.5,exit:'right'})),entry:'left',end:true}).count,Math.floor(i/2))
for(const exit of ['left','top','right','bottom'])for(const side of ['a','d'])for(const dead of [true,false])for(const crippled of [true,false])for(const points of [40,100,165,220]){const units=[{exit,dead,side,points,crippled}];assert.deepEqual(b.score({units}),{a:!dead&&exit==='top'&&side==='a'?points*(crippled?.25:.5):0,d:0});checks++}
for(let y=0;y<=120;y++)for(let x=0;x<=180;x++){assert.equal(b.place('a',x,y),y>=105);assert.equal(b.place('d',x,y),y<=60);assert.equal(c.deployed('d',x,y),y>=45&&y<=75)}
console.log({runs,checks,geometry:3*121*181})
