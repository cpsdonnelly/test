// Input is a bounded read of the epoch 210 archive. Never export training
// data over an existing corpus; this check removes only its temporary copy.
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import os from 'node:os'
import {RULES_EPOCH} from '../learned/rules-epoch.mjs'
import {pilotIdentity} from '../learned/pilotIdentity.mjs'
import {pairedBudget,frozenSelection,withinLimits,staleDraft,correctedBudget,handoff} from '../learned/pairedBudget.mjs'
import {MINDS,encode} from '../learned/features.mjs'
const dir=process.argv[2],limit=Number(process.argv[3]||200)
assert(dir&&Number.isInteger(limit)&&limit>0)
const prefix=Number(process.env.COMMITTED_STEPS||0)
const live=[]
let batch=null
if(prefix){
 assert(Number.isSafeInteger(prefix)&&prefix>0&&prefix<=1000)
 const {committed}=await import('./pilotArchive.mjs')
 batch=await committed(dir,prefix)
 // The learner must still reject a bad budget. Check the raw pilot and
 // outcome fields of both versions separately, never emitting training rows.
 const held=new Set(batch.rows.filter(r=>!pairedBudget(r)).map(r=>r.key))
 batch.budgetHolds=[]
 for(const r of batch.rows){
  if(!held.has(r.key)){live.push(r);continue}
  const {teams}=pilotIdentity(r)
  assert(/^SEAT[01] WINS|STALEMATE/.test(r.result))
  for(const [k,s] of r.snaps.entries()){
   const actor=1-s.after,encoded=encode(r,k)
   for(const i of [0,1]){
    const pilot=teams[actor^i],expected=pilot==='normal'?[0,1,0]:[1,0,0]
    assert.deepEqual(encoded.glob.slice(7+3*i,10+3*i),expected)
   }
   assert.equal(encoded.label.result,r.result.includes('STALEMATE')?1:r.result.startsWith('SEAT'+actor+' WINS')?0:2)
  }
  batch.budgetHolds.push({key:r.key,side:r.side,selected:frozenSelection(r),played:r.scen,within:withinLimits(r),positions:r.snaps.length,muster:r.muster,caps:r.caps})
 }
 assert.equal(live.length+batch.budgetHolds.length,batch.rows.length)
}
if(!prefix)
for(const f of fs.readdirSync(dir).filter(s=>s.endsWith('.ndjson.gz')).sort()){
 const lines=gunzipSync(fs.readFileSync(dir+'/'+f)).toString().trim().split('\n')
 for(const line of lines)if(line&&live.length<limit){const r=JSON.parse(line);if(!staleDraft(r))live.push(r)}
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
 if(RULES_EPOCH!==210){
  // Historical inspection only: no rewriting the version to obtain rows.
  const src=temp+'/historical',out=temp+'/rejection';fs.mkdirSync(src)
  const archive=batch?.rows||live
  let positions=0,repairs=0
  const mixedBySeat=[[0,0],[0,0]]
  for(const r of archive){
   assert.equal(r.rules,210)
   const {teams}=pilotIdentity(r)
   const corrected=correctedBudget(r)
   if(corrected!==r){assert(withinLimits(corrected));repairs++}
   for(const [k,snap] of r.snaps.entries()){
    const actor=1-snap.after,encoded=encode(r,k)
    for(const i of [0,1]){
     const expected=teams[actor^i]==='normal'?[0,1,0]:[1,0,0]
     assert.deepEqual(encoded.glob.slice(7+3*i,10+3*i),expected)
    }
    assert.equal(encoded.label.result,r.result.includes('STALEMATE')?1:r.result.startsWith('SEAT'+actor+' WINS')?0:2)
    if(teams.includes('normal'))mixedBySeat[r.side][actor]++
    positions++
   }
  }
  if(process.env.REQUIRE_MIXED==='1')assert(mixedBySeat.flat().every(n=>n>0))
  for(let i=0;i<archive.length;i+=12){
   const records=archive.slice(i,i+12).map(r=>JSON.stringify(r)).join('\n')+'\n'
   fs.writeFileSync(src+'/'+i+'.ndjson.gz',gzipSync(records,{level:1}))
  }
  execFileSync(process.execPath,['learned/export.mjs',src,out],{env:{PATH:process.env.PATH,PILOT_RUN:'sharp210'}})
  const meta=JSON.parse(fs.readFileSync(out+'/meta.json'))
  assert.equal(meta.rules,RULES_EPOCH);assert.equal(meta.oldRules,archive.length)
  assert.equal(meta.games,0);assert.equal(meta.positions,0);assert.equal(fs.statSync(out+'/'+meta.pilotFile).size,0)
  const historical={rules:210,current:RULES_EPOCH,recordings:archive.length,positions,repairs,mixedBySeat,exported:0}
  console.log('historical audit',historical)
  if(batch&&process.env.PILOT_REPORT){
   const {rows,...evidence}=batch
   fs.writeFileSync(process.env.PILOT_REPORT,JSON.stringify({...evidence,historical},null,2)+'\n',{flag:'wx'})
  }
 }else{
 const artificial=[]
 for(const side of [0,1])for(const stock of [false,true]){
  const minds=['sharp','sharp'];if(!stock)minds[1-side]='heur'
  const fake={...fixture,key:`sharp2m4545-0/0/gothic,incursion/${+stock}`,minds,side}
  fake.scen=frozenSelection(fake);artificial.push(fake)
 }
 for(const [name,rows,count] of [['recorded',live,0],['sampled',live,4],...(prefix?[]:[['artificial',artificial,0]])]){
  const src=temp+'/'+name,out=src+'-arrays';fs.mkdirSync(src)
  const excluded=[{...fixture,rules:208},{...fixture,key:'control2m4545/10/1'},{...fixture,key:'control922/10/1'}]
  // Include stale drafts in both raw input streams. The exporter itself
  // must exclude them, even without an audit report or a numeric overrun.
  const stale=batch?batch.rows.filter(staleDraft):[]
  excluded.push(...stale)
  fs.writeFileSync(src+'/test.ndjson.gz',gzipSync([...rows,...excluded].map(r=>JSON.stringify(r)).join('\n')+'\n'))
  execFileSync(process.execPath,['learned/export.mjs',src,out],{env:{PATH:process.env.PATH,PILOT_RUN:'sharp210',PER_GAME:String(count)}})
  const read=f=>fs.readFileSync(out+'/'+f),meta=JSON.parse(read('meta.json')),labels=String(read(meta.pilotFile)).trim().split('\n').map(JSON.parse)
  assert.equal(meta.games,rows.length);assert.equal(meta.oldRules,1);assert.equal(meta.controls,2);assert.equal(labels.length,rows.length)
  assert.equal(meta.campaignHolds??0,stale.length)
  assert.equal(meta.campaignRepairs??0,rows.filter(handoff).length)
  for(const [i,r] of rows.entries()){
   const t=correctedBudget(r)
   if(t===r){assert(!labels[i].chapter);continue}
   assert.deepEqual(labels[i].chapter,{selected:t.selected,played:t.scen,muster:t.muster,caps:t.caps})
   assert(withinLimits(t));assert.notDeepEqual(t.muster,r.muster)
   assert(staleDraft({...r,weights:'fffffffffe'}));assert(staleDraft({...r,muster:t.muster}))
  }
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
    assert(/^SEAT[01] WINS|STALEMATE/.test(r.result),r.key)
    const winner=/^SEAT([01]) WINS/.exec(r.result)
    assert.equal(result[i],winner?(+winner[1]===p?0:2):1)
    positions++;sides.add(r.side);if(r.minds[0]!==r.minds[1]){mixed++;mixedBySeat[r.side][p]++}
   }
  }
  assert.deepEqual(offsets,labels.map(l=>l.positions.length));assert(positions>0)
  if(process.env.REQUIRE_MIXED==='1'&&name==='recorded')assert(mixedBySeat.flat().every(n=>n>0),'need both Normal matchups from both viewpoints')
  const report={name,games:rows.length,positions,mixed,mixedBySeat,sharpMirrors:positions-mixed,candidateSides:[...sides],splits:meta.splits}
  if(batch)batch.exports[name]=report
  console.log(report)
 }
 if(batch){
  const {rows,...evidence}=batch
  assert.equal(evidence.exports.recorded.positions,live.reduce((n,r)=>n+r.snaps.length,0))
  assert.equal(evidence.exports.sampled.positions,live.reduce((n,r)=>n+Math.min(4,r.snaps.length),0))
  if(process.env.PILOT_REPORT)fs.writeFileSync(process.env.PILOT_REPORT,JSON.stringify(evidence,null,2)+'\n',{flag:'wx'})
  console.log('verified archive',rows.length,'exported',live.length,'held',evidence.budgetHolds.length,'skipped-block records',evidence.quarantined)
 }
 }
}finally{fs.rmSync(temp,{recursive:true,force:true})}
