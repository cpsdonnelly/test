import {VERSION,encode,ENT_N,ARC_SETS,TRAITS} from '../learned/features.mjs'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import fs from 'node:fs'
assert.equal(VERSION,10)
const arc=['front','left','right','rear'],len=ARC_SETS.length+1
const ship={team:0,id:0,hp:8,maxHp:8,x:0,z:0,pts:100}
const snap={after:1,turn:1,max:10,g:{atk:0},ships:[ship],mines:[{team:1,x:2,z:3}],blasts:[],salvos:[],waves:[]}
function row(weapons){return encode({fleet:[{weapons}],terrain:[],snaps:[snap],scen:'fleet'},0).ents[0]}
for(let mask=1;mask<16;mask++){
 const a=arc.filter((_,i)=>mask>>i&1),r=row([{arcs:a.slice().reverse(),fp:6,lance:2,tr:['nova']}]);assert.equal(r.length,ENT_N)
 const key=mask===15?'all':a.join('/'),slot=ARC_SETS.includes(key)?ARC_SETS.indexOf(key):len-1
 for(let i=0;i<len;i++){assert.equal(r[37+i],i===slot?.3:0);assert.equal(r[37+len+i],i===slot?1/3:0)}
 assert.equal(r[37+len*2+TRAITS.indexOf('nova')],1)
 if(a.length>1){const separate=row(a.map(x=>({arcs:[x],fp:6,lance:2})));assert.deepEqual(r.slice(6,18),separate.slice(6,18));assert.notDeepEqual(r.slice(37,37+len*2),separate.slice(37,37+len*2))}
}
let positions=0,hulls=0,multi=0,mines=0,dropped=0
for(const d of process.argv.slice(2))for(const f of fs.readdirSync(d).filter(n=>n.endsWith('.gz')))for(const l of gunzipSync(fs.readFileSync(d+'/'+f)).toString().trim().split('\n')){
 const r=JSON.parse(l);for(const [j,s] of r.snaps.entries()){
 const out=encode(r,j).ents;positions++;let i=0
 for (const [id,group] of [[1,s.salvos],[2,s.waves],[5,s.mines||[]]])assert.equal(out.filter(t=>t[0]===id).length,group.length)
 for(const q of s.ships){if(q.out||q.dead)continue;const ws=r.fleet[q.id].weapons,t=out[i++];hulls++
 for(const [a,k,n] of [[37,'fp',20],[37+len,'lance',6]])assert(Math.abs(t.slice(a,a+len).reduce((x,y)=>x+y,0)*n-ws.reduce((x,w)=>x+(w[k]||0),0))<1e-6)
 multi+=ws.filter(w=>(w.fp||w.lance)&&w.arcs.length>1).length
 }
 const mm=out.filter(t=>t[0]===5);dropped+=(s.mines||[]).length-mm.length;for(const [k,t] of mm.entries()){mines++;assert.equal(t[1],+(s.mines[k].team===1-s.after))}
 }}
console.log({masks:15,positions,hulls,multi,mines,dropped})
for(const after of [0,1]){
 const sq='F,B,A,T,O,G,B,F,X';const s={...snap,after,waves:[{team:0,x:0,z:0,sq,n:9}]}
 const rows=encode({fleet:[{weapons:[]}],terrain:[],snaps:[s],scen:'fleet'},0).ents
 assert.deepEqual(rows[1].slice(18,25),[2,2,1,1,1,1,1].map(x=>x/8));assert.equal(rows[2][1],1-after)
}
