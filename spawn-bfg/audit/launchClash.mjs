/* Which older games lost a salvo to the carrier's own fighters (rules version 260)? These were played under the old rule by a copy
   of the game that marked each real clash. Every marked game must be refused, and games with launches but no clash kept. */
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {brotliDecompressSync} from 'node:zlib'
import {readGame} from '../learned/packing.mjs'
import {currentRules} from '../learned/rules-epoch.mjs'
const games=brotliDecompressSync(Buffer.from(readFileSync('audit/launchClash.ndjson.br.b64','utf8'),'base64')).toString().trim().split('\n').map(readGame)
let lost=0,kept=0
for(const r of games){const old={...r,rules:259}
 assert.equal(currentRules(old,260),!r.clash,r.key+' '+r.scen);r.clash?lost++:kept++
 assert(!currentRules({...old,fleet:null},260),'a game without its fleets is refused')}
/* Ships that arrive during the battle are missing from the earlier positions. */
const late=(n,tape,lastTape)=>{const ship=x=>({team:0,x,z:0,unit:-1,hp:1}),at=k=>({tape:k===1?tape:'M0 5@0:',ships:[ship(9),ship(0),ship(.1)].slice(0,k?3:n),salvos:[],waves:[],turn:k+1,max:10})
 return currentRules({rules:259,scen:'fleet',vp:[0,0],lastTape,snaps:[at(0),at(1)],fleet:{0:{base:.1,team:0,weapons:[]},1:{base:.1,team:0,weapons:[]},2:{base:.1,team:0,weapons:[]}}},260)}
assert(!late(1,'W1 F: T1 plain,2@0:'),'an arriving carrier can still clash');assert(late(1,'T1 plain,2@0:'),'torpedoes alone cannot')
assert(lost>9&&kept>9)
/* 250: no turn limit, and more than 8 turns without a hit: called today, so an older game that played on is refused. */
const quiet=(n,max,rules=249)=>currentRules({rules,scen:'bait',vp:[0,0],snaps:Array.from({length:n},(_,i)=>({turn:i+1,max,ships:[{hp:5,team:0},{hp:5,team:1}]}))},250)
assert(quiet(8,null)&&!quiet(9,null)&&quiet(12,10)&&quiet(12,null,250))
console.log('Old launches:',lost,'games with a clash refused,',kept,'without one kept')
