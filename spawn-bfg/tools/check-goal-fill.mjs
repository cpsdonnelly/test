/* Which missions' goal facts can be worked out from an old save? Hides what newer games recorded, works it out again and compares.
     node tools/check-goal-fill.mjs <snapsDir> <out.json> [part/parts]      then: node tools/check-goal-fill.mjs join <out.json>...
   join writes learned/goalFill.json: a field left blank does no harm, so only answers count. A field is used for a mission when at least 98% of 40 or more positions match, or all of 20 or more (ships, for Leadership and the way out). */
import fs from 'node:fs'
import {gamesIn,savedFiles} from '../learned/packing.mjs'
import {FIELDS,ON_SHIPS,factsOf,openGame} from '../learned/fillGoals.mjs'
const [src,out,part='0/1']=process.argv.slice(2),ENOUGH=40,SHARE=.98,NEAR=.03,SECONDS=+(process.env.SECONDS||50)
if(src==='join'){
 const all={};for(const f of process.argv.slice(3))for(const [scen,t] of Object.entries(JSON.parse(fs.readFileSync(f))))for(const [k,[ok,n]] of Object.entries(t)){const q=(all[scen]??={})[k]??=[0,0];q[0]+=ok;q[1]+=n}
 const table={};for(const scen of Object.keys(all).sort()){const good=FIELDS.filter(k=>{const [ok,n]=all[scen][k]||[0,0];return n>=ENOUGH&&ok>=SHARE*n||n>=20&&ok===n});if(good.length)table[scen]=good}
 fs.writeFileSync(new URL('../learned/goalFill.json',import.meta.url),'{\n'+Object.entries(table).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n}\n')
 for(const k of FIELDS)console.log(k,Object.values(table).filter(v=>v.includes(k)).length,'of',Object.values(all).filter(t=>t[k]).length,'missions')
 process.exit(0)}
const [p,parts]=part.split('/').map(Number),end=Date.now()+SECONDS*1e3,T={},say=console.error;await openGame();console.error=()=>{}
const close=(x,y)=>Array.isArray(y)?Array.isArray(x)&&y.every((v,i)=>close(x[i],v)):Math.abs((x??9)-y)<=NEAR
const files=savedFiles(src).filter((_,i)=>i%parts===p);let games=0
for(const f of files){if(Date.now()>end)break
 for await(const r of gamesIn(src+'/'+f)){if(Date.now()>end)break;if(!r.snaps?.length||!('prog' in r.snaps[0])||games++%2)continue
  const picks=new Set([1,5,9,13,17].filter(k=>k<r.snaps.length)),got=factsOf(r,FIELDS,picks),t=T[r.scen]??={}
  for(const k of picks){const live=r.snaps[k].ships.map((q,i)=>q.dead||q.out?-1:i).filter(i=>i>=0);for(const field of ON_SHIPS){const q=t[field]??=[0,0];for(const i of live){const y=r.snaps[k].ships[i][field]??null,x=got[k][field]?.[i]??null;q[1]++;q[0]+=y===null||x===null?x===y:close(x,y)}}}
  for(const k of picks)for(const field of FIELDS){if(ON_SHIPS.includes(field))continue;const truth=r.snaps[k][field];if(truth==null||got[k][field]==null)continue;const q=t[field]??=[0,0];q[1]++;if(close(got[k][field],truth))q[0]++}}}
fs.writeFileSync(out,JSON.stringify(T));console.error=say;console.log(games,'games read');process.exit(0)
