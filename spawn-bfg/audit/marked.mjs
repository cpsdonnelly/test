// Assassination, Rear Guard Action and Defensive Ring: the rules their pages print beyond an ordinary battle.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {marksFallen,markable} from '../marked.js'
import {sheetStop,sheetResult} from '../sheetGoals.js'
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit placeUnit nameTargets steadyNerves secondSalvos flightLimit vp zonesOf launch facTurn alive buildWhy defaultBuild SC'.split(' '))
const fresh=(scen,atk=1)=>{a.newGame();const g=a.G;Object.assign(g,{scen,atk,auto:true,turn:1,phase:'deploy',terrain:[],ships:[],units:[],fleets:[{list:'gothic',total294:1000},{list:'incursion',total294:1000}],cmd:[null,null]});return g}
const put=(g,team,hulls,x,z,yaw=0)=>{const u=a.musterUnit(g.fleets[team],team,{name:hulls[0]+team+x,ships:hulls.map((c,i)=>[c,c+x+i])});a.placeUnit(u,{yaw,div:0,spots:u.ships.map((s,i)=>({s,x:x+i*.6,z}))});return u}
const fixed=async(v,f)=>{const real=Math.random;Math.random=()=>v;try{return await f()}finally{Math.random=real}}
{ // targets stay within a third, a lone big fleet still names one, and the rest of the points buy platforms
 let g=fresh('fan90153');for(const [h,x] of [[['lunar'],-4],[['dauntless'],0],[['cobra','cobra'],4]])put(g,0,h,x,-5)
 g.fleets[0].total294=900;await a.nameTargets()
 const m=g.units.filter(u=>u.marked);assert.equal(m.length,1);assert(m[0].pts<=300);assert(g.ships.filter(s=>s.fixed).length>=3)
 assert.equal(markable([{pts:400},{pts:350}],750)[0].pts,350)
 const r=a.SC().fan,api={alive:s=>!s.dead&&!s.off,reserves:()=>[],crippled:s=>s.hp<=s.maxHp/2};put(g,1,['murder'],0,5)
 assert(!sheetStop(r,g,1,api));assert.equal(sheetResult(r,g,1,0,null,api),0)
 for(const s of m[0].ships)s.disengaged=true;assert(marksFallen(g.ships)&&sheetStop(r,g,1,api));assert.equal(sheetResult(r,g,1,0,null,api),1)
}
{ // a failed test opens on Reload Ordnance
 const g=fresh('fan90153'),u=put(g,1,['murder'],0,5);await fixed(.99,()=>a.steadyNerves());assert(u.ships[0].openReload)
 await a.facTurn(1);assert.equal(u.ships[0].order,'reload')
}
{ // a player whose ship passes may pick it up and place it again
 const g=fresh('fan90153',0);g.auto=false;const u=put(g,0,['lunar'],0,5);u.ships[0].ld=10;g.dep={turn:0};g.phase='deploy'
 const p=fixed(.2,()=>a.steadyNerves());let asked=0,placed=0
 for(let i=0;i<400;i++){await new Promise(r=>setImmediate(r))
  if(g.menu385){const m=g.menu385;asked++;m.res(m.items.at(-1)==='DONE'&&m.items.length>1&&!placed?0:m.items.length-1)}
  else if(g.dep?.wait){assert.equal(g.dep.pick,u);assert(!u.placed);a.placeUnit(u,{yaw:0,div:0,spots:[{s:u.ships[0],x:4,z:5}]});placed++;g.dep.wait()}}
 await p;assert.equal(placed,1);assert.equal(u.ships[0].x,4);assert.equal(g.phase,'deploy');assert(asked)
}
{ // one extra salvo in the enemy's phase, never two, and a 12 strains the ship
 const g=fresh('fan80026'),s=put(g,0,['lunar'],0,3,0).ships[0];put(g,1,['murder'],0,0)
 s.ld=8;s.torpHot=true;const w=s.weapons.find(q=>q.torp);w.loaded=false;g.actor=1;g.turn=2
 await fixed(.2,()=>a.secondSalvos());assert.equal(g.salvos.length,1);assert(!w.loaded&&s.secondTorp)
 s.torpHot=true;await fixed(.2,()=>a.secondSalvos());assert.equal(g.salvos.length,1)
 const t=put(g,0,['lunar'],3,3,0).ships[0],b=JSON.stringify([t.crit,t.hp,t.shieldsGone]);t.torpHot=true;t.weapons.find(q=>q.torp).loaded=false
 await fixed(.99,()=>a.secondSalvos());assert(t.secondTorp);assert.notEqual(JSON.stringify([t.crit,t.hp,t.shieldsGone]),b);assert.equal(g.salvos.length,1)
 // leaving sound pays in full, leaving with half the hits gone pays nothing
 const own=t.pts;for(const q of [s,t]){q.off=q.disengaged=true;q.hp=q.maxHp}const both=a.vp(1);t.hp=t.maxHp/2;assert.equal(both-a.vp(1),own)
}
{ // six craft per 750 points, any one edge, and the garrison's cruiser allowance
 const g=fresh('fan50036');for(const x of [-4,-2,0])put(g,1,['devastation'],x,5);assert.equal(a.flightLimit(1),6);put(g,0,['mars'],0,0);assert(a.flightLimit(0)>0)
 g.dep={};assert.equal(a.zonesOf(1).length,4);g.dep.edge=2;assert.equal(a.zonesOf(1)[0].x1,-7)
 const b=a.defaultBuild(0,'gothic');assert.equal(a.buildWhy(b)||'','');assert.match(a.buildWhy({...b,units:[{ships:['lunar']},{ships:['lunar']}],cmd:false,adm:null}),/Defensive Ring/)
}
console.log('marked missions pass');process.exit(0)
