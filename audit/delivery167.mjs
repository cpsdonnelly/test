import {citations} from '../citations.js'
import {awards} from '../medallist.js'
import {step} from '../ribbons.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const config=fs.readFileSync('world.config.yaml','utf8').split('achievements:\n')[1].split('\ncover:')[0],keys=[...config.matchAll(/^  (\w+):/gm)].map(m=>m[1]);const me={name:'offline'},q=[],r={splitWins:true,hardWins269:new Uint8Array(64),buildWins:[0,0,0],wins:0,soloWins:0,duelWins:0,flags:new Uint8Array(256),factions:new Uint32Array(12),pending:true,elo:1000,kills:new Uint32Array(256)},t={player:me,ribbons:r};Object.assign(globalThis,{me,time:{now:0},having:k=>k==='ribbons'?[t]:[...q],spawn:o=>q.push(o),destroy:o=>q.splice(q.indexOf(o),1)})
assert.equal(keys.length,46);for(const k of citations.filter(k=>k.startsWith("ai_")))r.flags[citations.indexOf(k)]=2
for(const k of keys){assert(awards[k]&&!k.startsWith("ai_"));assert.ok(config.includes('  '+k+':')&&citations.includes(k),k);JSON.parse(fs.readFileSync(config.split('  '+k+':')[1].split('\n')[0].match(/trophies\/[^" ,}]+.json/)[0]));r.flags[citations.indexOf(k)]=2}
const got=new Set();for(let i=0;i<keys.length*3;i++){step();assert.ok(q.length<=1);if(q.length){const a=q[0].honours;a.done=true;a.error=i===0;if(!a.error)got.add(a.name)}time.now+=31}
assert.deepEqual(got,new Set(keys));console.log(got.size,'configured awards; fake acknowledgement, failure and orphan retry')
