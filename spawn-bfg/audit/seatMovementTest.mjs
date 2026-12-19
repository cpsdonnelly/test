import assert from 'node:assert/strict'
import {movement,projection,report} from './seatMovement.mjs'
import fs from 'node:fs'
import {createInterface} from 'node:readline'
const seq=f=>Array.from({length:101},(_,i)=>f(i))
const constant=movement(seq(()=>3)),trend=movement(seq(i=>i*.5)),band=movement(seq(i=>i%2)),flat=movement(seq(i=>Math.min(i,20)))
assert.equal(constant.ratio,null);assert(constant.unchangedSinceStart);assert.equal(constant.meanStepT,null)
assert.equal(trend.trend,25);assert.equal(trend.net,25);assert.equal(trend.ratio,4);assert(!trend.flatWindow)
assert.equal(band.ratio,0);assert.equal(band.trend,0);assert(flat.flatWindow&&!flat.unchangedSinceStart)
assert.throws(()=>movement(seq(i=>i).slice(0,50)));assert.throws(()=>movement(seq(i=>i===10?NaN:i)))
for(const b of ['bold','dfire','wear']){
 const w={[b]:2,[b+'@imperial']:.25,[b+'#fleet:a']:.5,[b+'#F10:a']:.125,[b+'#S100:a']:.125,[b+'#F10:d']:1e9}
 assert.equal(projection(b,'fleet','a','imperial')(w),b==='wear'?2*Math.E:3)
 delete w[b+'#S100:a'];assert.throws(()=>projection(b,'fleet','a','imperial')(w))
}
const [src,out]=process.argv.slice(2),meta=await report(src,110000,out,true)
assert.equal(meta.seats,5016);assert.equal(meta.series,140448);assert.equal(meta.endpoints,5);assert.equal(meta.independentWindows,1)
const seen=new Set();let footer
for await(const line of createInterface({input:fs.createReadStream(out)})){
 const r=JSON.parse(line);if(r.metadata){footer=r.metadata;continue}
 assert(!footer&&!seen.has(r.seat));seen.add(r.seat);assert.equal(Object.keys(r.data).length,28)
}
assert.equal(seen.size,meta.seats);assert.deepEqual(footer,meta);console.log(meta)
