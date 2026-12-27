// Frozen v14 ledgers did not record actual caps. Sensitivity checks, not a reconstruction.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {verdict} from '../learned/leaf.mjs'
const base=process.argv[2]||'audit/eval26/match'
const limited=new Set(['fleet','raid','blockade','chance','docks','rear']) // positive printed turn fields in both frozen catalogs
const sets={}
for(const [name,n] of [['seen',400],['unseen',150]]){
 const [header,...rows]=fs.readFileSync(`${base}/${name}.ndjson`,'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s))
 assert.equal(header.rules,249);assert.equal(rows.length,n);assert.equal(new Set(rows.map(r=>r.key)).size,n);assert.equal(new Set(rows.map(r=>r.i)).size,n)
 sets[name]=rows
}
const report={note:'Actual turn limits were not logged. Two conservative exclusions, not exact counts of invalid evaluations. Draws worth half.'}
for(const [label,rows] of Object.entries(sets)){
 const measure=rs=>({...verdict(rs),points:rs.reduce((sum,x)=>sum+(x.runaway?0:2*x.score),0),omittedPairs:rows.length-rs.length})
 report[label]={full:measure(rows),omitAssaultAndConvoy:measure(rows.filter(x=>x.scen!=='assault'&&x.scen!=='convoy')),positiveCatalogTurnsOnly:measure(rows.filter(x=>limited.has(x.scen)))}
}
fs.writeFileSync(`${base}/limits.json`,JSON.stringify(report,null,2)+'\n');console.log(report)
