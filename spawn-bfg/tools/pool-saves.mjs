/* One pool of saved games for the trainer, from any number of runs. Each file is read once: the pool remembers it by its contents.
     node tools/pool-saves.mjs <pool> <name>=<snaps folder> [<name>=<snaps folder> ...]        WORKERS=3
   <pool>/ready/*.ndjson.br    games the network can learn from, each once, missing mission facts filled in: feed this folder to learned/export.mjs
   <pool>/checked/files.tsv    every file read: sha1 of its contents, bytes, games, unreadable lines, source, name
   <pool>/checked/games-*.tsv.br   every game read: id, first 12 of its file's sha1, line, rules, why not used ('' = in ready), mission facts recorded, positions, mission, run
   <pool>/summary.json         the counts
   A game's id is its fixture, seat, players and weights. Of two copies the usable one is kept, then the one with more recorded.
   Safe to stop and run again: finished files are kept in <pool>/work until the pool is updated. The sources are never changed. */
import fs from 'node:fs'
import {Worker,isMainThread,workerData as W,parentPort} from 'node:worker_threads'
import {createHash} from 'node:crypto'
import {isDeepStrictEqual as same} from 'node:util'
import {brotliCompressSync,brotliDecompressSync,gunzipSync,constants as Z} from 'node:zlib'
import {packGame,unpackGame,savedFiles} from '../learned/packing.mjs'
import {refusal} from '../learned/refusal.mjs'
const BLOCK=400,sha=(x,n=40)=>createHash('sha1').update(x).digest('hex').slice(0,n)
const press=text=>brotliCompressSync(text,{params:{[Z.BROTLI_PARAM_QUALITY]:9,[Z.BROTLI_PARAM_LGWIN]:24,[Z.BROTLI_PARAM_SIZE_HINT]:Buffer.byteLength(text)}})
export const gameId=r=>sha(JSON.stringify([r.key,r.side,r.weights,r.minds]),20)
/* All whole lines of a file, and whether a crash cut it short. */
function linesOf(file){
 const b=fs.readFileSync(file)
 try{return [(file.endsWith('.br')?brotliDecompressSync(b):gunzipSync(b)).toString().split('\n'),0]}
 catch(e){if(file.endsWith('.br'))return [[],1];const lines=gunzipSync(b,{finishFlush:Z.Z_SYNC_FLUSH}).toString().split('\n');lines.pop();return [lines,1]}
}
const runOf=key=>key.split('/')[0].match(/-([0-9a-f]{8})-\d+$/)?.[1]??key.split('/')[0].slice(0,24)
function check({name,sum}){
 const [lines,cut]=linesOf(name),rows=[];let bad=cut
 lines.forEach((line,i)=>{if(!line.trim())return
  let r;try{r=unpackGame(JSON.parse(line))}catch{bad++;return}
  const s=r.snaps?.[0]||{}
  rows.push([gameId(r),sum.slice(0,12),i,r.rules,refusal(r),('prog' in s)+('draw' in s)+(s.ships?.some(q=>'ldn' in q)?1:0),r.snaps?.length||0,r.scen,runOf(r.key)].join('\t'))})
 return {sum,bad,rows}
}
async function worker(){
 if(W.stage==='check'){const out=W.pool+'/work/'+W.tag+'-'+W.w+'.tsv'
  for(const f of W.files){const {sum,bad,rows}=check(f);fs.appendFileSync(out,rows.map(r=>r+'\n').join('')+'DONE\t'+sum+'\t'+bad+'\t'+rows.length+'\n')}
  return parentPort.postMessage({})}
 const {fillGoals,fillable,openGame}=await import('../learned/fillGoals.mjs'),say=console.error
 await openGame();console.error=()=>{}
 let wait=[],n=0,filled=0,facts={},games=0
 const flush=()=>{if(!wait.length)return
  const file=W.pool+'/work/new-'+W.tag+'-'+W.w+'-'+String(n++).padStart(3,'0')+'.ndjson.br',text=wait.join('\n')+'\n',b=press(text)
  fs.writeFileSync(file,b);if(brotliDecompressSync(fs.readFileSync(file)).toString()!==text)throw Error('damaged '+file)
  games+=wait.length;wait=[]}
 for(const f of W.files){const [lines]=linesOf(f.name)
  for(const i of f.take){let line=lines[i],raw=JSON.parse(line),r=unpackGame(raw)
   if(fillable(r)){const before=r.snaps[0];r=await fillGoals(r,r.snaps.map((_,k)=>k));const added=[...new Set([...Object.keys(r.snaps[0]).filter(k=>!(k in before)&&k!=='filled'),...(r.snaps[0].ships.some((q,j)=>'ldn' in q&&!('ldn' in before.ships[j]))?['ldn']:[]),...(r.snaps.some((s,k)=>s.ships.some(q=>'way' in q))&&!before.ships.some(q=>'way' in q)&&!('prog' in before)?['way']:[])])]
    if(added.length)r.salvaged=added;filled++;for(const k of added)facts[k]=(facts[k]||0)+1;line=null}
   if(line===null||!raw.packed){line=JSON.stringify(packGame(r));if(!same(unpackGame(JSON.parse(line)),JSON.parse(JSON.stringify(r))))throw Error('packing changed '+r.key)}
   wait.push(line);if(wait.length>=BLOCK)flush()}}
 flush();console.error=say;parentPort.postMessage({games,filled,facts})
}
const crew=(stage,parts,pool,tag)=>Promise.all(parts.filter(p=>p.length).map((files,w)=>new Promise((ok,no)=>{const q=new Worker(new URL(import.meta.url),{workerData:{stage,files,pool,tag,w},resourceLimits:{maxOldGenerationSizeMb:3000}});let got;q.on('message',m=>{got=m;q.terminate()});q.on('error',no);q.on('exit',()=>got?ok(got):no(Error('a worker stopped')))})))
/* Even shares by size, biggest first. */
function deal(files,n){const parts=Array.from({length:n},()=>[]),load=Array(n).fill(0);for(const f of [...files].sort((a,b)=>b.size-a.size)){const w=load.indexOf(Math.min(...load));parts[w].push(f);load[w]+=f.size}return parts}
async function main(){
 const [pool,...sources]=process.argv.slice(2),N=+(process.env.WORKERS||3),tag=new Date().toISOString().slice(0,16).replace(/\D/g,'')
 if(!pool||!sources.length||sources.some(s=>!s.includes('=')))throw Error('pool-saves <pool> <name>=<snaps folder> ...')
 for(const d of ['ready','checked','work'])fs.mkdirSync(pool+'/'+d,{recursive:true})
 const table=pool+'/checked/files.tsv',known=new Set(fs.existsSync(table)?fs.readFileSync(table,'utf8').split('\n').map(l=>l.split('\t')[0]):[])
 const files=[];for(const s of sources){const at=s.indexOf('='),src=s.slice(0,at),dir=s.slice(at+1);for(const f of savedFiles(dir)){const b=fs.readFileSync(dir+'/'+f),sum=sha(b);if(known.has(sum))continue;known.add(sum);files.push({name:dir+'/'+f,file:f,src,sum,size:b.length})}}
 console.log(files.length+' new files, '+Math.round(files.reduce((n,f)=>n+f.size,0)/1e6)+' MB')
 if(!files.length)return
 // what an earlier, interrupted run already read
 const read=new Map(),collect=()=>{for(const f of fs.readdirSync(pool+'/work').filter(f=>f.endsWith('.tsv'))){let rows=[];for(const l of fs.readFileSync(pool+'/work/'+f,'utf8').split('\n')){const p=l.split('\t');if(p[0]==='DONE'){if(rows.length===+p[3])read.set(p[1],{bad:+p[2],rows});rows=[]}else if(p.length===9)rows.push(p)}}}
 collect();const left=files.filter(f=>!read.has(f.sum));console.log(files.length-left.length+' already read, reading '+left.length)
 await crew('check',deal(left,N),pool,tag);collect()
 const had=new Map();for(const f of fs.readdirSync(pool+'/checked').filter(f=>f.startsWith('games-')))for(const l of brotliDecompressSync(fs.readFileSync(pool+'/checked/'+f)).toString().split('\n')){const p=l.split('\t');if(p.length===9&&p[4]==='')had.set(p[0],1)}
 const best=new Map();let rows=0
 for(const f of files)for(const p of read.get(f.sum).rows){rows++;const old=best.get(p[0]);if(had.has(p[0]))continue;if(!old||(p[4]==='')>(old.p[4]==='')||(p[4]==='')===(old.p[4]==='')&&+p[5]>+old.p[5])best.set(p[0],{p,f})}
 const take=new Map();for(const {p,f} of best.values())if(p[4]===''){if(!take.has(f))take.set(f,[]);take.get(f).push(+p[2])}
 for(const f of fs.readdirSync(pool+'/work').filter(f=>f.startsWith('new-')))fs.unlinkSync(pool+'/work/'+f)
 console.log(rows+' games read, '+best.size+' new and different, '+[...take.values()].reduce((n,t)=>n+t.length,0)+' to learn from')
 const made=await crew('write',deal([...take].map(([f,t])=>({name:f.name,take:t.sort((a,b)=>a-b),size:t.length})),N),pool,tag)
 for(const f of fs.readdirSync(pool+'/work').filter(f=>f.startsWith('new-')))fs.renameSync(pool+'/work/'+f,pool+'/ready/'+f.slice(4))
 // repeats are named too, so the index accounts for every line read
 const text=files.flatMap(f=>read.get(f.sum).rows.map(p=>{const w=best.get(p[0]);return [...p.slice(0,4),p[4]!==''?p[4]:w&&w.p===p?'':'repeat',...p.slice(5)].join('\t')})).join('\n')+'\n'
 fs.writeFileSync(pool+'/checked/games-'+tag+'.tsv.br',press(text))
 fs.appendFileSync(table,files.map(f=>[f.sum,f.size,read.get(f.sum).rows.length,read.get(f.sum).bad,f.src,f.file].join('\t')+'\n').join(''))
 summary(pool);console.log(JSON.stringify(made));for(const f of fs.readdirSync(pool+'/work').filter(f=>f.endsWith('.tsv')))fs.unlinkSync(pool+'/work/'+f)
}
export function summary(pool){
 const seen=new Map(),bump=(o,k,n=1)=>o[k]=(o[k]||0)+n,files=fs.readFileSync(pool+'/checked/files.tsv','utf8').trim().split('\n').map(l=>l.split('\t')),src=new Map(files.map(p=>[p[0].slice(0,12),p[4]]))
 const out={files:files.length,gamesRead:0,different:0,ready:0,positions:0,fullyRecorded:0,unreadableLines:files.reduce((n,p)=>n+ +p[3],0),notUsed:{},readyByRun:{},readyByRules:{},readyByMission:{},readBySource:{}}
 for(const f of fs.readdirSync(pool+'/checked').filter(f=>f.startsWith('games-')).sort())for(const l of brotliDecompressSync(fs.readFileSync(pool+'/checked/'+f)).toString().trim().split('\n')){const p=l.split('\t');out.gamesRead++;bump(out.readBySource,src.get(p[1]))
  const old=seen.get(p[0]);if(old===undefined||p[4]==='')seen.set(p[0],p[4]==='repeat'?old??'repeat':p[4])
  if(p[4]===''){out.ready++;out.positions+=+p[6];out.fullyRecorded+=+p[5]===3;bump(out.readyByRun,p[8]);bump(out.readyByRules,p[3]);bump(out.readyByMission,p[7])}}
 out.different=seen.size;for(const why of seen.values())if(why)bump(out.notUsed,why)
 fs.writeFileSync(pool+'/summary.json',JSON.stringify(out,null,1)+'\n');return out
}
if(!isMainThread)await worker();else if(process.argv[1]===new URL(import.meta.url).pathname)await main()
