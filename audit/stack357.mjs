import assert from 'node:assert/strict'
import {grid357,pick357,line357} from '../contact357.js'
let n=0
for(const x of [-6,0,6])for(const z of [-4,0,4])for(let count=1;count<=15;count++){
 const g=grid357(()=>.5)
 for(let i=0;i<count;i++){
 const p=pick357(g,x,z),ns=g.map(p=>p.count);assert(Math.max(...ns)-Math.min(...ns)<=1);assert(Math.abs(p.x)<=3&&Math.abs(p.z)<=1)
 for(const q of g)if(q.x!==p.x)assert(Math.hypot(p.x-q.x,p.z-q.z)>=3)
 for(let j=0;j<16;j++){let t={x:p.x+2*Math.cos(j),z:p.z+2*Math.sin(j)};const spots=line357(Array.from({length:12},()=>({base:.16})),p,t,[t]);assert(spots&&spots.length===12);assert.equal(spots[0].x,p.x);assert.equal(spots[0].z,p.z);for(let q of spots)assert(Math.hypot(q.x-t.x,q.z-t.z)>1.9999);n++}
 }}console.log(n)
