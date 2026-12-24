import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {SCENARIOS,TRAIN_FAN_SCENS,heldTrial} from '../learned/features.mjs'
import {releasedKeys} from '../publicSheets.js'
import {frozenSelection} from '../learned/pairedBudget.mjs'
import {readFileSync} from 'node:fs'
assert.deepEqual(SCENARIOS.filter(s=>releasedKeys.includes(s)&&!heldTrial(s)),TRAIN_FAN_SCENS)
assert(SCENARIOS.includes('fan80102')&&!TRAIN_FAN_SCENS.includes('fan80102'))
assert(frozenSelection({rules:210,code:'fafde603f62f',key:'sharp2m4545-8/19/explorator,harvest/2'}))
for(const f of ['learned/export.mjs','sharpbench.mjs']){if(process.versions.bun)new Bun.Transpiler({loader:'js'}).transformSync(readFileSync(f,'utf8'));else assert.equal(spawnSync(process.execPath,['--check',f]).status,0)}
assert(readFileSync('sharpbench.mjs','utf8').includes('if(blockedTrial(only))'))
assert(readFileSync('learned/export.mjs','utf8').includes('if (F.soloDrill(rec.scen))'))
const r=spawnSync(process.execPath,['sharpbench.mjs','factions'],{env:{...process.env,SCENS:'fleet fan80102'},encoding:'utf8',timeout:30000})
assert.match(r.stderr,/Gunnery Practice is solo/,r.stderr.slice(0,300))
const {fan678}=await import('../fan678.js')
const trials=SCENARIOS.filter(k=>{if(k!=='fan90021'&&releasedKeys.includes(k))return false;const f=fan678[k]?.fan;return k==='fan90021'||f&&/generic trial|generic fleet trial|^print/i.test(f.rule680+' '+f.missing)})
assert.deepEqual(SCENARIOS.filter(k=>heldTrial(k)&&(k!=='fan80102'||!releasedKeys.includes(k))),trials)
assert(readFileSync('learned/export.mjs','utf8').includes('if (F.heldTrial(rec.scen))'))
const q=spawnSync(process.execPath,['sharpbench.mjs','factions'],{env:{...process.env,SCENS:'fleet fan50002'},encoding:'utf8',timeout:30000})
assert.match(q.stderr,/Print-only scenario excluded from training: fan50002/)
console.log('pinned schedule intact, explicit drill rejected, future fan pool:',TRAIN_FAN_SCENS.length)
