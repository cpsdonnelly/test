import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
if(!process.argv[2]){
let failed=0
for(let seed=1;seed<=4;seed++)for(const seat of [0,1]){const r=spawnSync(process.execPath,[process.argv[1],seed,seat],{timeout:16000,encoding:'utf8'});if(r.status!==0){failed++;console.error(seed,seat,r.error?.code||r.stderr.slice(-620))}else console.log(r.stdout.trim())}process.exitCode=failed?1:0
}else{
let x=Number(process.argv[2]);Math.random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296)
const atk=+process.argv[3],lists=atk?['gothic','kabal5']:['kabal5','gothic'];const B=globalThis.bfgBench={scen:'fan50202',left:1,lists,trials:[0,0],mode:0};globalThis.bfgAtk=atk;globalThis.bfgMind=['heur','heur'];globalThis.bfgLists={};const a=await loadGame(['G','newGame','scenarioPhase','ended1351','winName']);a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));const g=a.G;assert(B.done&&g.practice385&&g.atk===atk&&a.ended1351());const v=[B.games[0].vpImp,B.games[0].vpChaos];assert(v.every(Number.isFinite));assert.equal(g.result,v[0]===v[1]?'STALEMATE':a.winName(Number(v[1]>v[0]))+' WINS');assert(g.resultSub.includes('Raiders '+v[atk]+' · defenders '+v[1-atk]+' VP')&&g.resultSub.includes('+ '+50*(g.raids1349||0)+' from'));assert.equal(g.fleets[atk].list,'kabal5');console.log(process.argv[2],atk,g.turn,g.apZone,g.result,g.resultSub.replace('\n',' | '))
}
