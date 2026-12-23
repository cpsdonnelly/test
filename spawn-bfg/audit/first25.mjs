import assert from 'node:assert/strict'
import fs from 'node:fs'
import {fan678} from '../fan678.js'
import {releasedSheet} from '../publicSheets.js'
import {sheetResult} from '../sheetGoals.js'
import {legalWreck,blindSpot,search921,seedRelic,pass921} from '../retrieval.js'
const out=['# First 25 · 22 December','Source-sheet check, not full facsimile review or release approval. Each entry remains held. Turn counts below are game defaults; 0 means no fixed round cap.','']
for(const [k,{fan:f}] of Object.entries(fan678)){
 const file=fs.readdirSync('scenarios/data').find(n=>n.startsWith(f.code+'-'));const d=JSON.parse(fs.readFileSync('scenarios/data/'+file));if(f.incomplete680||d.rulings?.length>2)continue
 assert.equal(f.n,d.sheet);assert(!releasedSheet(k,f));assert(!releasedSheet(k,f,true));assert(d.info.victory&&d.text)
 out.push(`### ${f.name.replace(/^[ABC]\d+ /,'')} · ${f.code}`,`[${d.info.source}](${d.text})`, `\nEnd: ${d.info.end||'not listed'} · game default ${f.turns}.`, `\nWin: ${[d.info.victory].flat().join(' ')}`,`\nReview: ${f.code==='90016'?'Possession scoring and six derelicts connected. Deployment, transfer and edge loss still need review.':f.missing||'Review remaining rulings.'}`,'')
}
assert.equal(out.filter(t=>t.startsWith('###')).length,25);fs.writeFileSync('audit/first25.md',out.join('\n'))
const f=fan678.fan90016.fan;assert.equal(f.goal.win,'artefact');assert.equal(f.turns,6)
for(let team of [0,1])for(let n=1;n<=6;n++){
 const spots=[];for(let i=0;i<6;i++){const [x,z]=blindSpot(spots,Math.random,3);assert(legalWreck(spots,x,z,3));spots.push({x,z})}
 const s={team,hp:3},t={team:1-team,hp:4},g={ships:[s,t]};let roll=n;seedRelic(g,spots.map(q=>`o ${90+10*q.x} ${60+10*q.z}`),()=>{let r=roll;roll=1;return r})
 const win=()=>sheetResult(f,g,0,999,null,{alive:q=>!q.dead});assert.equal(win(),null);const q=g.relicWrecks[n-1];s.x=q.x;s.z=q.z;assert(search921(g,s));assert.equal(win(),team);pass921(s,t);assert.equal(win(),1-team);t.off=true;assert.equal(win(),null)
}
console.log('25 sheet links and holds, 12 retrieval outcomes')
