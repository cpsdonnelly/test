import fs from 'node:fs';import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8'),start=src.indexOf('function table(h,B,dt)'),stop=src.indexOf(' B.manual208=true',start)
for(const side of [0,1])for(const party of [1,2])for(const rules of [1,4]){
const me={party:{id:1}},seat={player:me,online:{privateMatch:true,salt:11,foe:23,rules391:4}},r={foe:23},q={player:{party:{id:party}},online:{privateMatch:true,salt:23,foe:11,rules391:rules}},books=[seat,{}];if(side)books.reverse();const B={books,side},run=Function('seat','having','logbook','canvas','me','let grace=59.99;'+src.slice(start,stop)+';return grace}return table')(seat,()=>[q],()=>r,{width:390},me);run({},B,.04);const ok=party===1&&rules===4;assert.equal(!B.end,ok);assert.equal(r.foe,ok?23:0);assert.equal(books[1-side]===q,ok)
}console.log('8 private timeout boundary cases')
