/* The pool of saved games: every file is read once, every game kept once, old games filled in, and the exporter reads the result. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import {execFileSync} from 'node:child_process'
import {brotliDecompressSync,gzipSync} from 'node:zlib'
import {gamesIn,packGame,readGame,savedFiles} from '../learned/packing.mjs'
import {refusal} from '../learned/refusal.mjs'
const lines=brotliDecompressSync(Buffer.from(fs.readFileSync('audit/launchClash.ndjson.br.b64','utf8'),'base64')).toString().trim().split('\n'),games=lines.map(readGame)
const good=games.filter(r=>refusal({...r,purpose:undefined,key:'stage-base-0a1b2c3d-1/'+r.key})===''),dir=fs.mkdtempSync(os.tmpdir()+'/pool-')
assert(good.length>=3&&refusal({...good[0],key:'goalcheck/1'})==='test game'&&refusal({...good[0],snaps:[]})==='empty')
try{
 const as=(r,n,more={})=>({...r,purpose:undefined,key:'stage-base-0a1b2c3d-1/'+n,...more}),a=as(good[0],1),b=as(good[1],2),bare=r=>({...r,snaps:r.snaps.map(({rr,prog,stake,draw,verdict,marks,...s})=>({...s,ships:s.ships.map(({ldn,way,...q})=>q)}))})
 const put=(d,f,rs,cut=0)=>{fs.mkdirSync(dir+'/'+d,{recursive:true});const z=gzipSync(rs.map(r=>JSON.stringify(packGame(r))+'\n').join(''));fs.writeFileSync(dir+'/'+d+'/'+f+'.ndjson.gz',z.subarray(0,z.length-cut))}
 put('one','x',[bare(a),b,as(good[2],3)]);put('two','y',[a,as(good[2],4,{key:'goalcheck/4'})]);fs.copyFileSync(dir+'/one/x.ndjson.gz',dir+'/two/same.ndjson.gz')
 const run=(...d)=>execFileSync(process.execPath,['tools/pool-saves.mjs',dir+'/pool',...d.map(x=>x+'='+dir+'/'+x)],{encoding:'utf8',env:{...process.env,WORKERS:'2'}}),sum=()=>JSON.parse(fs.readFileSync(dir+'/pool/summary.json','utf8'))
 const pool=async()=>{const out=[];for(const f of savedFiles(dir+'/pool/ready'))for await(const r of gamesIn(dir+'/pool/ready/'+f))out.push(r);return out.sort((x,y)=>x.key<y.key?-1:1)}
 assert.match(run('one','two'),/^2 new files/);let got=await pool()
 assert.deepEqual(got.map(r=>r.key.at(-1)),['1','2','3']);assert.deepEqual(got[0],JSON.parse(JSON.stringify(a)),'the copy with more recorded is kept, unchanged')
 assert.deepEqual([sum().gamesRead,sum().different,sum().ready,sum().notUsed['test game']],[5,4,3,1])
 assert.match(run('one','two'),/^0 new files/,'nothing is read twice')
 put('three','z',[bare(as(good[2],5)),b,as(good[1],6)],30);run('one','two','three');got=await pool()
 const old=got.find(r=>r.key.endsWith('5'));assert(old.salvaged.includes('prog')&&old.snaps.every(s=>s.filled));assert.equal(new Set(got.map(r=>r.key)).size,got.length)
 assert.equal(sum().unreadableLines,1,'a cut file is counted and its whole games kept')
 fs.mkdirSync(dir+'/data');assert.equal(JSON.parse(execFileSync(process.execPath,['learned/export.mjs',dir+'/pool/ready',dir+'/data'],{encoding:'utf8'}).trim().split('\n').at(-1)).games,got.length)
 console.log('pool of saved games: read once, kept once, filled in, exported')
}finally{fs.rmSync(dir,{recursive:true})}
