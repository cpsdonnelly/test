import {promote111} from '../promotion111.js'
import assert from 'node:assert/strict'
let n=0
for(const f of 'mechanicus eldar chaos imperial darkeldar inquisition necrons marines orks rogue tau tyranids'.split(' '))for(let r=1;r<=60;r++){
 const c=promote111(f,r,'');const k=r<=5?0:r<=10?1:r<=20?2:r<=30?3:r<=50?4:5; assert.equal(c.tier,k);assert.equal(c.fortune,f==='rogue'?[0,2,2,4,4,6][k]:0);assert.equal(c.add,['darkeldar','eldar'].includes(f)?[0,1,1,2,2,2][k]:0);assert.equal(c.syn,f==='tyranids'?[30,30,45,45,45,60][k]:0);if(f==='inquisition')assert.equal(c.rerolls,[1,1,1,1,2,3][k]);n++
}
console.log(n,'rank transitions and numerical fields')
