import {citations} from '../citations.js'
import {awards} from '../medallist.js'
import {step} from '../ribbons.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const keys=Object.keys(awards).filter(k=>k!=='yards'&&!k.startsWith('war_')),config=fs.readFileSync('world.config.yaml','utf8');const me={name:'offline'},q=[],r={splitWins:true,flags:new Uint8Array(256),factions:new Uint32Array(12),pending:true,elo:1000,kills:new Uint32Array(256)},t={player:me,ribbons:r};Object.assign(globalThis,{me,time:{now:0},having:k=>k==='ribbons'?[t]:[...q],spawn:o=>q.push(o),destroy:o=>q.splice(q.indexOf(o),1)})
for(const k of keys){assert.ok(config.includes('  '+k+':')&&citations.includes(k),k);JSON.parse(fs.readFileSync(config.split('  '+k+':')[1].split('\n')[0].match(/trophies\/[^" ,}]+.json/)[0]));r.flags[citations.indexOf(k)]=2}
const got=new Set();for(let i=0;i<keys.length*3;i++){step();assert.ok(q.length<=1);if(q.length){const a=q[0].honours;a.done=true;a.error=i===0;if(!a.error)got.add(a.name)}time.now+=31}
assert.deepEqual(got,new Set(keys));console.log(got.size,'configured awards; fake acknowledgement, failure and orphan retry')
