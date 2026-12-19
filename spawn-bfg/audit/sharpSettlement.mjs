// Historical only: 19 Dec noise-relative tests replace this old 2% verdict.
// Read-only report for the fresh Sharp run. Use the trainer's exact combined
// maxima, not a win-rate proxy. Filter each new row against all past retirements.
// node audit/sharpSettlement.mjs ../sharp2m4545/ledger.settle [--csv]
import fs from 'node:fs'
import assert from 'node:assert/strict'
const file=process.argv[2],csv=process.argv.includes('--csv')
if(!file)throw Error('Pass a single run’s ledger.settle')
const retired=new Set(),rows=fs.readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
let catalogue,prior=0
if(csv)console.log('games,faction,role,active_before,newly_retired,retired_total,remaining,minimum,median,maximum,nearest_seats')
for(const {games,max,retired:count} of rows){
 assert.equal(games,prior+100000);prior=games
 const ids=Object.keys(max).sort();catalogue??=ids;assert.deepEqual(ids,catalogue)
 const groups=new Map(),scenarios=new Set(),factions=new Set(),start=new Set(retired)
 for(const id of ids){
  const [s,role,f,...extra]=id.split(':');assert(s&&f&&!extra.length&&['a','d'].includes(role));assert(Number.isFinite(max[id])&&max[id]>=0)
  scenarios.add(s);factions.add(f)
  for(const key of ['all:both',f+':both',f+':'+role]){if(!groups.has(key))groups.set(key,[]);groups.get(key).push(id)}
  if(max[id]<.02)retired.add(id)
 }
 assert.equal(ids.length,scenarios.size*2*factions.size);assert.equal(retired.size,count)
 for(const [key,members] of groups){
  const active=members.filter(id=>!start.has(id)).sort((a,b)=>max[a]-max[b]),n=active.length
  const done=members.filter(id=>retired.has(id)).length,left=members.length-done
  const lo=n?max[active[0]]:null,hi=n?max[active.at(-1)]:null,median=n?(max[active[Math.floor(n/2)]]+max[active[Math.floor((n-1)/2)]])/2:null
  const nearest=active.filter(id=>max[id]===lo)
  if(csv)console.log([games,...key.split(':'),n,n-left,done,left,lo,median,hi,nearest.join('|')].join(','))
  else if(key.endsWith(':both'))console.log(games,key,n+' active before;',n-left+' newly settled;',left+' remain;',n?`min/median/max ${[lo,median,hi].map(x=>(100*x).toFixed(3)+'%').join(' ')}; ${nearest.length} tied: ${nearest[0]}`:'all retired')
 }
}
