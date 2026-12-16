import fs from 'node:fs'
import assert from 'node:assert/strict'
import {compile} from '../scenarios/parts531.mjs'
import {manifest} from '../scenarios/manifest566.mjs'
const r=JSON.parse(fs.readFileSync('scenarios/data/40004-tv-bbgm-raiders.json')),c=compile(r),draw=(k,d)=>manifest(r.transport,k,d),roll=(group,pick,decoy)=>({group,pick,decoy})
assert(!r.approved&&r.reviewOnly&&c.hooks.length);assert(c.place('d',30,30)&&!c.place('a',30,30)&&!c.place('d',29,30));assert.equal(c.first,'a')
const ex=draw('standard',[roll(1,5),roll(5,1,1),roll(6,1,6)]);assert.deepEqual(ex.map(x=>x.kind),['ordinary','ordinary','q','heavy','decoy']);assert.deepEqual(c.outcome({units:ex,end:false}),{target:7,winner:null});assert.deepEqual(c.outcome({units:ex.map(x=>({...x,dead:x.capacity>0})),end:true}),{target:7,real:4,destroyed:4,impossible:false,winner:'a'})
const rolls=[roll(1,1),roll(2,3),roll(3,5),roll(4,6),roll(5,1,2),roll(6,3,4),roll(5,5,1),roll(6,6),roll(5,1,5),roll(6,5,6)];let n=0
for(const i of rolls)for(const j of rolls)for(const k of rolls){const units=draw('standard',[i,j,k]),v=units.map(x=>['q','decoy'].includes(x.kind)?0:x.kind==='high'?4:['heavy','fuel','repair'].includes(x.kind)?2:1),m=v.reduce((n,t,i)=>n+(t|| (units[i].kind==='q'?1:2)),0),total=v.reduce((s,t)=>s+t,0)
 for(let mask=0;mask<2**v.length;mask++){
 let score=0;for(let p=0;p<v.length;p++){units[p].dead=!!(mask&(1<<p));if(units[p].dead)score+=v[p]}
 const q=c.outcome({units,end:true});assert.equal(q.target,m);assert.equal(q.real,total);assert.equal(q.destroyed,score);assert.equal(q.winner,score>m/2||mask===2**v.length-1?'a':'d');n++
 }}
for(const f of ['ork','tau'])for(let pick=1;pick<=6;pick++){const a=draw(f,Array(3).fill({pick}));assert.equal(a.length,pick>=(f==='tau'?5:6)?3:9)}
assert.equal(draw('eldar').filter(u=>u.ld===7).length,6);assert.throws(()=>draw('standard',Array(3).fill(roll(5,2))));console.log(n,'cargo casualty masks, printed 7/4 example and three faction columns')
