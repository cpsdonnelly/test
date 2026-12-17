// Run from the game root once at batch close: node audit/batch773.mjs
import {readFileSync,readdirSync,writeFileSync,mkdtempSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const dir=mkdtempSync(join(tmpdir(),'fleet-batch-')),failures=[],summary=[]
console.log('Batch report:',dir)
function fail(name,msg){failures.push({name,msg});console.error(name,msg)}
function syntax(path){for(const item of readdirSync(path,{withFileTypes:true})){
 if(item.name.startsWith('.')||['memory','history','lib','node_modules'].includes(item.name))continue
 const p=join(path,item.name);if(item.isDirectory())syntax(p);else if(/\.m?js$/.test(p)){
 const r=spawnSync(process.execPath,['--input-type=module','--check'],{input:readFileSync(p),encoding:'utf8'});if(r.status!==0)fail(p,r.stderr||String(r.error))
 }}}
syntax('.')
const src=readFileSync('sharpbench.mjs','utf8'),base=src.match(/const ALL_SCENS='([^']+)'/)[1].split(' ')
const {fan678}=await import('data:text/javascript;base64,'+readFileSync('fan678.js').toString('base64'))
const fans=Object.keys(fan678)
function run(scen,a,b,kind){
 const name=[kind,scen,a,b].join('-'),balance=kind==='bal',whole=scen==='all',env={...process.env,SCENS:scen,WORKERS:whole?'4':balance?'2':'1',GAMEDUMP:'1',MATCHES:whole?'random:40':balance?'random:12':'random:1'}
 delete env.SNAP;delete env.VARIED;if(balance)env.VARIED='1'
 const proc=spawnSync(process.execPath,['sharpbench.mjs','compare',a,b,whole?'2':'1',kind],{env,encoding:'utf8',maxBuffer:128*1024*1024,timeout:whole?7200000:600000})
 writeFileSync(join(dir,name+'.log'),[proc.stdout,proc.stderr].join('\n'))
 try{
 if(proc.status!==0)throw Error(proc.error||'bench exit '+proc.status)
 const rows=[...proc.stderr.matchAll(/^GAME (\{.*\})$/gm)].map(m=>JSON.parse(m[1]))
 rows.sort((a,b)=>String(a.key).localeCompare(String(b.key))||a.side-b.side)
 if(!rows.length||rows.length%2)throw Error('missing or incomplete pairs')
 const seat=r=>{if(/^SEAT0 WINS/.test(r.result))return 0;if(/^SEAT1 WINS/.test(r.result))return 1;if(/STALEMATE/.test(r.result))return 2;throw Error('unknown result '+r.result)}
 let wins=0,loss=0,draw=0
 for(let i=0;i<rows.length;i+=2){if(rows[i].key!==rows[i+1].key||rows[i].side!==0||rows[i+1].side!==1)throw Error('incomplete fixture');const x=seat(rows[i]),y=seat(rows[i+1]);if(a===b&&x!==y)throw Error('mirror diverged at pair '+i/2);if(x===0)wins++;else if(x===1)loss++;else draw++}
 const n=rows.length/2,entry={name,pairs:n,mirror:a===b?'50%':undefined}
 if(balance)Object.assign(entry,{attacker:wins/n,defender:loss/n,draw:draw/n,flag:Math.max(wins,loss)/n>=.85})
 entry.score=proc.stdout.trim().split('\n').at(-1);summary.push(entry);return entry.flag
 }catch(e){fail(name,String(e));return false}
}
for(const a of ['heur','sharp'])run('all',a,'heur','final')
for(const code of fans)for(const a of ['heur','sharp'])run(code,a,'heur','fan')
for(const code of new Set([...base,...fans]))if(run(code,'heur','heur','bal'))run(code,'sharp','sharp','bal')
writeFileSync(join(dir,'report.json'),JSON.stringify({failures,summary},null,2));console.log(summary.length,'runs completed;',failures.length,'failures',dir);if(failures.length)process.exitCode=1
