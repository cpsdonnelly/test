// Freeze this policy before training. Hold whole convoy and pursuit families,
// including numbered magazine scenarios, and all initiative activations apart.
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {SCEN_FAM} from '../scenfam.js'
import {SCENARIOS,TRAIN_FAN_SCENS,ruleIndex} from './features.mjs'
import {loadAll} from './data.mjs'
const [src,out]=process.argv.slice(2)
const families=['40','80']
const family=s=>(/^fan\d{5}$/.test(s)?s.slice(3):SCEN_FAM[s]||'').slice(0,2)
const HOLD=SCENARIOS.filter(s=>families.includes(family(s)))
if(!src||!out)throw Error('node learned/checkpoint26.mjs source output')
if(src!=='check'){
 if(fs.existsSync(out))throw Error('use a fresh output')
 const r=spawnSync(process.execPath,[new URL('./export.mjs',import.meta.url).pathname,src,out],{stdio:'inherit',env:{...process.env,PILOT_RUN:'checkpoint',HOLD:HOLD.join(','),HOLDRULES:'a:init',PER_GAME:'4'}})
 if(r.status!==0)throw Error('export failed')
}
const D=loadAll(out),m=D.meta
if(m.cutShort||m.duplicates||m.usable!==m.games||m.pilotSource!=='checkpoint'||m.HOLD.join()!==HOLD.join()||m.HOLDRULES.flat().join()!=='a:init')throw Error('recording inventory')
const seen=new Map(),bySource={},byFamily={},splits={},parts=[.25,.5,1].map(part=>({part,games:0,positions:0}))
let initiative=0,forcedStandard=0,ng=0
for(const l of fs.readFileSync(out+'/pilots.ndjson','utf8').trimEnd().split('\n')){
 const r=JSON.parse(l),s=r.scenario,f=family(s),spec=r.ruleset.includes('a:init'),n=r.positions.length
 if(!n||r.game!==ng++||!f||s.startsWith('fan')&&!TRAIN_FAN_SCENS.includes(s))throw Error('bad row '+r.key)
 if((families.includes(f)||spec||r.key.startsWith('eval26-init/'))!==(r.split==='holdout')||seen.has(r.key)&&seen.get(r.key)!==r.split)throw Error('split overlap '+r.key)
 seen.set(r.key,r.split)
 const T=D[r.split],stats=splits[r.split]??={games:0,positions:0}
 for(let j=0;j<n;j++){
  const i=stats.positions++
  if(T.game[i]!==r.game||SCENARIOS[T.scen[i]]!==s||ruleIndex(T.globRow(i))!==(spec?2:0)||![0,1].includes(r.after[j])||!Number.isFinite(T.margin[i])||T.result[i]>2)throw Error('position mismatch '+r.key)
 }
 stats.games++;bySource[r.code]=(bySource[r.code]||0)+1
 if(spec)initiative++
 else if(r.key.startsWith('eval26-init/'))forcedStandard++
 if(families.includes(f))byFamily[f]=(byFamily[f]||0)+1
 if(r.split==='train')for(const p of parts)if((Math.imul(r.game+1,2654435761)>>>0)/4294967296<p.part){p.games++;p.positions+=n}
}
if(ng!==m.games||families.some(f=>!byFamily[f])||!initiative||['train','val','test','holdout'].some(k=>!splits[k]?.games||splits[k].positions!==D[k].n))throw Error('missing split')
const report={rules:m.rules,games:ng,positions:m.positions,fixtures:seen.size,bySource,byFamily,initiative,forcedStandard,splits,parts,overflow:m.overflow,oldRules:m.oldRules}
fs.writeFileSync(out+'/verified.json',JSON.stringify(report,null,2)); console.log(JSON.stringify(report))
