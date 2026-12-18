import {newBearing,doubleDial} from '../helm.js'
import assert from 'node:assert/strict'
globalThis.canvas={safeArea:[0,0,1536,695]}
let clicked=null
globalThis.deckPress1046=b=>clicked===b
for(const max of [2,1.9,2.5]){
 const h=newBearing({x:0,z:0,yaw:0},{piv:1,min:max/2,max,tm:Math.PI/4},[1,-2],()=>({valid:true,len:max}))
 const keys=Array.from({length:14},()=>({}));const dial=i=>{clicked=keys[i];doubleDial({head:h,phase:'move'},{doubleKeys:keys},(b,k,v)=>b[k]=v,'',()=>{},()=>{})}
 dial(-1);const j=max>=2?1:0;assert(keys[j].style.includes('#eab54d'));dial(7);assert.deepEqual(h.angles,j?[45,-45]:[-45,0]);dial(0);assert.equal(h.edit,0);dial(1);assert.equal(h.edit,j)
}
console.log('Turn 2 focus, adjustment, switching and short move passed')
