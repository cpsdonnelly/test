/* Saved games: packing keeps every value, blocks lose nothing, a cut file keeps its whole games, and the bench records actions and dice. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import {execFileSync} from 'node:child_process'
import {BLOCK,forTraining,gamesIn,packGame,readGame,recorder,savedFiles,unpackGame} from '../learned/packing.mjs'
import {ONLY,RULES_EPOCH,currentRules} from '../learned/rules-epoch.mjs'
assert(currentRules({rules:222,scen:'raid'},230));assert(!currentRules({rules:221,scen:'raid'},230),'222 changed the rules for everyone');assert(!currentRules({rules:228,scen:'fan80101'},230));assert(currentRules({rules:229,scen:'fan80101'},230));assert(!currentRules({rules:231,scen:'raid'},230));assert(!currentRules({rules:RULES_EPOCH-1,scen:'raid'},RULES_EPOCH+1),'an unlisted version refuses everything')
assert(Object.keys(ONLY).every(n=>+n<=RULES_EPOCH))
{ const game=(low,worlds,scen='raid')=>({rules:244,scen,snaps:[{ships:[{low}]}],terrain:Array(worlds).fill({kind:'planet'})}),ok=(...a)=>currentRules(game(...a),245)
assert(ok(false,1)&&ok(false,2,'fan70106'));assert(!ok(true,1)&&!ok(false,2),'245 spoiled only low orbit and second-planet games') }
const dir=fs.mkdtempSync(os.tmpdir()+'/packing-')
const all=async(d,cut)=>{const out=[];for(const f of savedFiles(d))for await(const r of gamesIn(d+'/'+f,cut))out.push(r);return out}
try{
 const ship=(id,x,more={})=>({id,x,hp:8,name:'~odd',none:null,...more}),snap=(turn,ships,more={})=>({turn,g:{turn},raw:ships.map(s=>({...s,extra:1})),ships,blasts:[[1,turn]],...more})
 const rec={key:'k',v:2,fleet:{0:{cls:'lunar'}},snaps:[snap(1,[ship(0,1),ship(1,2)]),snap(1,[ship(0,1,{hit:true}),ship(1,2)],{odd:'='}),snap(2,[ship(0,3),ship(1,2),ship(2,5)]),snap(3,[ship(0,3)])]}
 assert.deepEqual(readGame(JSON.stringify(packGame(rec))),rec,'fields that come and go, odd strings, nulls, ships joining and leaving')
 assert.deepEqual(unpackGame(rec),rec,'older recordings pass through');assert.throws(()=>unpackGame({packed:9}))
 const save=recorder(dir+'/a');for(let i=0;i<BLOCK+3;i++)save({...rec,key:'k'+i})
 assert.deepEqual(savedFiles(dir),['a-0.ndjson.br','a.ndjson.gz']);const games=await all(dir);assert.equal(new Set(games.map(r=>r.key)).size,BLOCK+3);assert.deepEqual(games[7],{...rec,key:games[7].key})
 const out=execFileSync(process.execPath,['tools/pack-saves.mjs',dir+'/joined',dir,dir],{encoding:'utf8'});assert.deepEqual([JSON.parse(out).games,JSON.parse(out).repeats],[BLOCK+3,BLOCK+3])
 const gz=fs.readFileSync(dir+'/a.ndjson.gz');fs.writeFileSync(dir+'/a.ndjson.gz',gz.subarray(0,gz.length-20));let cut=0;assert.equal((await all(dir,()=>cut++)).length,BLOCK+2);assert.equal(cut,1)
 const env={PATH:process.env.PATH,NO_CHECKS:'1',WORKERS:'2',SCENS:'raid fan90129',MATCHES:'gothic,incursion',WINW:'3',VARIED:'1'},play=(d,more)=>execFileSync(process.execPath,['sharpbench.mjs','compare','sharp','heur','2','packing'],{env:{...env,...more},encoding:'utf8',stdio:['ignore','pipe','ignore']})
 const plain=play(),saved=play(0,{SNAP:dir+'/b'});assert.equal(saved,plain,'saving does not change play')
 const real=await all(dir+'/b');assert.equal(real.length,4,'every game, both seats')
 for(const r of real){const tape=r.snaps.map(s=>s.tape).join(' ')+r.lastTape;assert.match(tape,/\bM\d+ /);assert.match(tape,/\bF\d+ [\d.,]+:[1-6]/);assert(r.terrain&&Object.keys(r.fleet).length>=r.snaps[0].ships.length)}
 assert(real.every(forTraining));assert(forTraining({purpose:'independent',key:'stage-base-ab-3/0'}));assert(!forTraining({purpose:'independent',key:'golden/1'}))
 console.log('saved games keep every value;',real.length,'recorded with actions and dice')
}finally{fs.rmSync(dir,{recursive:true})}
/* A side whose cap is 0 has no fleet to buy (Hold the Line's attacker); an unpaid fleet anywhere else is still refused. */
{const {withinLimits}=await import('../learned/pairedBudget.mjs'),r=(muster,caps,scen='fan80101')=>withinLimits({rules:230,scen,muster,caps})
assert(r([0,1500],[0,1500])&&!r([0,1500],[1500,1500])&&!r([10,1500],[0,1500]));console.log('a side without a fleet to buy is accepted')}
