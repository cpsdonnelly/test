/* Compare the fixed battle record. No tuning switches or snapshots in this run.
   One new process per scenario, one worker inside it, both seats in seed order. */
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import fs from 'node:fs'
const run=promisify(execFile)
const dir=fileURLToPath(new URL('..',import.meta.url))
const catalogue=`iyanden clash fleet engage raid daemon131 blockade chance assault parol132 bait navigate
 domination storm convoy clashline ambush rear spaceport rescue surprise136 alien135 purge strike escalation
 docks breaker mach pelu hidden gauntlet fan10001 fan10141 fan10266 fan30016 fan40006 fan50036 fan60005
 fan60502 fan80026 fan80521 fan90056 fan90149`.split(/\s+/)
const fixture={minds:['sharp','heur'],match:'gothic,incursion',pairs:4,tag:'golden',mode:'std',workers:1}
const file=new URL('./golden.txt',import.meta.url)
const meta=new URL('./golden-runtime.json',import.meta.url)
const digest=text=>createHash('sha256').update(text).digest('hex')
const {versions,arch,platform,env}=process
const runtime=versions.bun?`Bun ${versions.bun}`:`Node ${versions.node} V8 ${versions.v8}`
console.log(`Replay: ${runtime} ${platform}/${arch}`)
const command=process.argv[2]
if(!['check','record','probe'].includes(command))throw Error('Use check, probe or record')
const probe=command==='probe'
if(!probe&&versions.bun)throw Error('Use real Node for the reference gate, not its Bun alias. For diagnosis use probe.')
if(!probe&&(env.GOLDEN_SCENS||env.GOLDEN_PAIRS||env.GOLDEN_MATCHES)){
 throw Error('Partial runs cannot check or replace the record. Use probe for a subset of scenarios.')
}
const scenarios=probe&&env.GOLDEN_SCENS?env.GOLDEN_SCENS.trim().split(/\s+/):catalogue
if(new Set(scenarios).size!==scenarios.length||scenarios.some(s=>!catalogue.includes(s))){
 throw Error('Select unique scenarios from the reference suite')
}
const {pairs,minds,match,tag,mode,workers}=fixture
function validate(lines,scen){
 if(lines.length!==pairs*2)throw Error(`${scen}: incomplete replay, ${lines.length} seats`)
 for(const [i,line] of lines.entries()){
  const g=JSON.parse(line)
  if(g.scen!==scen||g.side!==i%2||g.key!==`${tag}/${match}/${Math.floor(i/2)}`||
    !g.result||!Array.isArray(g.ships)||!g.ships.length||g.vp?.length!==2||!g.vp.every(Number.isFinite)){
   throw Error(`${scen}: invalid battle record at seat ${i}`)
  }
 }
 return lines
}
const reference=new Map()
if(command!=='record'){
 const data=fs.readFileSync(file,'utf8')
 if(fs.existsSync(meta)){
  const saved=JSON.parse(fs.readFileSync(meta,'utf8'))
  if(saved.sha256!==digest(data))throw Error('Record and runtime receipt disagree')
  console.log('Recorded:',saved.runtime,saved.platform,saved.arch)
 }
 const lines=data.trim().split(/\r?\n/)
 for(const scen of catalogue)reference.set(scen,validate(lines.splice(0,2*pairs),scen))
 if(lines.length)throw Error('Unexpected extra games in reference')
}
const results=[]
let next=0
async function replay(){
 while(next<scenarios.length){
  const i=next++,scen=scenarios[i]
  const {stdout}=await run(process.execPath,['sharpbench.mjs','compare',...minds,String(pairs),tag],{
   cwd:dir,encoding:'utf8',timeout:900000,maxBuffer:1<<26,
   env:{PATH:env.PATH,HOME:env.HOME,TZ:'UTC',LANG:'C',GOLDEN:'1',SCENS:scen,
    WORKERS:String(workers),MATCHES:match,MODES:mode}
  })
  const lines=stdout.split(/\r?\n/).filter(l=>l.startsWith('GOLDEN ')).map(l=>l.slice(7))
  results[i]=validate(lines,scen)
 }
}
await Promise.all(Array.from({length:Math.min(3,scenarios.length)},replay))
const text=results.flat().join('\n')+'\n'
console.log('Replay SHA256:',digest(text))
if(command==='record'){
 const receipt={runtime,platform,arch,fixture,scenarios,sha256:digest(text)}
 fs.writeFileSync(file,text)
 fs.writeFileSync(meta,JSON.stringify(receipt,null,2)+'\n')
 console.log(`Recorded ${results.flat().length} games with runtime receipt`)
}else{
 const differences=[]
 let winners=0
 const winner=s=>/^SEAT[01] WINS/.exec(s)?.[0]??s
 for(const [i,scen] of scenarios.entries())for(const [j,line] of results[i].entries()){
  const saved=reference.get(scen)[j]
  if(saved===line)continue
  const a=JSON.parse(saved),b=JSON.parse(line)
  const fields=Object.keys({...a,...b}).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]))
  if(winner(a.result)!==winner(b.result))winners++
  differences.push(`${scen}:${j>>1}/${b.side} ${fields.join(',')||'encoding'}`)
 }
 const n=results.flat().length
 if(differences.length){
  console.error(differences.join('\n'))
  console.error(`${differences.length} of ${n} games differ; ${winners} changed winner/draw`)
  process.exitCode=1
 }else console.log(`All ${n} games match${probe?' (diagnostic only)':''}`)
}
