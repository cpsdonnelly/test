/* Games saved before 27 December lack the mission facts: progress towards the goal, who would win on objectives, what losing
   each ship would do, and how near the battle is to a draw. The positions are complete, so the game works them out again.
   A field is filled only for missions where it matched the recorder on newer games (goalFill.json, made by tools/check-goal-fill.mjs).
   Rerolls, upgrades and how many times a part was hit were never saved, so they stay unknown. */
import {existsSync,readFileSync} from 'node:fs'
import {loadGame} from '../audit/loadgame.mjs'
import {evenCount,level,watch} from '../stalemate.js'
import {charter67,score67} from '../missions.js'
import {beaconRules} from '../rules.js'
/* Kept on each ship; the rest belong to the position. */
export const ON_SHIPS=['ldn','way']
const TABLE=new URL('./goalFill.json',import.meta.url),QUIET=8
export const FIELDS=['prog','verdict','stake','draw','ldn','way']
const r3=v=>Math.round((v||0)*1e3)/1e3
let a=null,blank=null
export async function openGame(){
 if(a)return
 const before=globalThis.bfgBench;globalThis.bfgBench={}
 a=await loadGame(['G','newGame','progressValue','verdictOn93','cloneG','stakes93','STAKES93','CLASSES','ldNow','exitTravel','vipTravel'],{simulation:true})
 a.newGame();blank={...a.G};delete blank.fx;globalThis.bfgBench=before??{}
}
const shipOf=(f={},q,raw)=>({...structuredClone(a.CLASSES[f.cls]||{}),...f,faction:f.fac,escort:f.esc,...raw,
 weapons:(f.weapons||[]).map(w=>({...w,arc:w.arcs?.[0],...Object.fromEntries((w.tr||[]).map(k=>[k,true]))})),
 crit:Object.fromEntries(q.crits.map(k=>[k,1])),dead:q.dead,fixed:q.fixed,order:q.order,ups:[],upUsed:{}})
/* Put one saved position on the table. */
function restore(rec,snap){
 const g=a.G;for(const k of Object.keys(g))delete g[k]
 Object.assign(g,structuredClone(blank),snap.g,{scen:rec.scen,turn:snap.turn,terrain:structuredClone(snap.terrain||rec.terrain||[]),
  blasts:snap.blasts.map(([x,z])=>({x,z})),salvos:[],waves:[],mines:[],fleets:rec.lists.map(list=>({list,units:[]}))})
 g.ships=snap.ships.map((q,i)=>shipOf(rec.fleet[i],q,snap.raw[i]))
 const units=new Map()
 snap.ships.forEach((q,i)=>{const k=q.unit<0?'alone'+i:q.unit,u=units.get(k)||{ships:[],team:q.team,name:'',escort:q.esc,pts:0};units.set(k,u);u.ships.push(g.ships[i]);u.pts+=q.pts||0;g.ships[i].unit=u})
 g.units=[...units.values()];return g
}
/* Links between pieces that a save leaves out but its pieces show: who waits off the table, which ship is the mission's own. */
function relink(g,rec){
 for(const u of g.units)if(u.ships.every(s=>s.off&&!s.dead&&!s.disengaged&&!s.escaped))u.reserve=true
 const ship=cls=>g.ships.find(s=>s.cls===cls),world=g.terrain.find(t=>t.kind==='planet')
 if(rec.scen==='mach'){g.pk=ship('pk102');g.mach=world}
 if(rec.scen==='breaker')for(const u of g.units)if(u.ships.every(s=>s.fixed))u.barrier58=true
 if(rec.scen==='fan60501'){const hulk=ship('chulk96');if(hulk)hulk.doomHulk=true;g.lop=world}
 if(rec.scen==='fan50116')g.ringHub=g.ships.find(s=>s.fixed)
 if(rec.scen==='strike')g.strike75={}
}
/* Domination: the beacons stand in one of six printed patterns. The right one gives the final score when every turn is counted
   again from the ships' positions. A game whose score fits no pattern, or two that disagree, stays unknown. */
export function beaconsOf(rec){
 const fits=[]
 for(let n=1;n<=6;n++){const relay67=charter67(n);if(!relay67)continue
  const run=rec.snaps.map(s=>{const g={turn:s.turn,relay67,ships:s.ships.map((q,i)=>({...s.raw[i],team:q.team,dead:q.dead,x:q.x,z:q.z,low:q.low,off:s.raw[i].off}))};score67(g,s.after);return [...relay67.points]})
  /* Only the side to act next can have scored since the last save, and nobody had reached the goal before it. */
  const end=run.at(-1),next=1-rec.snaps.at(-1).after,gap=[0,1].map(t=>rec.vp[t]-end[t])
  if(gap[1-next]===0&&gap[next]>=0&&gap[next]<=relay67.spots.length&&Math.max(...end)<beaconRules.goal)fits.push({n,spots:relay67.spots,run})}
 return fits.length===1||fits.length&&fits.every(f=>String(f.run)===String(fits[0].run))?fits[0]:null
}
/* The facts of every position in one game, as the recorder writes them. */
export function factsOf(rec,want=FIELDS,only){
 const lull={},beacons=rec.scen==='domination'?beaconsOf(rec):null
 if(rec.scen==='domination'&&!beacons)return rec.snaps.map(()=>({}))
 return rec.snaps.map((snap,k)=>{
  const o={},later=want.includes('draw')&&!Number.isFinite(snap.max)
  if(only&&!only.has(k)&&!later)return o
  const g=restore(rec,snap);relink(g,rec);if(beacons)g.relay67={spots:beacons.spots,points:beacons.run[k]}
  const prog=a.progressValue(0);o.prog=r3(prog)
  if(want.includes('draw')){
   Object.assign(g,{lull:lull.at});const run=later?Math.min(1,watch(g,prog)/QUIET):0;lull.at=g.lull
   o.draw=[run,(beacons?evenCount(...beacons.run[k],10):level(...snap.vp,rec.caps))?1:0]}
  if(beacons)o.marks={spots:beacons.spots.map(p=>[p.x,p.z]),points:beacons.run[k]}
  if(only&&!only.has(k))return o
  if(want.includes('verdict')){const v=a.verdictOn93(a.cloneG(g));if(v!=null)o.verdict=v}
  if(want.includes('stake')){a.STAKES93.delete(g);const e=a.stakes93(),h=e?.half||1;if(e)o.stake=['dead','crip','esc','goal'].map(f=>g.ships.map((_,i)=>r3((e[f][i]||0)/h)))}
  /* One value a ship: the Leadership it would test on, and how far along its way out it is, with the slope across the table. */
  if(want.includes('ldn'))o.ldn=g.ships.map(s=>{try{const v=a.ldNow(s);return Number.isFinite(v)?v:null}catch{return null}})
  if(want.includes('way'))o.way=g.ships.map(s=>{if(s.dead||s.off)return null
   for(const f of [a.exitTravel,a.vipTravel])try{const t=f(s);if(Number.isFinite(t))return [r3(t),r3(f(s,s.x+.5,s.z)-t),r3(f(s,s.x,s.z+.5)-t)]}catch{}
   return null})
  return o})
}
const table=existsSync(TABLE)?JSON.parse(readFileSync(TABLE,'utf8')):{}
export const fillable=rec=>!rec.salvaged&&!!rec.snaps?.length&&!['prog','draw'].every(f=>f in rec.snaps[0])&&!!table[rec.scen]?.length
/* The same game with its missing facts at the positions asked for. Nothing already saved is replaced. */
export async function fillGoals(rec,positions){
 if(!fillable(rec))return rec
 await openGame()
 const want=table[rec.scen],only=new Set(positions),facts=factsOf(rec,want,only),plain=want.includes('prog')?[...want,'marks']:want
 return {...rec,snaps:rec.snaps.map((s,k)=>{if(!only.has(k))return s
  const f=facts[k],own=ON_SHIPS.filter(x=>f[x])
  return {...Object.fromEntries(plain.filter(x=>x in f&&!own.includes(x)).map(x=>[x,f[x]])),...s,filled:true,
   ships:s.ships.map((q,i)=>({...Object.fromEntries(own.filter(x=>f[x][i]!=null).map(x=>[x,f[x][i]])),...q}))}})}
}
