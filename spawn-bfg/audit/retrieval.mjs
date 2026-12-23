import assert from 'node:assert/strict'
import {seedRelic,holding921,search921,pass921,options921,seek921} from '../retrieval.js'
import {sheetResult} from '../sheetGoals.js'
import {fan678} from '../fan678.js'
const f=fan678.fan90021.fan
for(const team of [0,1])for(let i=0;i<6;i++){
const a={team,hp:4},b={team,hp:6},t={team:1-team,hp:5},g={ships:[a,b,t]};let roll=i+1;seedRelic(g,f.map,()=>{const r=roll;roll=1;return r});const q=g.relicWrecks[i];assert.equal(g.relicWrecks.length,6)
const result=()=>sheetResult(f,g,0,999,null,{alive:s=>!s.dead});assert.equal(result(),null)
a.x=q.x+.51;a.z=q.z;assert(!search921(g,a));a.x=q.x+.5;assert(search921(g,a));assert.equal(result(),team)
b.x=a.x;b.z=a.z;assert.deepEqual(options921(g,a,'1'),[b]);pass921(a,b);g.relicTransfer='1';assert.equal(options921(g,b,'1').length,0);assert(pass921(b,t));assert.equal(result(),1-team);assert.equal(t.hp,5);t.dead=true;t.x=a.x;t.z=a.z;assert.equal(result(),null);assert(search921(g,a));assert.equal(result(),team)
}
console.log('12 possession sequences passed')
import {blindSpot,legalWreck} from '../retrieval.js'
for(let i=0;i<100;i++){const a=[];for(let j=0;j<6;j++){const [x,z]=blindSpot(a);assert(legalWreck(a,x,z));a.push({x,z})}}
const t={team:0,x:2,z:0,hp:1};assert(search921({ships:[t],relicWrecks:[{id:2,x:0,z:0}],relicNumber:2},t,{pts:[[-2,0],[2,0]]}));assert(t.relic921)
