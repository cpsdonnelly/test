set -e
rsvg-convert -w 480 atlas/five1371.svg >/tmp/five1371.png
spawn see /tmp/five1371.png
node --input-type=module <<'JS'
import {fan678,zones678} from './fan678.js'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
for(const [i,key] of ['80102','90001','90006','10131','50406'].entries()){const c=fan678['fan'+key];assert.equal(c.fan.n,31+i);assert(c.sub.includes(c.fan.rule680)&&c.sub.includes('Not automated'));assert.equal(c.limit??c.limits.atk,c.limit??c.limits.def);console.log(c.name,c.turns)}
const r=fan678.fan10131.fan
for(const t of [0,1]){const [z]=zones678(r,!!t);assert.deepEqual([z.x0,z.x1,z.z0,z.z1],t?[3,6,-6,-3]:[-6,-3,3,6]);const p=spawnSync(process.execPath,['audit/batch1369.mjs','fan10131',t],{timeout:18000,encoding:'utf8'});console.log(p.stdout,p.stderr.slice(-220));if(p.status!==0)process.exitCode=1}
JS
