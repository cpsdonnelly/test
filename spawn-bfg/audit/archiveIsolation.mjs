import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {heldTrial, TRAIN_FAN_SCENS} from '../learned/features.mjs'
const env={GOLDEN:'1',SCENS:'fan50011',MATCHES:'gothic,incursion',WORKERS:'1',MODES:'std'}
assert(heldTrial(env.SCENS)&&!TRAIN_FAN_SCENS.includes(env.SCENS))
const fixed=['compare','sharp','heur','4','golden']
for(const [args,extra] of [[fixed,{SNAP:'/dev/null'}],[fixed,{SCENS:'fan90011'}],[fixed,{GOLDEN:''}],
  [fixed,{BUILD:'1'}],[['tune'],{}],[['compare','sharp','heur','4','other'],{}]]){
 const r=spawnSync(process.execPath,['sharpbench.mjs',...args],{env:{...env,...extra, ...(!extra.GOLDEN&&extra.GOLDEN===''?{NO_CHECKS:'1'}:{})},encoding:'utf8'})
 assert.equal(r.status,1)
 assert.match(r.stderr,/Error: Print-only scenario excluded from training:/)
}
console.log('Six held-trial rejection cases passed')
