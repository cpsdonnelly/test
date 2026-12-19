import fs from 'node:fs'
import assert from 'node:assert/strict'
const s=fs.readFileSync('online.js','utf8'), init=Function('storage','seat',s.slice(s.indexOf('let title1304='),s.indexOf('let naming1288='))+';return {remember1305,localTitle1304}')
let data;const storage={async write(k,d){data=new TextEncoder().encode(d)},async read(){return data}},seat={online:{salt:41,list:30,since:51,fit:[1,0]}}
init(storage,seat).remember1305(seat.online,'ARK')
for(const changes of [{},{list:31},{salt:42},{since:52},{fit:[2,0]},{clash1271:true}]){const t=init(storage,{online:{...seat.online,...changes}});t.localTitle1304('default');await new Promise(r=>setImmediate(r));assert.equal(t.localTitle1304('default'),Object.keys(changes).length?'default':'ARK')}
console.log('title restore + five mismatches passed')
