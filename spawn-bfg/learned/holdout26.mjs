// Frozen local 100k study. No validation or model selection on these rows.
// node learned/holdout26.mjs ARRAYS audit/eval26/net.json
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {loadSplit} from './data.mjs'
import {load,evaluate} from './model.mjs'
import {SCENARIOS,VERSION} from './features.mjs'
import {SCEN_FAM} from '../scenfam.js'
const [root,file]=process.argv.slice(2)
const input=f=>fs.readFileSync(f,'utf8'), meta=JSON.parse(input(root+'/meta.json'))
assert.equal(meta.version,VERSION); assert.deepEqual(meta.SCENARIOS,SCENARIOS)
const s=loadSplit(root+'/holdout',meta),net=load(input(file)),buckets={},seen=new Set()
assert.equal(s.n,78770);assert.equal(meta.rules,247)
for(const line of input(root+'/pilots.ndjson').trim().split('\n')){
 const row=JSON.parse(line);if(row.split!=='holdout')continue
 const sc=row.scenario,fam=(/^fan\d{5}$/.test(sc)?sc.slice(3):SCEN_FAM[sc]||'').slice(0,2)
 const groups=['all'];if(['40','80'].includes(fam))groups.push('family'+fam,'bothFamilies')
 if(row.ruleset.includes('a:init'))groups.push('initiative')
 else if(row.key.startsWith('eval26-init/'))groups.push('forcedStandard')
 assert(groups.length>1)
 for(const name of groups){const b=buckets[name]??={games:0,n:0,correct:0,ll:0,sq:0};b.games++}
 for(let j=0;j<row.positions.length;j++){
  const i=seen.size;assert.equal(SCENARIOS[s.scen[i]],sc)
  assert(!seen.has(i));seen.add(i);assert.equal(s.game[i],row.game)
  const {probs:p,margin:m}=evaluate(net,s.rows(i),s.globRow(i),s.scen[i],null,s.ctxRow(i))
  const y=s.result[i],ok=Number(p.indexOf(Math.max(...p))===y),ll=-Math.log(p[y]),sq=(m-s.margin[i])**2
  assert(Number.isFinite(ll+sq))
  for(const name of groups){const b=buckets[name];b.n++;b.correct+=ok;b.ll+=ll;b.sq+=sq}
 }
}
assert.equal(seen.size,s.n);assert.equal(buckets.all.games,19872);assert.equal(buckets.bothFamilies.games,19664)
const result={rules:meta.rules,model:'100k full pass 4',note:'Families and initiative may overlap. Positions, not battle wins.'}
for(const [k,{games,n,correct,ll,sq}] of Object.entries(buckets))result[k]={games,positions:n,correct,acc:+(correct/n).toFixed(5),logloss:+(ll/n).toFixed(4),rmse:+Math.sqrt(sq/n).toFixed(4)}
console.log(JSON.stringify(result,null,2))
