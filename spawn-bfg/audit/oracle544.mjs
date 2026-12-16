import assert from 'node:assert/strict'
import {compile} from '../scenarios/parts531.mjs'
import {charter526} from '../charter526.js'
for(const [id,q] of Object.entries(charter526)){
 const c=compile({...q,id,title:id,sides:{a:{points:q.points[0]},d:{points:q.points[1]}},order:{deploy:q.deploy==='d'?['d','a']:undefined,first:q.first},objectives:q.objectives.map(kind=>({kind,side:'a',edge:'top',vp:'100%'})),special:[]});assert(c.preview.includes('<svg'));assert.equal(c.first,q.first);assert.equal(c.turns,q.turns);for(const z of c.zones)assert(c.place(z.op==='b'?'d':'a',z.x+z.w/2,z.y+z.h/2));console.log(id,c.zones.length)
}
