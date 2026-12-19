import {loadGame} from './loadgame.mjs'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {fan678} from '../fan678.js'
const a=await loadGame(['newGame','G','scenarioPhase','bonus778','bounty779','tally744','collect780','outcome780']);
if(process.argv[2]){
let x=73;Math.random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296);let atk=+process.argv[3];const B=globalThis.bfgBench={scen:process.argv[2],left:1,lists:['gothic','incursion'],trials:[0,0],mode:0};globalThis.bfgAtk=atk;globalThis.bfgMind=['heur','heur'];globalThis.bfgLists={};a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));const g=a.G;console.log(g.scen,atk,g.turn,g.result,g.haul780);assert(B.done&&g.atk===atk&&g.practice385);if(g.scen==='fan50051')assert.equal(g.ships.filter(q=>q.sat778).length,2);if(g.scen==='fan70016')assert.equal(g.ships.filter(q=>q.pirate779).length,12);if(g.scen==='fan90046')assert.equal(g.field780.length,10)
}else{
const run=(label,f)=>{try{f();console.log(label,'passed')}catch(e){console.error(label,e.stack.slice(0,330));process.exitCode=1}}
for(const code of ['50051','70016','90046'])for(const t of [0,1])run(code+' seat '+t,()=>{const r=spawnSync(process.execPath,[process.argv[1],'fan'+code,t],{encoding:'utf8',timeout:15000});console.log(r.stdout,r.stderr.slice(-320));assert.equal(r.status,0);const c=fan678['fan'+code];assert(c.sub.includes(c.fan.rule680)&&c.limit===1250)})
globalThis.bfgBench={left:1};for(const t of [0,1]){
run('satellites '+t,()=>{a.newGame();const g=a.G;g.scen='fan50051';g.ships=[{sat778:1,dead:true,by778:t},{sat778:2,dead:false,by778:t}];assert.equal(a.bonus778(t),200);g.ships[1].dead=true;assert.equal(a.bonus778(t),400);assert.equal(a.bonus778(1-t),0)})
run('platform '+t,()=>{a.newGame();const g=a.G;g.scen='fan70016';g.ships=[];g.claim779=t;assert.equal(a.bounty779(t),3);g.ships.push({pirate779:true,dead:true,by779:t});assert.equal(a.bounty779(t),5);assert.equal(a.bounty779(1-t),1);assert.equal(a.tally744(t),400);assert.equal(a.tally744(1-t),0)})
run('salvage '+t,()=>{a.newGame();const g=a.G;g.scen='fan90046';g.haul780=[0,0];for(const m of [3,2,1]){g.field780=[{x:0,z:0,value:2,taken:false,tag:{}}];const s={name:'Trial',team:t,x:0,z:0,base:.15,hp:4,transport:m===3,escort:m===1};const old=g.haul780[t];a.collect780(s);a.collect780(s);assert.equal(g.haul780[t],old+m*2)}for(const [d,x] of [[149,4],[150,7],[-150,1]]){const r=a.outcome780(500+d,500);assert.equal(r.x,x);assert.equal(r.win,t)}})} }
