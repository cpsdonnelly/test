import fs from 'node:fs';import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8'),start=src.indexOf('function table(h,B,dt)'),stop=src.indexOf(' B.manual208=true',start)
let n=0
for(const side of [0,1])for(const lost of [true,false])for(const seconds of [1,30,59,61]){
const seat={player:{},online:{salt:12,foe:48}},r={foe:48},other={player:{},online:{salt:48,foe:12}},wrong={player:{},online:{salt:52,foe:12}},books=[seat,lost?{}:{online:other.online}];if(side)books.reverse();let pool=[seat,wrong];const B={books,side},run=Function('seat','having','logbook','canvas','let grace=0;'+src.slice(start,stop)+';return grace}return table')(seat,()=>pool,()=>r,{width:390});run({},B,seconds);if(seconds>60){assert.equal(r.foe,0);assert.equal(B.end,'Opponent left')}else{assert(!seat.online.peer);pool.push(other);run({},B,.01);assert.equal(books[1-side],other);assert.equal(seat.online.peer,other);assert.equal(run({},B,.02),0)}n++}
console.log(n,'rejoin/timeout cases')
