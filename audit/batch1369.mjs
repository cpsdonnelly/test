import {loadGame} from './loadgame.mjs'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {fan678} from '../fan678.js'
const a=await loadGame(['newGame','G','scenarioPhase','bonus832','anomaly843','tally744','canLeave50']);
if(process.argv[2]){
let x=42;Math.random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296);let atk=+process.argv[3];const B=globalThis.bfgBench={scen:process.argv[2],left:1,lists:['gothic','incursion'],trials:[0,0],mode:0};globalThis.bfgAtk=atk;globalThis.bfgMind=['heur','heur'];globalThis.bfgLists={};a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));const g=a.G;console.log(g.scen,atk,g.turn,g.result);assert(B.done&&g.atk===atk&&g.practice385)
}else{
const run=(label,f)=>{try{f();console.log(label,'passed')}catch(e){console.error(label,e.stack.slice(0,300));process.exitCode=1}}
run('21',()=>assert(fan678.fan90141.sub.includes('fragmentation')))
for(const code of ['10021','10061','90056','10171'])for(const t of [0,1])run(code+' seat '+t,()=>{const r=spawnSync(process.execPath,[process.argv[1],'fan'+code,t],{encoding:'utf8',timeout:14000});console.log(r.stdout,r.stderr.slice(-300));assert.equal(r.status,0);const c=fan678['fan'+code];assert(c.sub.includes(c.fan.rule680)&&(c.limit===1250||c.limits?.atk===1250&&c.limits?.def===1250))})
globalThis.bfgBench={left:1};for(const t of [0,1]){
run('transports '+t,()=>{a.newGame();const g=a.G;g.scen='fan10021';g.ships=[{team:t,cargo832:true},{team:1-t,cargo832:true}];assert.equal(a.bonus832(t),3);g.ships[1].dead=true;assert.equal(a.bonus832(t),5);assert.equal(a.bonus832(1-t),1);const f={team:1-t,cls:'lunar',pts:180,flag832:true,dead:true,ups:[],weapons:[]};g.ships.push(f);assert.equal(a.tally744(t),180)})
run('wreck and moon '+t,()=>{a.newGame();const g=a.G;g.scen='fan10061';g.wreck840={claim840:t};assert.equal(a.tally744(t),450);g.wreck840.gone=true;assert.equal(a.tally744(t),0);g.scen='fan90056';g.owner845=t;assert.equal(a.tally744(t),345);assert.equal(a.tally744(1-t),0)})
run('exposure '+t,()=>{a.newGame();const g=a.G;g.scen='fan10171';g.terrain=[];const u={team:t};g.units=[u];g.ships=u.ships=[1,1.01,3,3.01].map(x=>({unit:u,x,z:0,team:t,hp:8}));a.anomaly843(t);assert.deepEqual(g.ships.map(s=>s.loss843),[3,2,2,1]);u.escort=true;a.anomaly843(t);assert(g.ships.every(s=>s.loss843===3))})}}
