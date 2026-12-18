import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {capture,project} from '../chronicle.js'
import {solo} from '../honours.js'
import fs from 'node:fs'
import crypto from 'node:crypto'
const snap=(x,turn)=>({turn,who:'captain',log:[],ships:new Float32Array([x,0,0,8,1]),blasts:[]}),rec={meta:[{name:'Ark',cls:'lunar',size:[1,1,1],team:0,maxHp:8}],snaps:[snap(1,1),snap(2,2)]}
capture(rec,{terrain:[],result:'VICTORY'},'Test','Trial');const f=JSON.parse(JSON.stringify(rec.film));assert.equal(project(f,{}).snaps[1].ships[0],2);f.frames[1].diff[1]=4;assert.throws(()=>project(f,{}),/checksum/)
for(const flag of ['practice385','edit385','custom823'])solo({[flag]:true,result:'VICTORY'})
let disk='[]',writes=[];globalThis.storage={read:async k=>k==='positions385'?new TextEncoder().encode(disk):undefined,write:async(k,v)=>{if(k==='positions385'){await new Promise(r=>setTimeout(r,writes.length?1:15));writes.push(v);disk=v}}}
const api=['ready1324','POS385','persist1324'];const a=await loadGame(api);await a.ready1324;a.POS385.push({name:'A',data:'A'});const first=a.persist1324();a.POS385.unshift({name:'B',data:'B'});await Promise.all([first,a.persist1324()]);assert.equal(JSON.parse(disk)[0].name,'B');disk='bad slot';const b=await loadGame(api);await b.ready1324;await assert.rejects(b.persist1324());assert.equal(disk,'bad slot');console.log('Replay change detected, practice excluded, delayed writes and damaged slots guarded')
const dir='/tmp/sweep815.1fKPAu/snaps/',expected=fs.readFileSync('audit/retention1179.md','utf8').match(/[0-9a-f]{64}/g);assert.deepEqual(fs.readdirSync(dir).filter(x=>x.endsWith('.gz')).sort().map(x=>crypto.createHash('sha256').update(fs.readFileSync(dir+x)).digest('hex')),expected);console.log('Frozen pilot inputs unchanged')
