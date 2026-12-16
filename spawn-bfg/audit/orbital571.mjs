// XR12 lines 68–78, 19: component ledger only. No invented armour, footprint or weapon profile.
import assert from 'node:assert/strict'
const prices={railguns:15,ion:15,bays:10,tiger:15,hook:5,lab:10,habitat:5}
function cost(mods,waystation=false){
 if(mods.length>4||mods.some(k=>!Object.hasOwn(prices,k)))throw Error('module')
 const count=k=>mods.filter(x=>x===k).length,n=mods.length-count('lab')-count('habitat'),labs=count('lab')
 if(waystation&&(n!==1||mods.length!==1))throw Error('defence module')
 return {points:20+mods.reduce((v,m)=>v+prices[m],0),hp:4+count('habitat'),turrets:2+n,shields:Math.min(3,1+labs),tracking:waystation?10:labs?Math.min(20,5+5*labs):0,hooks:count('hook'),bays:count('bays')+count('tiger')}
}
let n=0,ways=0;function check(m){const r=cost(m);n++;assert(r.points>=20&&r.points<=80&&r.shields<=3&&r.hp<=8&&r.turrets<=6&&r.tracking<=20)
 if(m.length===1&&r.turrets===3){assert.equal(cost(m,true).tracking,10);ways++}else assert.throws(()=>cost(m,true));if(m.length<4)for(const k in prices)check([...m,k])}
check([]);assert.throws(()=>cost(Array(5).fill('hook')));assert.equal(cost(['lab','lab','lab','lab']).tracking,20);assert.equal(cost(['hook'],true).points,25);assert.equal(cost(['lab','tiger','bays','habitat']).points,60);console.log({n,ways})
