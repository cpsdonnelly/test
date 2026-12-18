import {loadGame} from './loadgame.mjs'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','fit1328','POINTS','CLASSES','LISTS','SIZES','fleetOf','chief80','capital461']);a.newGame();a.G.scen='fleet'
const dir=fs.mkdtempSync('/tmp/yard-'),src=fs.readFileSync('online.js','utf8').replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
fs.writeFileSync(dir+'/duel.mjs',src+`\nexport {mob1331,options,variants1292,swaps1285,unpack};export function run(books,side,h){seat=books[side];return make(...books,h)}`)
const {mob1331,options,variants1292,swaps1285,unpack,run}=await import(dir+'/duel.mjs');fs.rmSync(dir,{recursive:true})
const h={cost1331:a.capital461,fleet:a.fleetOf,fit1328:a.fit1328,chief1328:a.chief80,lists:a.LISTS,sizes:a.SIZES,classes:a.CLASSES,points:a.POINTS};let n=0
const list=options.findIndex(r=>r[1]==='greentide')+1
for(let k=0;k<80;k++){
const books=[0,1].map(t=>({player:{name:'test'+t},online:{lead1331:true,roll1330:true,mob1331:2,salt:k*789791+1+t*111,foe:k*789791+112-t*111,list:t?2:list,fit:[t?0:swaps1285.greentide.length,...Array(10).fill(0)]}}))
const b=run(books,0,h),q=b.ships.find(s=>s.boss1331),ld=q.crew1105,top=Math.max(ld,...b.ships.filter(s=>s.line1331).map(s=>s.crew1105));assert(!mob1331(b,h));assert.equal(q.crew1105,top);if(ld<top)n++;assert.equal(b.ships.find(s=>s.team&&s.admiral1330).cls,'desolator');const r=run(books,1,h);mob1331(r,h);assert.deepEqual(r.ships.map(s=>s.ld),b.ships.map(s=>s.ld))}
assert(n);console.log('swaps',n)
