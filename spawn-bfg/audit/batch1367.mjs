import {loadGame} from './loadgame.mjs'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {fan678} from '../fan678.js'
const a=await loadGame(['newGame','G','scenarioPhase','earned776','start744','watch744','end744','first776','canLeave50','targets776']);
if(process.argv[2]){
let x=52;Math.random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296);let atk=+process.argv[3];const B=globalThis.bfgBench={scen:process.argv[2],left:1,lists:['gothic','incursion'],trials:[0,0],mode:0};globalThis.bfgAtk=atk;globalThis.bfgMind=['heur','heur'];globalThis.bfgLists={};a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));const g=a.G;console.log(g.scen,atk,g.turn,g.result);assert(B.done&&g.atk===atk&&g.practice385);if(g.scen==='fan90105')for(const t of [0,1]){const ships=g.ships.filter(s=>s.team===t&&s.bismark776);assert.equal(ships.length,1);assert.equal(ships[0].unit.ships.length,1);assert(!g.ships[g.tasks750[t].mark]?.bismark776)}
}else{
const run=async(label,f)=>{try{await f();console.log(label,'passed')}catch(e){console.error(label,e.message);process.exitCode=1}}
for(const code of ['20301','10266','90105','10025'])await run(code,()=>{const c=fan678['fan'+code];assert(c.sub.includes(c.fan.rule680)&&c.fan.rule680&&c.sub.includes('TEST'));console.log(c.sub.slice(-200))})
for(const code of ['90105','10025'])for(const t of [0,1])await run(code+' seat '+t,()=>{const r=spawnSync(process.execPath,[process.argv[1],'fan'+code,t],{encoding:'utf8',timeout:18000});console.log(r.stdout,r.stderr.slice(-360));assert.equal(r.status,0)})
globalThis.bfgBench={left:1};for(const first of [0,1]){
await run('cost '+first,async()=>{a.newGame();const g=a.G;Object.assign(g,{scen:'fan90105',auto:true,ships:[],units:[]});for(const pts of [180,225]){const s={name:'Trial',team:first,cls:'lunar',hp:8,maxHp:8,pts,ups:[],weapons:[]};s.unit={team:first,ships:[s]};g.units.push(s.unit);g.ships.push(s)}await a.targets776();const s=g.ships[1];assert(s.bismark776&&!a.first776(g.units[0])&&!a.canLeave50(s));s.dead=true;assert.equal(a.earned776(1-first),0);s.killer776=1-first;assert.equal(a.earned776(1-first),225)})
await run('well '+first,()=>{a.newGame();const g=a.G;Object.assign(g,{scen:'fan10025',auto:true,first,turn:1,terrain:[{kind:'planet',x:0,z:0,r:1,well:2}]});const s=g.ships=Array.from({length:5},()=>({team:1-first,x:2,z:0,base:.15,cls:'lunar',name:'Trial',hp:8,maxHp:8,pts:180,ups:[],weapons:[]}));s[0].order='retros';s[1].hp=4;a.start744();a.end744(first);assert(s.every(q=>!q.bonus744));s[2].x=5;s[3].order='lock';s[4].braced=true;s.forEach(a.watch744);s[2].x=2;s[3].order=null;s[4].braced=false;a.end744(1-first);assert.deepEqual(s.map(q=>q.bonus744||0),[180,0,0,0,0]);g.turn++;a.start744();a.end744(1-first);assert.equal(s[0].earned803,1)})}
}
