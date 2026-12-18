set -e
rsvg-convert -w 480 atlas/five1372.svg >/tmp/five1372.png
spawn see /tmp/five1372.png
node --input-type=module <<'JS'
import {loadGame} from './audit/loadgame.mjs'
import {fan678,cargo683} from './fan678.js'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const a=await loadGame(['newGame','G','crew1060','raids1060','vp'])
function test(k,f){try{f();console.log(k,'pass')}catch(e){console.error(k,e.stack.slice(0,240));process.exitCode=1}}
test('cards',()=>{for(const c of [60026,90169,80121])assert(fan678['fan'+c].sub.includes('Print only'))})
test('dispatch',()=>assert.deepEqual(a.raids1060,['blockade','surprise136','raid','convoy','convoy','assault']))
test('crew',()=>{let ld=[];for(let n=1;n<=6;n++){let u={ships:[{},{}]};a.crew1060(u,()=>n);ld.push(u.ships[0].ld)}console.log(ld);assert.equal(Math.min(...ld),6);assert.equal(Math.max(...ld),8)})
for(let t of [0,1]){
test('cargo '+t,()=>{a.newGame();const g=a.G;g.atk=t;g.scen='fan40007';g.ships=[{dead:true,cargo690:10},{disengaged:true,cargo690:30},{escaped:true,cargo690:60,fit691:10}].map(s=>({...s,team:1-t,freight683:true}));g.ships.push({dead:true,team:t,pts:200});assert.equal(a.vp(t),40);assert.equal(a.vp(1-t),60);let r=fan678.fan40007.fan;assert.equal(cargo683(r,g.ships,t).winner,1-t);g.ships[2].cargo690=40;assert.equal(cargo683(r,g.ships,t).winner,null)})
for(const k of ['fan50021','fan40007'])test(k+' seat '+t,()=>{let r=spawnSync(process.execPath,['audit/batch1369.mjs',k,t],{timeout:16000,encoding:'utf8'});console.log(r.stdout,r.stderr.slice(-230));assert.equal(r.status,0)})}
JS
