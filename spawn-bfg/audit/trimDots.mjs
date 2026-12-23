import {newBearing} from '../helm.js'
import assert from 'node:assert/strict'
let n=0
for(const piv of [0,1,1.5])for(const max of [2,3,4])for(const x of [0,6.3,8.4])for(const j of [0,1]){
 const H=newBearing({x,z:0,yaw:0},{piv,min:max/2,max,tm:Math.PI/4},[x+.5,-max],(pts)=>{const [x,z]=pts.at(-1);return {x,z,valid:Math.abs(x)<8.84,len:pts.slice(1).reduce((v,[a,b],i)=>v+Math.hypot(a-pts[i][0],b-pts[i][1]),0)}})
 H.edit=j;const path=H.path,angle=H.angles[j],dots=H.options();assert.equal(path,H.path);assert.equal(H.angles[j],angle)
 for(const dot of dots){H.adjust(dot.value-H.angles[j]);assert(H.path.valid);assert.equal(H.path.x,dot.x);assert.equal(H.path.z,dot.z);n++}
}
assert(n>100);console.log(n,'legal trim endpoints matched')
