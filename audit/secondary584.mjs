// Development evidence, not a rules patch. Run at game root. No training or automated battles.
import {loadGame} from './loadgame.mjs'
import {hand256,warning256} from '../eligibility249.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const a=await loadGame('newGame G defaultBuild muster fleetOf deployPhase layout zonesOf click waits allowed236 buildWhy buildPts LISTS raiders242 patrol238 contactPick242'.split(' '))
const lists=Object.keys(a.LISTS),tick=()=>new Promise(r=>setTimeout(r,0))
let seed=584;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
for(const mode of [0,1,2,3])for(const atk of [0,1]){
 a.newGame();const g=a.G;Object.assign(g,{mode,atk,auto:false,scen:'daemon131'})
 const ids=[0,1].map(team=>lists.filter(l=>a.allowed236(team,l))),bad=[]
 if(!mode)for(const team of [0,1])for(const list of ids[team]){
  const b=a.defaultBuild(team,list,false);b.list=list;b.units=b.units.filter(u=>u.ships.every(c=>a.LISTS[list].ships.includes(c)))
  const why=a.buildWhy(b);if(why)bad.push([team,list,why])
 }
 const builds=[0,1].map(i=>a.defaultBuild(i));for(const b of builds){assert.equal(a.buildWhy(b),'');assert.equal(a.buildPts(b),b.team===atk?500:900)}
 a.muster(builds.map(b=>a.fleetOf(b)))
 // Advance only setup waits; leave the first-turn prompt pending. Human side receives real table clicks.
 a.deployPhase();let clicks=0
 for(let i=0;i<100;i++){
  await tick();if(g.dep?.step==='first')break
  if(g.dep?.wait){const u=g.dep.pick,Z=a.zonesOf(0,u)[0];let placed=false
   for(let z=atk?.5:2.8;z<=3.7&&!placed;z+=.45)for(let x=Z.x0+.3;x<Z.x1&&!placed;x+=.45){if(!a.layout(u,[x,z]).ok)continue;a.click([x,z]);placed=u.placed}
   assert(placed);clicks++
  }else if(a.waits.length)a.waits.shift().res();else throw Error('unexpected setup pause '+g.prompt?.title)
 }
 assert.equal(g.dep.step,'first');assert(g.units.every(u=>u.placed));assert.equal(g.mines.length,10)
 const dist=s=>40+(atk?1:-1)*10*s.z
 const block=g.ships.filter(s=>s.team!==atk),run=g.ships.filter(s=>s.team===atk)
 assert(run.every(s=>dist(s)<=15.00001));assert(block.every(s=>Math.floor((s.x+6)/4)===g.blockCol.get(s.unit)))
 assert(g.mines.every(s=>dist(s)>60));console.log({mode,atk,clicks,lists:ids[atk].length,def:ids[1-atk],bad:mode?null:bad,within60:block.filter(s=>dist(s)<=60).length,nearest:Math.min(...block.map(dist))})
}
// Collapsing faces 1–3 preserves accounting. Count ordered outcomes with multiplicity, not Monte Carlo.
for(const n of [3,4,5,6,7]){
 const counts={harvest:0,vanguard4:0};let guard=0
 for(const atk of [0,1]){
  a.newGame();const g=a.G;Object.assign(g,{scen:'hidden',auto:false,atk,holds517:2*(n-2),rolls517:n})
  if(atk)continue;const held=lists.filter(l=>warning256(l,a.raiders242(l,atk),n));const patrols=lists.filter(l=>a.LISTS[l].fac!=='tyranids'&&a.patrol238(1-atk,l).units.length)
  guard=patrols.length
  
  const pick=a.contactPick242(0,1),blocked=[]
  for(let k=0;k<lists.length;k++){
   await tick();const q=g.prompt;assert(q);if(q.yes==='NEXT LIST')blocked.push(q.body.split('\n')[0]);q.res(q.yes==='NEXT LIST')
  }
  await tick();assert.equal(blocked.length,held.length);g.prompt.res(true);await pick
  for(const l in counts){const pools=a.raiders242(l,0)
   function visit(f,w){if(f.length===n){if(!hand256(l,pools,f))counts[l]+=w;return}for(const v of [1,4,5,6])visit([...f,v],w*(v===1?3:1))}visit([],1)
  }
  console.log({rolls:n,guard,held,counts,total:6**n})
 }
}
// Locate moving anchors for the accompanying review.
readFileSync('game.js','utf8').split('\n').forEach((s,i)=>{if(/not within 40cm|G.blockCol = new Map|G.scen==='daemon131'&&|function (contactPick242|hiddenRun|raiders242|layout|allowed236|deployPhase)|YOU DEFEND|const entry=hand|function enter372|G.scen==='hidden'.*hiddenRun|G\.atk\s*=[^=]/.test(s))console.log(i+1,s.trim().slice(0,82))})
