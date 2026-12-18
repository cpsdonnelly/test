// Run from the world root: node mega.mjs /tmp/tacticaMega
import {Worker} from 'node:worker_threads'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const dir=process.argv[2];fs.mkdirSync(dir,{recursive:true});process.env.ADMIRAL='admiral-restart.json';process.env.CAMPAIGN_TRIAL='1';
const read=f=>JSON.parse(fs.readFileSync(f)),save=(f,x)=>{fs.writeFileSync(f+'.part',JSON.stringify(x));fs.renameSync(f+'.part',f)}
const ultra=process.argv[3]==='ultra';if(ultra)execFileSync(process.execPath,['evolve.mjs','init','-',dir+'/initial.json']);const superRun=process.argv[3]==='super',first=read(ultra?dir+'/initial.json':superRun?'/tmp/cycleB/gen500.json':process.env.ADMIRAL),path=n=>dir+'/gen'+n+'.json';if(!fs.existsSync(path(0)))save(path(0),first)
let pool=[];function launch(i){const w=new Worker(new URL('./curriculum.mjs',import.meta.url),{argv:['worker','0','normal,normal','mega',dir+'/empty']});pool[i]=w;return w}
for(let i=0;i<4;i++)launch(i)
async function batch(n,test=false){const m=read(path(n)),prior=read(path(Math.max(0,n-250))),epoch=ultra?(test?'ultraHoldout':'cycleBUltra'+n):test?(superRun?'validationC':'validationB'):(superRun?'cycleBSuper':'cycleB')+n;
const names=['genetic','learned','combined'],pairs=names.flatMap(p=>['normal','ev'].map(q=>[p,q])).concat([['genetic','learned'],['combined','learned'],['combined','genetic']],names.map(p=>[p,'old'+p]));
const rows=[],N=test?100*pairs.length:100;let next=0;
await Promise.all(pool.map(async(_,i)=>{while(next<N){let slot=next++,opp=test?pairs[Math.floor(slot/100)]:['combined','normal'];for(let retry=0;;retry++){
if(retry>30)throw Error('too many failures '+slot);
const msg={epoch,slot,index:test?slot%100:slot%10,retry,m,prior,test,opp};const w=pool[i];const res=await new Promise(resolve=>{const timer=setTimeout(()=>{w.terminate();launch(i);resolve({error:'timeout'})},30000);w.once('message',r=>{clearTimeout(timer);resolve(r)});w.postMessage(msg)});
if(res.error){fs.appendFileSync(dir+'/rejects',JSON.stringify([epoch,slot,retry,opp,res.error])+'\n');continue}rows.push(...res);break}
}}));rows.sort((a,b)=>a.slot-b.slot||a.learning.labSide-b.learning.labSide);
if(!test){const f=dir+'/games'+n;fs.writeFileSync(f,rows.map(r=>JSON.stringify(r)).join('\n')+'\n');execFileSync(process.execPath,['evolve.mjs',f,path(n),path(n+1)+'.part']);fs.renameSync(path(n+1)+'.part',path(n+1));if(ultra){const compact=rows.map((r,i)=>[r.winner,i<20?r.j:null,i<20?r.lists:null]);save(f+'.compact',compact);fs.unlinkSync(f)}if(n%10===0)console.log('trained',200*(n+1),'generation',n);return}
const out={};for(const p of pairs){const r=rows.filter(x=>String(x.opp)===String(p)),val=r.map(x=>x.winner===null?.5:+(x.winner===x.learning.labSide));let pts=[];for(let i=0;i<val.length;i+=2)pts.push((val[i]+val[i+1])/2);const mean=pts.reduce((a,b)=>a+b)/pts.length;out[p]={wins:val.filter(v=>v===1).length,draw:val.filter(v=>v===.5).length,mean,pairedSE:Math.sqrt(pts.reduce((s,v)=>s+(v-mean)**2,0)/9900)}}save(dir+'/tests'+n,rows);save(dir+'/comparison'+n,out);console.log(n,JSON.stringify(out))}
for(let n=0;n<(ultra?10000:superRun?2500:500);n++){if(!fs.existsSync(path(n+1)))await batch(n);if((n+1)%250===0&&!fs.existsSync(dir+'/comparison'+(n+1)))await batch(n+1,true)}pool.forEach(w=>w.terminate())
