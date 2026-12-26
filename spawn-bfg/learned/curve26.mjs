// Checkpoint reports stay offline. No game weights are changed or endorsed.
import fs from 'node:fs'
const [root]=process.argv.slice(2)
const read=k=>JSON.parse(fs.readFileSync(root+'/'+k,'utf8'))
const audit=read('arrays/verified.json'),base=read('baseline.json')
for(const [k,v] of Object.entries(audit.splits))if(v.positions!==base.positions[k])throw Error('baseline split mismatch')
const rows=audit.parts.map(p=>{
 const r=read(`net-${p.part}/report.json`),test=read(`net-${p.part}/parity.json`)
 if(r.part!==p.part||r.positions!==p.positions||!test.ok||r.epochs.length!==10)throw Error('training or parity failed '+p.part)
 const best=r.epochs.filter(x=>x.saved).at(-1),lowest=Math.min(...r.epochs.map(x=>x.val.logloss))
 if(!Number.isFinite(lowest)||!Number.isFinite(best?.test?.logloss))throw Error('no score')
 return {...p,lowest,epoch:best.epoch+1,val:best.val,test:best.test,parity:test.worstDifference}
})
const refs=['const','scen','vp','linear'].map(name=>({name,...base[name].test}))
const full=rows.at(-1).test
const clears=refs.every(b=>full.logloss<b.logloss&&full.rmse<b.rmse)
const report={audit,rows,refs,clears}
fs.writeFileSync(root+'/comparison.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report))
const losses=rows.map(r=>r.lowest),lo=Math.min(...losses)-.005,hi=Math.max(...losses)+.005
const x=i=>48+104*i,y=l=>36+102*(hi-l)/(hi-lo)
const series=losses.map((l,i)=>`${x(i)},${y(l)}`).join(' ')
const labels=rows.map((r,i)=>`<circle cx="${x(i)}" cy="${y(r.lowest)}" r="4" fill="#4ade80"/><text x="${x(i)}" y="${y(r.lowest)-10}">${r.lowest.toFixed(4)}</text><text x="${x(i)}" y="162">${r.part*100}%</text>`).join('')
fs.writeFileSync(root+'/validation.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="180"><rect width="300" height="180" fill="#092e34"/><g fill="#e6eeee" font-family="sans-serif" font-size="12" text-anchor="middle"><text x="150" y="15">validation log loss · lower is better</text><polyline points="${series}" fill="none" stroke="#4ade80" stroke-width="2"/>${labels}</g></svg>`)
