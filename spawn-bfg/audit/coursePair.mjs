import {editor,encode,writePlot,readPlot,sail} from '../duelHelm.js'
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const {turnSpan}=await loadGame(['turnSpan']);let n=0
for(const order of [0,16,24,48])for(const yaw of [0,Math.PI])for(const pivot of [0,10,15])for(const j of [0,4,157]){
 const s={x:0,z:0,yaw,pivot,speed:35,hp:8,max:8,turn:45},book={}
 const h=editor(s,order,[.6,yaw?2.7:-2.7],null,turnSpan)
 if(order===24){assert.equal(h.edit,1);h.adjust(-25)}
 if(order===16)assert.equal(h.path.yaw,yaw)
 writePlot(book,j,encode(h));const p=sail(s,readPlot({plots:Int32Array.from(book.plots)},j),order)
 assert.equal(p.x,h.path.x);assert.equal(p.z,h.path.z);assert.equal(p.yaw,h.path.yaw);if(order===24)assert(p.second257);n++
}
console.log(n,'paired plot cases')
