// Regenerate the reviewed prefix as a unit. Not a writer to the training archive.
// node audit/restoreChapters.mjs ../sharp210 12 NEW_FILE  (Node 24.14.0)
import {readGame} from '../learned/packing.mjs'
import fs from 'node:fs'
import {resolve} from 'node:path'
import os from 'node:os'
import {createHash} from 'node:crypto'
import {Worker} from 'node:worker_threads'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {committed} from './pilotArchive.mjs'
import {receiptKey,handoff,frozenSelection,withinLimits} from '../learned/pairedBudget.mjs'
const [root,count,out]=process.argv.slice(2),prefix=Number(count)
assert(out&&Number.isSafeInteger(prefix)&&prefix>0&&prefix<=1000)
assert.equal(process.versions.node,'24.14.0')
const {rows}=await committed(resolve(root,'snap'),prefix)
const ledger=fs.readFileSync(resolve(root,'ledger'),'utf8').trim().split('\n').slice(0,prefix).map(JSON.parse)
const bounds=JSON.parse(fs.readFileSync(resolve(root,'src/sharpbench.mjs'),'utf8').match(/^const SPACE=(.*)$/m)[1].replace(/(\w+):/g,'"$1":').replace(/(?<!\d)\.(\d+)/g,'0.$1'))
const tag=w=>createHash('sha1').update(JSON.stringify(w)).digest('hex').slice(0,10)
function weights(k){
 const row=ledger[k],names=Object.keys(row.weights),c=.1/(k+1)**.101
 let n=2166136261
 for(const x of 'spsa/'+k)n=Math.imul(n^x.charCodeAt(0),16777619)
 const d=names.map(()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)<.5?-1:1)
 return [1,-1].map(sign=>Object.fromEntries(names.map((key,i)=>{
  const base=key.split(/[_!@#%]/)[0],[lo,hi]=bounds[base],r=hi-lo
  const [a,b,scale]=base===key?[lo,hi,r]:key.includes('_')?[-r,r,r]:['bold','dfire'].includes(base)?[-r/2,r/2,r]:[-1,1,2]
  const u=k?ledger[k-1].u[i]:row.initial[key]/scale
  return [key,+Math.min(b,Math.max(a,(u+sign*c*d[i])*scale)).toFixed(4)]
 })))
}

const drafts=rows.filter(handoff),groups=new Map(),receipts={}
for(const r of drafts){
 const id=r.key+'/'+r.side
 if(!groups.has(id))groups.set(id,[])
 groups.get(id).push(r)
}
const tmp=fs.mkdtempSync(os.tmpdir()+'/sharp-chapter-')
const worker=new Worker(resolve('sharpbench.mjs'),{env:{SCENS:'all',MATCHES:'random:100',WINW:'3',SHARP922:'1',VARIED:'1',OPP:'mix',NO_CHECKS:'1',SNAP:tmp,SNAPRATE:'1'}})
try{
 for(const pair of groups.values()){
  const {key,side}=pair[0], [step,m,match,j]=key.split('/'),k=+step.split('-')[1],i=5*+m+ +j
  assert.equal(pair.length,2);assert(!ledger[k].skipped.includes(i))
  const costs=[]
  for(const w of weights(k)){
   const r=pair.find(x=>x.weights===tag(w));assert(r,'unmatched candidate '+key)
   const response=once(worker,'message')
   worker.postMessage({key,match,seat922:side,weights:w,minds:['sharp',i%2?'sharp':'heur'],opp:{},varied:true,pilot:true})
   const [result]=await response;if(result.error)throw Error(result.error)
   const files=fs.readdirSync(tmp);assert.equal(files.length,1)
   const file=resolve(tmp,files[0]),t=readGame(gunzipSync(fs.readFileSync(file)));fs.unlinkSync(file)
   assert.equal(t.selected,frozenSelection(r));assert.deepEqual(t.chapterLists,r.lists);assert(withinLimits(t))
   // Everything except the observer build ID and new budget fields must be identical.
   const {code,selected,chapterLists,muster,...rest}=t
   const {code:oldCode,muster:draft,...original}=r
   for(const field of new Set([...Object.keys(rest),...Object.keys(original)]))assert.equal(JSON.stringify(rest[field])===JSON.stringify(original[field]),true,key+' '+field)
   costs.push(muster)
   receipts[receiptKey(r)]={key,side,weights:r.weights,selected,played:r.scen,lists:r.lists,draft,muster,caps:r.caps}
  }
  assert.deepEqual(costs[0],costs[1]);console.log(key,side,pair[0].muster,'=>',costs[0])
 }
 assert.equal(Object.keys(receipts).length,drafts.length)
 const target=new URL('../learned/chapterReceipts.json',import.meta.url)
 if(fs.existsSync(target))for(const [id,fix] of Object.entries(JSON.parse(fs.readFileSync(target))))assert.deepEqual(receipts[id],fix)
 fs.writeFileSync(out,JSON.stringify(receipts,null,1)+'\n',{flag:'wx'})
 console.log({prefix,recordings:rows.length,recovered:drafts.length,positions:drafts.reduce((n,r)=>n+r.snaps.length,0)})
}finally{await worker.terminate();fs.rmSync(tmp,{recursive:true,force:true})}
