// A selected seed may be recorded with both seat assignments if SNAPRATE changes.
// Exercise this directly rather than relying on which seeds happened to be kept.
import {readGame} from '../learned/packing.mjs'
import fs from 'node:fs';import zlib from 'node:zlib';import {execFileSync} from 'node:child_process';import assert from 'node:assert/strict'
const dir=fs.mkdtempSync('/tmp/pair574-')
try{
 const src=process.argv[2],pick=fs.readdirSync(src).flatMap(f=>zlib.gunzipSync(fs.readFileSync(src+'/'+f)).toString().split('\n').filter(Boolean).slice(0,8).map(readGame)).find(r=>r.snaps.length)
 pick.snaps=pick.snaps.slice(0,1);const rows=[];for(let i=0;i<200;i++)for(const side of [0,1])for(const weights of ['plus','minus'])rows.push(JSON.stringify({...pick,rules:27,bench:575,muster:[1000,1000],caps:[1000,1000],key:'split-probe-'+i,side,weights}))
 fs.writeFileSync(dir+'/sample.ndjson.gz',zlib.gzipSync(rows.join('\n')+'\n'));execFileSync(process.execPath,['learned/export.mjs',dir,dir+'/arrays'])
 const files=['train','val','test'],owner=new Map
 for(const k of files){const bytes=fs.readFileSync(dir+'/arrays/'+k+'/game.u32');assert(bytes.length>0);for(let off=0;off<bytes.length;off+=4){let id=bytes.readUInt32LE(off)>>2;assert(!owner.has(id)||owner.get(id)===k);owner.set(id,k)}}assert.equal(owner.size,200);console.log('200 synthetic fixtures, seat and perturbation isolation passed')
}finally{fs.rmSync(dir,{recursive:true})}
