// Offline proposal. Mission-level weights, not a change to the live pilot or the current uniform run.
import assert from 'node:assert/strict'
import fs from 'node:fs'
// My trial ratio: major non-sinking tasks 3; mixed goals 2; mostly battle points 1.
// Paired seats stay together (e.g. protecting the planet vs assaulting it).
const pools=['clash fleet engage raid bait storm clashline ambush rear surprise136 alien135 escalation','daemon131 blockade chance parol132 convoy spaceport rescue pelu','iyanden assault navigate domination purge strike docks breaker mach hidden'].map(s=>s.split(' '))
const tickets=pools.flatMap((p,i)=>p.flatMap(s=>Array(i+1).fill(s)))
const source=fs.readFileSync('/workspace/release218/trainerRandom.mjs','utf8')
const active=source.match(/const ALL_SCENS='([^']+)'/)[1].split(' ').filter(x=>!['conquest','snake'].includes(x))
assert.deepEqual(pools.flat().sort(),active.sort())
const patched=source.replace("const fx=fixtures('tuneRelease218-'+kk,+pairs)",`const tickets=${JSON.stringify(tickets)},fx=fixtures('tuneObjective220-'+kk,+pairs).map(f=>({...f,only:tickets[Math.floor(seed('scen/'+f.key)()*tickets.length)]}))`).replace("counts[SCEN_LIST[Math.floor(seed('scen/'+f.key)()*SCEN_LIST.length)]]+=4",'counts[f.only]+=4')
assert(patched.includes('tuneObjective220-')&&patched.includes('counts[f.only]'))
assert.equal(patched.slice(patched.indexOf("if(mode==='holdout')")),source.slice(source.indexOf("if(mode==='holdout')")))
console.log('proposed relative draw per mission',pools.map((p,i)=>[p.length,(100*(i+1)/tickets.length).toFixed(2)+'%']))
if(process.argv[2])fs.writeFileSync(process.argv[2],patched,{flag:'wx'})
