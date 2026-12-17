// Streaming check on recorded positions. No network fitting or change to any battle.
import {encode,openingPoints,VERSION,MINDS} from '../learned/features.mjs'
import {createReadStream,readdirSync} from 'node:fs'
import {createGunzip} from 'node:zlib'
import {createInterface} from 'node:readline'
import assert from 'node:assert/strict'
assert.equal(VERSION,11)
let games=0,rows=0,changed=0,affected=0,mixed=0
const byScenario={}
for(const name of readdirSync(process.argv[2]).filter(n=>n.endsWith('.ndjson.gz')).sort()){
 const records=createInterface({input:createReadStream(process.argv[2]+'/'+name).pipe(createGunzip()),crlfDelay:Infinity})
 for await(const line of records){
  if(!line.trim())continue
  const r=JSON.parse(line);assert.equal(r.rules,Number(process.env.CAUSAL_EPOCH||28));assert.equal(r.bench,575)
  if(!r.snaps.length)continue
  const first=r.snaps[0],pts=openingPoints(r),dyn=['pelu','hidden'].includes(r.scen)
  assert(pts[0]+pts[1]>0);if(dyn)assert.equal(pts[first.g.atk],0)
  if(r.pts.some((v,i)=>v!==pts[i])){changed++;byScenario[r.scen]=(byScenario[r.scen]||0)+1}
  let leaked=false
  for(let j=0;j<r.snaps.length;j++){
   const snap=r.snaps[j],p=1-snap.after;assert([0,1].includes(p));assert.equal(snap.g.atk,0)
   const now=[0,0];for(const q of snap.ships){if(!q.fixed)now[q.team]+=q.pts||0;assert.equal(r.fleet[q.id]?.cls,q.cls)}
   if(now.some((x,i)=>x!==r.pts[i]))leaked=true
   const a=encode(r,j),h=MINDS.length+1
   assert(a.glob.every(Number.isFinite));assert.equal(a.glob[4],pts[p]/(pts[0]+pts[1]));assert.equal(a.glob[5],pts[1-p]/(pts[0]+pts[1]))
   assert.equal(a.ents.filter(t=>t[0]===0).length,snap.ships.filter(q=>!q.dead&&!q.out).length)
   for(const seat of [0,1]){const pilot=MINDS.indexOf(r.minds[p^seat]);assert(pilot>=0);assert.equal(a.glob[7+h*seat+pilot],1)}
   if(j===0||dyn&&j===r.snaps.length-1){
    const noFuture={...r,snaps:r.snaps.slice(0,j+1),pts:[98765,43210],vp:[0,0],result:'STALEMATE'}
    const b=encode(noFuture,j);assert.deepEqual(a.glob,b.glob);assert.deepEqual(a.ents,b.ents)
   }
   if(r.minds[0]!==r.minds[1])mixed++;rows++
  }
  if(leaked)affected++;games++
 }
}
assert(games&&rows);console.log({games,rows,mixed,affected,changed,byScenario})
