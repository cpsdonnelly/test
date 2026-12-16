// XR04:70–74, XR15:37,45,75,116. Exact subsets, no purchased replacements.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G defaultBuild enlist253 buildPts buildWhy fixAdm records briefing375 bind27 registerShip LIMIT_ readyFleet66'.split(' '))
a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',phase:'build',atk:0,auto:false});const b=a.defaultBuild(0,'banishergk',true);g.build={side:0,lists:[b,a.defaultBuild(1,'incursion',true)]};a.enlist253(b,true);a.bind27(b);assert.equal(a.buildPts(b),1000);assert(!a.buildWhy(b));b.goal=3
const r=a.records[b.list]={war91:{games:1},own:[0,1],rivals66:[6],origin31:structuredClone(b),roster27:structuredClone(b),hulls:{},renown:5}
const cap=a.LIMIT_(0)-a.briefing375(r,b,null,0).cuts[0];assert.equal(cap,990)
const hulls=b.units.flatMap((u,j)=>u.ships.map((c,i)=>[j,i]));let n=0,best=0,valid=0,choice
for(let mask=1;mask<2**hulls.length;mask++){
 const q=structuredClone(b);q.adm=null
 for(let k=hulls.length-1;k>=0;k--)if(!(mask>>k&1)){const [j,i]=hulls[k];q.units[j].ships.splice(i,1);q.units[j].ids27.splice(i,1)}
 q.units=q.units.filter(u=>u.ships.length);a.fixAdm(q);n++
 const pts=a.buildPts(q);if(pts>cap||a.buildWhy(q))continue
 valid++;assert(!q.units.some(u=>u.ships.includes('gkbarge')));if(pts>best){best=pts;choice=q}
}
assert.equal(n,511);assert.equal(best,570);assert.deepEqual(choice.units,b.units.slice(1));assert.equal(a.buildPts(r.origin31),1000)
r.own=[0];assert.equal(a.briefing375(r,b,null,0).cuts[0],0);assert(!a.buildWhy(b));assert.equal(a.buildPts(a.readyFleet66(r)),1000)
console.log({n,valid,cap,best,restored:a.buildPts(r.origin31)})
