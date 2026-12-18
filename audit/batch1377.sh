set -e
rsvg-convert -w 450 atlas/ten1377.svg >/tmp/d1377.png
spawn see /tmp/d1377.png
node --input-type=module <<'JS'
import {fan678,edge680} from './fan678.js'
import {loadGame} from './audit/loadgame.mjs'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','farEdge694','canLeave50'])
for(let n=41;n<=50;n++){const r=Object.values(fan678).find(v=>v.fan.n===n);assert(r.sub.includes('Not automated:'));console.log(n,r.name)}
for(let t of [0,1])for(let code of ['fan40008','fan80106']){let r=spawnSync(process.execPath,['audit/batch1369.mjs',code,t],{encoding:'utf8',timeout:16000});console.log(r.stdout,r.stderr.slice(-220));if(r.status!==0)process.exitCode=1}
for(let t of [0,1])for(let dir of [-1,1]){a.newGame();Object.assign(a.G,{atk:t,scen:'fan40008',entry685:dir});const s={team:1-t,x:0,z:0};assert(!a.canLeave50(s));assert(a.farEdge694(s,10*dir,0));assert(!a.farEdge694(s,-10*dir,0));assert(!a.farEdge694(s,10*dir,10))}
assert(edge680(48,false,9,0,9,6));assert(!edge680(48,true,9,0,9,6));assert(!edge680(48,false,-9,0,9,6));console.log('exit cases passed')
JS
