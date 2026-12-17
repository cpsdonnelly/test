import fs from 'node:fs';import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8');const save=Function('seat','logbook','B',src.slice(src.indexOf('function record(B)'),src.indexOf('function exit(h,lost'))+';record(B)');const make=()=>({orders:new Uint16Array(100),fit:new Uint8Array(11),air276:new Uint8Array(750),sweep208:new Uint16Array(70)})
for(const side of [0,1])for(const rules391 of [0,1,2,3]){const r=make();for(const salt of [45,47]){const o={...make(),rules391,count:salt===45?20:0,salt},books=[{online:o},{online:o}];if(o.count)for(const k of ['orders','air276','sweep208'])o[k].fill(7);save({online:o},()=>r,{books,side});for(const k of ['orders','air276','sweep208'])assert.deepEqual(r[k],o[k])}}
console.log('8 fresh duel backups')
