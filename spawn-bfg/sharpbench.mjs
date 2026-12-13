// Offline bench and tuner for the sharp AI mind. Never touches the live game. Run from the world root:
//   node sharpbench.mjs compare <mindA> <mindB> <pairs> <seedTag> [weightsJSON]   pooled result over MATCHES
//   node sharpbench.mjs tune <generations> <pairsPerMatch> <ledger.ndjson>          tune the SHARP weights (resumes)
//   node sharpbench.mjs holdout <pairs> <ledger.ndjson>                            final weights vs defaults on fresh seeds
// Env: WORKERS (default 4), MATCHES (space-separated "listA,listB" pairs; default below).
// A pair plays one seed twice with the two minds swapping sides, so Normal vs Normal scores exactly 50%.
// Fitness is the VP margin (lower noise than wins; running away or holding back costs VP, so cowardice is punished).
import {readFileSync,writeFileSync,mkdtempSync,rmSync,existsSync,appendFileSync} from 'node:fs'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
const MATCHES=(process.env.MATCHES||'gothic,incursion incursion,gothic gothic,gothic incursion,incursion crusade,greentide greentide,renegades explorator,crusade13 harvest,armageddon hivefleet,bastion corsair,incursion kororvesh,gothic bakka,banisher craftworld,crusade13 gothic,kororvesh').split(' ')
// the weights the tuner may move, with their search ranges (see the SHARP comment in game.js)
const SPACE={wear:[0,.6],threat:[0,4],guns:[0,1],brace:[.25,4],move:[0,3],risk:[0,2]}
const seed=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}

if(!isMainThread){
  const dir=mkdtempSync('/tmp/sharpb-'),root=pathToFileURL(process.cwd()+'/').href
  Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'}})
  let src=readFileSync('game.js','utf8').replace("=>typeof id===","=>id.units?id:typeof id===").replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
  const patch=(a,b)=>{if(!src.includes(a))throw Error('game.js changed: cannot patch '+a);src=src.replace(a,b)}
  patch('const winName = (team) => {','const winName = (team) => { if(globalThis.bfgBench)return "SEAT"+team;')
  patch('function newGame() {','function newGame() { clock=0;')
  writeFileSync(dir+'/a.mjs',src+'\nexport {SCENS,defaultBuild,newGame,scenarioPhase,G,SHARP};export function setup(g){G=g}')
  const a=await import(dir+'/a.mjs');rmSync(dir,{recursive:true})
  const base={...a.SHARP},copy=x=>JSON.parse(JSON.stringify(x))
  parentPort.on('message',async({minds,weights,match,key})=>{try{
    const [L0,L1]=match.split(','),out=[]
    for(const side of [0,1]){
      Object.assign(a.SHARP,base,weights||{})
      a.SCENS.fleet.limit=1000;a.setup({scen:'fleet',atk:0,auto:true})
      const lists=[a.defaultBuild(0,L0,true),a.defaultBuild(1,L1,true)].map(copy);lists.forEach((b,t)=>b.team=t);a.G.build={lists}
      Math.random=seed(key)
      const B=globalThis.bfgBench={scen:'fleet',left:1,lists,trials:[0,0]};globalThis.bfgAtk=0;globalThis.bfgMind=side?[minds[1],minds[0]]:minds
      a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0))
      if(!B.done)throw Error('unfinished '+key)
      const m=/^SEAT([01]) WINS/.exec(a.G.result),g=B.games.at(-1)
      out.push({score:m?Number(+m[1]===side):.5,margin:side?g.vpChaos-g.vpImp:g.vpImp-g.vpChaos})
    }
    parentPort.postMessage({score:(out[0].score+out[1].score)/2,margin:(out[0].margin+out[1].margin)/2})
  }catch(e){parentPort.postMessage({error:String(e.stack||e)})}})
}else{
  const here=fileURLToPath(import.meta.url),N=+(process.env.WORKERS||4),pool=Array.from({length:N},()=>new Worker(here))
  // play every job (one seeded pair each) across the workers; returns results in job order
  async function run(jobs){const res=Array(jobs.length);let next=0
    await Promise.all(pool.map(async w=>{while(next<jobs.length){const i=next++;res[i]=await new Promise(ok=>{w.once('message',ok);w.postMessage(jobs[i])});if(res[i].error)throw Error(res[i].error)}}))
    return res}
  const stat=v=>{const m=v.reduce((a,b)=>a+b,0)/v.length,se=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(v.length*(v.length-1)));return {m,se}}
  const fixtures=(tag,pairs)=>MATCHES.flatMap(match=>Array.from({length:pairs},(_,i)=>({match,key:tag+'/'+match+'/'+i})))
  const evaluate=(minds,weights,fx)=>run(fx.map(f=>({...f,minds,weights})))
  const [mode,...args]=process.argv.slice(2)
  try{
  if(mode==='compare'){const [A,B,pairs,tag,w]=args,r=await evaluate([A,B],w?JSON.parse(w):null,fixtures(tag,+pairs))
    const s=stat(r.map(x=>x.score)),v=stat(r.map(x=>x.margin))
    console.log(`${A} vs ${B}: ${r.length*2} games, score ${(100*s.m).toFixed(1)}% ±${(196*s.se).toFixed(1)}, VP margin ${v.m.toFixed(1)} ±${(1.96*v.se).toFixed(1)}`)}
  if(mode==='tune'){
    // (1+1) search with common random numbers: each generation draws fresh seeds, plays the incumbent and one candidate
    // (the incumbent with one or two weights moved) on the same seeds, and keeps the candidate only when its paired
    // VP-margin gain is above two standard errors. Every generation is appended to the ledger; a rerun resumes.
    const [gens,pairs,ledger]=args,rows=existsSync(ledger)?readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[]
    let best=rows.length?rows.at(-1).incumbent:{},start=rows.length
    for(let g=start;g<+gens;g++){
      const rnd=seed('tune/'+g),cand={...best},keys=Object.keys(SPACE)
      for(let k=0;k<1+(rnd()<.4);k++){const name=keys[Math.floor(rnd()*keys.length)],[lo,hi]=SPACE[name],cur=cand[name]??{wear:.2,guns:0,threat:2,move:0,risk:.5,brace:1}[name]
        cand[name]=+Math.min(hi,Math.max(lo,cur+(rnd()*2-1)*(hi-lo)*.25)).toFixed(3)}
      const fx=fixtures('tune'+g,+pairs),[inc,can]=[await evaluate(['sharp','heur'],best,fx),await evaluate(['sharp','heur'],cand,fx)]
      const d=stat(can.map((x,i)=>x.margin-inc[i].margin)),keep=d.m>2*d.se
      const row={g,incumbent:keep?cand:best,tried:cand,gain:+d.m.toFixed(2),se:+d.se.toFixed(2),kept:keep,
        incScore:+(stat(inc.map(x=>x.score)).m*100).toFixed(1),canScore:+(stat(can.map(x=>x.score)).m*100).toFixed(1)}
      appendFileSync(ledger,JSON.stringify(row)+'\n');console.log(JSON.stringify(row));if(keep)best=cand}
    console.log('weights',JSON.stringify(best))}
  if(mode==='holdout'){
    // the tuned weights against the defaults on seeds no generation used; adopt only if the gain holds here
    const [pairs,ledger]=args,rows=readFileSync(ledger,'utf8').trim().split('\n').map(JSON.parse),w=rows.at(-1).incumbent,fx=fixtures('holdout',+pairs)
    const [d0,d1]=[await evaluate(['sharp','heur'],null,fx),await evaluate(['sharp','heur'],w,fx)],d=stat(d1.map((x,i)=>x.margin-d0[i].margin))
    const s=k=>stat(k.map(x=>x.score)).m*100
    console.log(JSON.stringify({weights:w,defaultScore:+s(d0).toFixed(1),tunedScore:+s(d1).toFixed(1),marginGain:+d.m.toFixed(2),se:+d.se.toFixed(2),adopt:d.m>2*d.se}))}
  }finally{for(const w of pool)w.terminate()}
}
