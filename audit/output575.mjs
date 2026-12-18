import fs from 'node:fs';import assert from 'node:assert/strict';import {gunzipSync} from 'node:zlib'
const [src]=process.argv.slice(2);let n=0;const scenarios=new Map;const policies=new Map
for(const fn of fs.readdirSync(src).filter(f=>f.endsWith('.gz')))for(const ln of gunzipSync(fs.readFileSync(src+'/'+fn)).toString().trim().split('\n').filter(Boolean)){
 const q=JSON.parse(ln);n++;assert.equal(q.bench,575);assert(q.muster.every((p,i)=>Number.isFinite(p)&&p<=q.caps[i]&&(p>0||q.scen==='pelu'&&i===0)));assert(q.lists.every(Boolean));if(q.scen==='daemon131')assert(['incursion','crusade13'].includes(q.lists[1]));if(q.scen==='iyanden')assert(q.lists[1]==='craftworld'&&q.pts[1]>0)
 scenarios.set(q.scen,(scenarios.get(q.scen)||0)+1);if(!policies.has(q.key))policies.set(q.key,new Set);policies.get(q.key).add(q.side)
}assert(n);console.log({n,scenarios:scenarios.size,fixtures:policies.size,both:[...policies.values()].filter(s=>s.size===2).length})
