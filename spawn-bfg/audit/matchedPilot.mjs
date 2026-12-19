// Offline gate: compare at 110k, never compare the old final iterate with
// the smoothed trial alone. Keep raw vs raw and report smoothing separately.
import {reference as verifyReference,matchedConfig} from './pilotReference.mjs'
import {scan,Tail,version} from '../pilotTune.mjs'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
export async function compare(reference,trial,games,analyse){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'pilot-equal-'))
 try{
  let names,scenarios;const rows=[],avg=new Tail()
  for(const [kind,input] of [['reference',reference],['masked',trial]]){
   let steps=0
   await scan(input,r=>{
    if(steps*2000>=games)return
    if(r.k!==steps||r.games!==2000||r.gamesTotal!==(steps+1)*2000||r.winWeight!==3||
       (kind==='masked'?r.pilot!==version||r.stage!=='masked'||!r.paired||r.matched+r.skipped.length!==500:r.pilot))throw Error('not a matched 2k pilot ledger: '+kind)
    const keys=JSON.stringify(Object.keys(r.weights).sort()),scens=JSON.stringify(r.scenarios)
    names??=keys;scenarios??=scens
    if(keys!==names||scens!==scenarios)throw Error('scenario or weight set differs')
    const append=(id,weights)=>fs.appendFileSync(path.join(dir,id),JSON.stringify({gamesTotal:r.gamesTotal,weights})+'\n')
    append(kind,r.weights)
    if(kind==='masked'){avg.add(r.weights);append('tail',avg.mean());rows.push({matched:r.matched,capped:r.skipped.length})}
    steps++
   })
   if(steps*2000!==games)throw Error('need '+games+' saved games on both arms')
  }
  const report={version,games,reviewed:false,confirmed:{},seats:[],pairs:rows.reduce((n,r)=>n+r.matched,0),skipped:rows.reduce((n,r)=>n+r.capped,0)}
  for(const kind of ['reference','masked','tail'])report[kind]=analyse(path.join(dir,kind))
  return report
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const [reference,trial,out]=process.argv.slice(2)
 if(!out)throw Error('pass reference, masked trial and new review filename')
 const file=fileURLToPath(new URL('./settleTest.mjs',import.meta.url))
 const control=await verifyReference(reference)
 let layout,seen=0
 await scan(trial,row=>{
   if(++seen>55)return
   matchedConfig(row.config);layout??=row.layout
   if(!layout||row.layout!==layout||row.k0!==0||row.matched<=0||!Array.isArray(row.skipped)||!row.paired)throw Error('inconsistent masked trial')
 })
 const r=await compare(reference,trial,110000,p=>execFileSync(process.execPath,[file,p],{encoding:'utf8'}).replace(p,path.basename(p)))
 r.control=control;r.layout=layout
 for(const kind of ['reference','masked','tail'])console.log(r[kind]);fs.writeFileSync(out,JSON.stringify(r,null,2)+'\n',{flag:'wx'})
}
