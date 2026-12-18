// Reconstruct broken epoch 26 fixture keys; current Normal mirror, not old policies or data.
import fs from 'node:fs';import zlib from 'node:zlib';import {execFileSync} from 'node:child_process';import assert from 'node:assert/strict'
const [old,dir]=process.argv.slice(2);const keys=new Set
for(const f of fs.readdirSync(old).filter(f=>f.endsWith('.gz')))for(const line of zlib.gunzipSync(fs.readFileSync(old+'/'+f)).toString().trim().split('\n')){const r=JSON.parse(line);if(r.scen==='iyanden'&&r.rules===26&&!r.pts[1])keys.add(r.key)}
assert(keys.size>0);const fixtures=Array.from(keys,key=>({key,match:key.split('/')[2],only:'iyanden'}))
const s=fs.readFileSync('sharpbench.mjs','utf8'),needle="  if(mode==='pools'){";assert(s.includes(needle));const path=dir+'/check573.mjs';fs.writeFileSync(path,s.replace(needle,`  if(mode==='repro'){const f=${JSON.stringify(fixtures)};const r=await evaluate(['heur','heur'],null,f,null);if(r.some(q=>q.margin!==0||q.score!==.5))throw Error('asymmetric');console.log('Replayed',r.length*2,'games')}
`+needle));execFileSync(process.execPath,['check573.mjs','repro'],{cwd:dir,stdio:'inherit',env:{...process.env,SHARP922:'1',BUILD:'1',VARIED:'1',SCENS:'iyanden',LIMITS:'500 750 1000 1500 2000',WORKERS:'2',LIMDEBUG:'1'}})
