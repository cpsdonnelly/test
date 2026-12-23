// Reconstruct the frozen epoch-210 schedule, not the fleets that eventually
// fought. Ask the pinned worker only for its legal pool and faction map.
import {Worker} from 'node:worker_threads'
import {once} from 'node:events'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
function seed(s){
 let n=2166136261
 for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619)
 return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
}
export async function schedule(root){
 const cwd=process.cwd(),src=resolve(root,'src')
 const code=createHash('sha256').update(readFileSync(src+'/game.js')).digest('hex')
 process.chdir(src)
 let worker
 try{
  worker=new Worker(resolve('sharpbench.mjs'),{env:{SCENS:'all',MATCHES:'random:100',WINW:'3',SHARP922:'1',VARIED:'1',OPP:'mix',NO_CHECKS:'1'}})
  async function ask(match){
   const p=once(worker,'message');worker.postMessage({match,key:'',minds:[]});const [r]=await p
   if(r.error)throw Error(r.error);return r
  }
  const {factions}=await ask('?factions'),{pool}=await ask('?pool')
  const names=[...new Set(pool.map(id=>factions[id]))].sort(),pairs=names.flatMap((a,i)=>names.slice(i).map(b=>[a,b]))
  assert(names.length&&names.every(Boolean))
  const of=f=>pool.filter(id=>factions[id]===f)
  const {setupByCode}=await import(src+'/sheetSetup.js')
  const redirects=Object.entries(setupByCode).filter(([,plan])=>plan.episodes||['pirate','corsairs'].includes(plan.prologue)).map(([id])=>'fan'+id)
  assert.equal(redirects.length,4)
  return {code,redirects,fixtures(step,scenarios,anchors){
   const tag='sharp2m4545-'+step,r=seed('draw/'+tag),pick=a=>a[Math.floor(r()*a.length)],jobs=[]
   for(let i=0;i<100;i++){
    let [a,b]=pick(pairs);if(r()<.5)[a,b]=[b,a]
    const match=pick(of(a))+','+pick(of(b)),prefix=tag+'/'+i+'/'+match+'/'
    if(i%10===0)assert.equal(anchors.get(step+'/'+i),prefix,'draw disagrees with log at '+prefix)
    for(let j=0;j<5;j++){
     const key=prefix+j,scenario=scenarios[Math.floor(seed('scen/'+key)()*scenarios.length)]
     jobs.push({key,scenario,match})
    }
   }
   return jobs
  }}
 }finally{await worker?.terminate();process.chdir(cwd)}
}
