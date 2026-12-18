import {SCENARIOS,ENT_N,GLOB_N} from '../learned/features.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const list=fs.readFileSync('sharpbench.mjs','utf8').match(/const ALL_SCENS='([^']+)'/)[1].split(' ');assert.deepEqual(SCENARIOS,list);console.log('bench identifiers',list.length)
// Synthetic shapes, never training material.
const dir=fs.mkdtempSync('/tmp/fixture545-');fs.mkdirSync(dir+'/val');fs.writeFileSync(dir+'/meta.json',JSON.stringify({ENT_N,GLOB_N}));let off=[0];for(let i=0;i<24;i++)off.push(off.at(-1)+1+i%6)
for(let [k,v] of Object.entries({'off.u32':new Uint32Array(off),'glob.f32':new Float32Array(24*GLOB_N).fill(.2),'ents.f16':new Uint16Array(ENT_N*off.at(-1)).fill(0x3400),'result.u8':new Uint8Array(24),'game.u32':new Uint32Array(24),'margin.f32':new Float32Array(24),'scen.u8':new Uint8Array(24).fill(list.length-1)}))fs.writeFileSync(dir+'/val/'+k,v);console.log(dir)
