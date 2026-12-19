// Input is a bounded read of the epoch 210 archive. Never export training
// data over an existing corpus; this check removes only its temporary copy.
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import os from 'node:os'
import {pilotIdentity} from '../learned/pilotIdentity.mjs'
import {MINDS} from '../learned/features.mjs'
const dir=process.argv[2],limit=Number(process.argv[3]||200)
assert(dir&&Number.isInteger(limit)&&limit>0)
const live=[]
for(const f of fs.readdirSync(dir).filter(s=>s.endsWith('.ndjson.gz')).sort()){
 const lines=gunzipSync(fs.readFileSync(dir+'/'+f)).toString().trim().split('\n')
 for(const line of lines)if(line&&live.length<limit)live.push(JSON.parse(line))
 if(live.length>=limit)break
}
assert(live.length)
const fixture=live.find(r=>r.snaps.length);assert(fixture)
const temp=fs.mkdtempSync(os.tmpdir()+'/check-labels-')
try{
 const bad={...fixture,minds:['heur','heur']};assert.throws(()=>pilotIdentity(bad));assert.throws(()=>pilotIdentity({...fixture,weights:null}));assert.throws(()=>pilotIdentity({...fixture,side:2}))
 const flipped=live.find(r=>r.minds[0]!==r.minds[1]);if(flipped){
  assert.throws(()=>pilotIdentity({...flipped,minds:[...flipped.minds].reverse()}),/schedule mismatch/)
  assert.throws(()=>pilotIdentity({...flipped,side:1-flipped.side}),/schedule mismatch/)
 }
 const artificial=[]
 for(const side of [0,1])for(const stock of [false,true]){
  const minds=['sharp','sharp'];if(!stock)minds[1-side]='heur'
  artificial.push({...fixture,key:`sharp2m4545-0/0/gothic,incursion/${+stock}`,minds,side})
 }
 for(const [name,rows,count] of [['recorded',live,0],['sampled',live,4],['artificial',artificial,0]]){
  const src=temp+'/'+name,out=src+'-arrays';fs.mkdirSync(src)
  const excluded=[{...fixture,rules:208},{...fixture,key:'control2m4545/10/1'},{...fixture,key:'control922/10/1'}]
  fs.writeFileSync(src+'/test.ndjson.gz',gzipSync([...rows,...excluded].map(r=>JSON.stringify(r)).join('\n')+'\n'))
  execFileSync(process.execPath,['learned/export.mjs',src,out],{env:{PATH:process.env.PATH,PILOT_RUN:'sharp210',PER_GAME:String(count)}})
  const read=f=>fs.readFileSync(out+'/'+f),meta=JSON.parse(read('meta.json')),labels=String(read(meta.pilotFile)).trim().split('\n').map(JSON.parse)
  assert.equal(meta.games,rows.length);assert.equal(meta.oldRules,1);assert.equal(meta.controls,2);assert.equal(labels.length,rows.length)
  assert.equal(meta.PER_GAME,count)
  const mixedBySeat=[[0,0],[0,0]] // candidate side, then side to act
  for(const [gi,r] of rows.entries()){
   const {positions,after}=labels[gi]
   assert.equal(positions.length,count?Math.min(count,r.snaps.length):r.snaps.length)
   assert.equal(positions.length,after.length)
   assert(positions.every((k,j)=>Number.isInteger(k)&&k>=0&&k<r.snaps.length&&(!j||k>positions[j-1])))
  }
  let positions=0,mixed=0;const offsets=rows.map(()=>0),seen=new Map(),sides=new Set()
  for(const [split,{positions:n}] of Object.entries(meta.splits)){
   const ids=read(split+'/game.u32'),glob=read(split+'/glob.f32'),result=read(split+'/result.u8')
   for(let i=0;i<n;i++){
    const gi=ids.readUInt32LE(4*i),r=rows[gi],label=labels[gi],j=offsets[gi]++,snap=r.snaps[label.positions[j]],p=1-snap.after
    if(seen.has(r.key))assert.equal(seen.get(r.key),split);seen.set(r.key,split)
    assert.equal(label.game,gi);assert.equal(label.key,r.key);assert.equal(label.side,r.side);assert.equal(label.candidateWeights,r.weights);assert.equal(label.after[j],1-p)
    for(const side of [0,1]){
     const team=p^side,mind=r.minds[team]
     assert.equal(label.teams[team],team===r.side?'candidate':mind==='heur'?'normal':'stock')
     for(let k=0;k<=MINDS.length;k++)assert.equal(glob.readFloatLE(4*(i*meta.GLOB_N+7+side*(MINDS.length+1)+k)),Number(k===MINDS.indexOf(mind)))
    }
    const winner=/^SEAT([01]) WINS/.exec(r.result)
    assert.equal(result[i],winner?(+winner[1]===p?0:2):1)
    positions++;sides.add(r.side);if(r.minds[0]!==r.minds[1]){mixed++;mixedBySeat[r.side][p]++}
   }
  }
  assert.deepEqual(offsets,labels.map(l=>l.positions.length));assert(positions>0)
  if(process.env.REQUIRE_MIXED==='1'&&name==='recorded')assert(mixedBySeat.flat().every(n=>n>0),'need both Normal matchups from both viewpoints')
  console.log({name,games:rows.length,positions,mixed,mixedBySeat,sharpMirrors:positions-mixed,candidateSides:[...sides]})
 }
}finally{fs.rmSync(temp,{recursive:true,force:true})}
