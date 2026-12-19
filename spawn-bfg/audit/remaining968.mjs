import {fan678} from '../fan678.js'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const src=readFileSync('game.js','utf8'),rows=[],keys=new Set
for(const f of readdirSync('scenarios/data').filter(n=>n.endsWith('.json'))){const r=JSON.parse(readFileSync('scenarios/data/'+f)),k='fan'+r.code,d=fan678[k]?.fan;assert(d,k);assert(!keys.has(k));keys.add(k);assert.equal(d.n,r.sheet);const [w,h]=d.table,bad=d.map.filter(z=>{if(!/^[ab] /.test(z))return false;const [,x,y,a,b]=z.split(' ').map(Number);return !(x>=0&&y>=0&&a>0&&b>0&&x+a<=w&&y+b<=h)});const dep=bad.length?'outside':r.map.length?'source sketch':'reference';const hooks=!!d.goal||!!d.tactics||src.includes(`'${k}'`)||src.includes(`test680===${d.n})`)||src.includes(`n680===${d.n})`);rows.push({key:k,name:d.name,dep,bad,explicit:hooks,objective:!!d.tactics,note:d.missing?.split('\n')[0]?.slice(0,160)})}
assert.equal(keys.size,211);writeFileSync('audit/coverage968.json',JSON.stringify(rows,null,1));console.log('records',keys.size,'references',rows.filter(x=>x.dep==='reference').map(x=>x.key),'out of bounds',rows.filter(x=>x.bad.length).map(x=>[x.key,x.bad]))
