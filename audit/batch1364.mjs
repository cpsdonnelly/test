import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const atk=+process.argv[2],a=await loadGame(['G','newGame','scenarioPhase','grade750','short749','clear751','points751','maxTurns','SC']);
if(Number.isNaN(atk)){
let failures=0
if(!process.env.FIXTURE_ONLY)for(const i of [0,1]){const r=spawnSync(process.execPath,[process.argv[1],i],{encoding:'utf8',timeout:20000});if(r.status!==0)failures++;console.log(r.stdout,r.stderr.slice(-820),r.error||'')}
for(const team of [0,1]){
a.newGame();const g=a.G;Object.assign(g,{scen:'fan10029',tasks750:[{k:0},{k:0}],auto:true,turn:3,elapsed749:5400,seconds753:7200});g.limit112=a.SC().turns;assert.equal(a.maxTurns(),8);assert(!a.short749());g.elapsed749++;assert(a.short749());g.seconds753=9000;assert(!a.short749());g.elapsed749=9000;assert(a.short749());g.turn=8;assert(!a.short749());
const f=(cls,faction)=>({cls,faction,team:1-team,hp:8,maxHp:8,crit:{}});const n=f('cairn','necrons'),z=f('scythe','necrons');g.ships=[n,z];const grade=v=>assert.equal(a.grade750(team),v);n.crit.ldLoss=1;grade('Failed');z.crit.ldLoss=1;grade('Partial');n.crit.ldLoss=3;grade('Full');n.cmd={title:'Sepulchre'};grade('Failed');n.disengaged=true;grade('Partial');n.dead=true;grade('Full');const h=f('charybdis','tyranids');g.ships=[f('proteus506','tyranids'),h];h.disengaged=true;grade('Partial');h.dead=true;grade('Full');g.ships=[{team,jump751:true},{team,jump751:true}];assert.equal([a.points751(0,0).x,a.points751(0,0).y][team],10);for(const [i,score] of [0,1000,750,500,250,0].entries()){g.turn=i+1;assert.equal(a.clear751(team),score);assert.equal(a.clear751(1-team),0)}console.log(team,'clock, flagships, jump, withdrawal tiers passed')}
process.exitCode=failures?1:0
}else{
let x=35;Math.random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296);const B=globalThis.bfgBench={scen:'fan10029',left:1,lists:['gothic','incursion'],trials:[0,0],mode:0};globalThis.bfgAtk=atk;globalThis.bfgMind=['heur','heur'];globalThis.bfgLists={};const log=[];globalThis.bfgSnap=t=>log.push([a.G.turn,t]);a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));console.log(atk,JSON.stringify(log),'terminal',a.G.turn);assert(B.done&&a.G.atk===atk);assert.deepEqual(log,Array.from({length:16},(_,i)=>[1+(i>>1),a.G.first^(i%2)]))}
