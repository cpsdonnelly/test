// Score each immutable ultraD checkpoint independently, never feed test games back into training.
import fs from 'node:fs'
import {Worker} from 'node:worker_threads'
import {once} from 'node:events'
const dir='/tmp/ultraD/', report='audit/gothic108.md', models=['genetic','learned','combined'];process.env.ADMIRAL=dir+'gen100.json';process.env.CAMPAIGN_TRIAL='1'
const worker=new Worker(new URL('./curriculum.mjs',import.meta.url),{argv:['worker','0','normal,normal','gothic108',dir+'empty']});
const log=['# UltraD • Gothic vs Gothic • 1,000 each','Fleet Battle, W–D–L against Normal. Same ten terrain/dice seeds replayed in both seats at every checkpoint for each model. Small diagnostic, not a promotion test.','', '|Trained|Genetic|Learned|Combined|','|---:|---:|---:|---:|'];
try{for(let n=100;n<=10000;n+=100){const path=dir+'gen'+n+'.json',out=dir+'gothic108-'+n+'.json';if(!fs.existsSync(path)){if(process.argv.includes('ready'))break;await new Promise(resolve=>{const watch=fs.watch(dir,()=>{if(fs.existsSync(path)){watch.close();resolve()}});if(fs.existsSync(path)){watch.close();resolve()}})}
const m=JSON.parse(fs.readFileSync(path));if(m.generation!==n)throw Error('wrong checkpoint');const rows=fs.existsSync(out)?JSON.parse(fs.readFileSync(out)):[];
if(!rows.length){for(const model of models)for(let index=0;index<10;index++){worker.postMessage({gothic108:true,epoch:'mirror108',slot:index,index,retry:0,m,test:true,opp:[model,'normal']});const [pair]=await once(worker,'message');if(pair.error)throw Error(pair.error);rows.push(...pair)}fs.writeFileSync(out,JSON.stringify(rows))}
const scores=models.map(t=>{const r=rows.filter(x=>x.opp[0]===t);if(r.length!==20||r.some(x=>x.j.keys.join()!= 'gothic,gothic'))throw Error('bad fixture');const wins=r.filter(x=>x.winner===x.learning.labSide).length,d=r.filter(x=>x.winner===null).length;return [wins,d,20-wins-d].join('–')});const line=`|${n*200}|${scores.join('|')}|`;log.push(line);fs.writeFileSync(report,log.join('\n')+'\n');console.log(line)} }finally{await worker.terminate()}
