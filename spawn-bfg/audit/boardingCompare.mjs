/* Optional regression sample, never an eligibility or training run. */
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
const {POSITION_PRIOR,PATH,HOME}=process.env
const priorRoot=POSITION_PRIOR||process.env.BOARD_PRIOR
const label=POSITION_PRIOR?'mission state':'boarding and withdrawal' 
if(!priorRoot||resolve(priorRoot)===process.cwd())throw Error('Pass a separate prior snapshot')
const sheets=POSITION_PRIOR?
 '30104 10077 90004 10085 90104 90125 90185 50506 10511 30103 60216 60016 60503 60202 50401 90145 60002 60203 60003 30201 90026 70141 70211 30202 80506 20111 90046 10103 10171 10021 10102 10146 90101 10256 40007 40111 70011 30511 60211 10029 10025'.split(' '):
 '40016 70101 90103 40005 90061 10276 70111 70511 40011 30026 30016 30511 60211 10111 80002 70506 30106 10025 90125 10021 10053 10146'.split(' ')
function run(cwd,scen){
 const out=execFileSync(process.execPath,['sharpbench.mjs','compare','sharp','heur','1','boardingPolicy'],{
  encoding:'utf8',timeout:130000,cwd,maxBuffer:1<<24,
  env:{PATH,HOME,TZ:'UTC',LANG:'C',GOLDEN:'1',SCENS:scen,WORKERS:'1',MATCHES:'gothic,incursion',MODES:'std'}
 })
 const rows=out.split('\n').filter(x=>x.startsWith('GOLDEN ')).map(x=>x.slice(7))
 assert.deepEqual(rows.map(x=>[JSON.parse(x).scen,JSON.parse(x).side]),[[scen,0],[scen,1]])
 return rows
}
let same=0
for(const id of sheets){
 const scen='fan'+id
 try{
  const prior=run(priorRoot,scen),next=run(process.cwd(),scen)
  assert.ok(prior.every((line,i)=>line===next[i]),'different battle result')
  same++
 }catch(e){console.error(scen,e.message.slice(-400));process.exitCode=1}
}
console.log(`${same}/${sheets.length} additional ${label} pairs identical`)
