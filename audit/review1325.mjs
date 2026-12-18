import fs from 'node:fs'
import {fan678} from '../fan678.js'
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read('audit/'+f+'.json')),maps=json('blueprintMaps991').sheets,Q=json('missionQueue984'),d=process.argv[2]
const rows=read(d+'/games').split('\n').filter(x=>x.startsWith('GAME ')).map(x=>JSON.parse(x.slice(5))), pairs=read(d+'/pairs').split('\n').filter(x=>x.startsWith('{')).map(x=>JSON.parse(x)), issues=[]
const report=Object.entries(fan678).map(([key,{fan:r}])=>{
 const source=Q.find(x=>maps[x.id]?.sheet===r.n),m=maps[source?.id],runs=rows.filter(x=>x.scen===key),p=pairs.filter(x=>x.only===key)
 const flags=[]
 if(!source?.url||!m||m.approved||source.approved)flags.push('crosswalk')
 if(runs.length!==4||runs.some((x,i)=>x.side!==i%2||!x.result||!x.vp.every(Number.isFinite))||p.length!==2||p[0].mind!=='heur'||p[1].mind!=='sharp')flags.push('seat evidence')
 if(p[0]?.score!==.5||p[0]?.margin!==0||['turns','vp','result','dead'].some(k=>JSON.stringify(runs[0]?.[k])!==JSON.stringify(runs[1]?.[k])))flags.push('normal mismatch')
 if(flags.length)issues.push([key,flags]);return {key,n:r.n,name:r.name,title:source?.title,url:source?.url,map:m?.kind,review:source?.review,unresolved:r.missing,flags,runs}
}).sort((a,b)=>a.n-b.n)
fs.writeFileSync(d+'/register.json',JSON.stringify(report));console.log(report.length,'sheets',rows.length,'games',issues.length,'flags',issues.slice(0,8));if(issues.length||new Set(report.map(x=>x.n)).size!==211)process.exitCode=1
