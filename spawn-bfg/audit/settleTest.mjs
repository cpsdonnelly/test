// Settle analysis for a Sharp tune ledger (owner rule, 19 Dec; see SAVI-TASKS.md task 7).
// Reads the ledger rows (one JSON row per step, `weights` = name -> value, `gamesTotal`), plain or .gz.
// For each weight, over the last window (default the last 100,000 games, or the later half of the run if shorter):
//   noise  = std of step-to-step change
//   trend  = mean change / its standard error (|t| >= 2: still drifting)
//   VR     = variance ratio, var(change over q steps) / (q * var(one-step change)), q = window/10.
//            About 1 = random walk (wandering). Well below 1 = bouncing inside a fixed band (settled).
// Each weight is DRIFTING (|t|>=2), SETTLED (|t|<2 and VR<0.4) or WANDERING (|t|<2, VR>=0.4: no signal
// or not yet confined). Seats (scenario:role:faction) use the effective value base + scenario-role offset
// + family offsets + own-faction offset, the same parts W0 adds in game.js.
// Tested on synthetic ledgers (200 steps, 100-step window, 30 runs): the confined weight was SETTLED and the trending
// weight DRIFTING every time; the pure random walk was WANDERING 26 of 30, DRIFTING 3, SETTLED 1. Expect about 5%
// of weights per seat to show DRIFTING by chance alone, so judge a seat by its share, not by any single weight.
// node audit/settleTest.mjs <ledger[.gz]> [--window 100000] [--csv]
import fs from 'node:fs'
import zlib from 'node:zlib'
const args=process.argv.slice(2),file=args.find(a=>!a.startsWith('--')&&!/^\d+$/.test(a))
if(!file)throw Error('Pass a tune ledger')
const wi=args.indexOf('--window'),WINDOW=wi>=0?+args[wi+1]:100000,csv=args.includes('--csv')
let text=fs.readFileSync(file);if(file.endsWith('.gz'))text=zlib.gunzipSync(text)
const rows=text.toString('utf8').trim().split('\n').filter(Boolean).map(JSON.parse).filter(r=>r.weights&&r.gamesTotal!=null)
if(rows.length<12)throw Error('Need at least 12 tune steps, got '+rows.length)
const last=rows.at(-1).gamesTotal,from=Math.max(rows[0].gamesTotal,Math.min(last-WINDOW,(rows[0].gamesTotal+last)/2))
const win=rows.filter(r=>r.gamesTotal>=from)
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
const vari=a=>{const m=mean(a);return a.reduce((s,x)=>s+(x-m)**2,0)/Math.max(1,a.length-1)}
function judge(series){
 const d=series.slice(1).map((x,i)=>x-series[i]),n=d.length,v=vari(d),sd=Math.sqrt(v)
 if(!(sd>0))return {cls:'SETTLED',noise:0,t:0,vr:0,net:0}
 const t=mean(d)/(sd/Math.sqrt(n)),q=Math.max(2,Math.floor(n/10)),agg=[]
 for(let i=0;i+q<=n;i++)agg.push(series[i+q]-series[i])
 const ms=a=>a.reduce((s,x)=>s+x*x,0)/a.length,vr=ms(agg)/(q*ms(d))
 return {cls:Math.abs(t)>=2?'DRIFTING':vr<.4?'SETTLED':'WANDERING',noise:sd,t,vr,net:series.at(-1)-series[0]}
}
const names=Object.keys(win.at(-1).weights)
const per=new Map(names.map(k=>[k,judge(win.map(r=>r.weights[k]??0))]))
const count=m=>{const c={SETTLED:0,WANDERING:0,DRIFTING:0};for(const j of m)c[j.cls]++;return c}
// seats from scenario-role offset names: base#scen:a / base#scen:d
const seatKeys=new Set(),facs=new Set()
for(const k of names){const m=k.match(/^[^#@!%]+#([^:#]+):([ad])$/);if(m&&!m[1].startsWith('F')&&!m[1].startsWith('S'))seatKeys.add(m[1]+':'+m[2]);const f=k.match(/^[^@]+@([a-z][a-zA-Z0-9]*)$/);if(f&&!f[1].startsWith('L'))facs.add(f[1])}
const bases=names.filter(k=>!/[#@!%_]/.test(k))
const seats=[]
for(const sk of seatKeys)for(const fac of facs){
 const [scen,role]=sk.split(':'),out=[]
 for(const b of bases){const parts=[b,`${b}#${scen}:${role}`,`${b}@${fac}`].filter(k=>k in win.at(-1).weights)
  if(parts.length<2)continue
  out.push(judge(win.map(r=>parts.reduce((s,k)=>s+(r.weights[k]??0),0))))}
 if(out.length)seats.push({seat:`${scen}:${role}:${fac}`,...count(out),n:out.length})
}
if(csv){console.log('seat,weights,settled,wandering,drifting');for(const s of seats)console.log([s.seat,s.n,s.SETTLED,s.WANDERING,s.DRIFTING].join(','));process.exit(0)}
console.log(`ledger ${file}: ${rows.length} steps, ${last} games; window from ${Math.round(from)} games (${win.length} steps)`)
const c=count(per.values());console.log(`raw weights ${names.length}: settled ${c.SETTLED}, wandering ${c.WANDERING}, drifting ${c.DRIFTING}`)
const top=[...per].filter(([,j])=>j.cls==='DRIFTING').sort((a,b)=>Math.abs(b[1].t)-Math.abs(a[1].t)).slice(0,15)
if(top.length){console.log('most clearly drifting:');for(const [k,j] of top)console.log(`  ${k}  t=${j.t.toFixed(1)} vr=${j.vr.toFixed(2)} net=${j.net.toFixed(3)} noise=${j.noise.toFixed(3)}`)}
const full=seats.filter(s=>!s.DRIFTING&&!s.WANDERING).length,noDrift=seats.filter(s=>!s.DRIFTING).length
console.log(`seats ${seats.length}: every weight settled ${full}; no drifting weight ${noDrift}; some drifting ${seats.length-noDrift}`)
