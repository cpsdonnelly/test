import fs from 'node:fs'
import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8');const section=src.slice(src.indexOf(' const r=logbook(),rival='),src.indexOf(" if(!selecting&&!box('open',rival"));assert(section.includes('otherLog'))
const test=Function('me','logbook','having',section+';return [!!rival,!!otherLog]');let n=0
for(const privateMatch of [false,true])for(const membership of ['same','other','none'])for(const rules391 of [0,1,2,3])for(const live of [true,false])for(const mismatch of ['none','rules','privacy','opponent']){
 const me={party:membership==='none'?null:{id:1}},r={privateMatch,rules391,side:0,salt:11,foe:17},data={...r,salt:17,foe:mismatch==='opponent'?9:11,side:1};if(mismatch==='rules')data.rules391=(rules391+1)%4;if(mismatch==='privacy')data.privateMatch=!privateMatch
 const peer={player:{party:{id:membership==='same'?1:2}},signal:data,online:data};const allow=mismatch==='none'&&(!privateMatch||membership==='same');assert.deepEqual(test(me,()=>r,k=>k==='online'&&!live?[]:[peer]),[allow&&live,allow&&!live]);n++
}console.log(n,'resume visibility cases')
