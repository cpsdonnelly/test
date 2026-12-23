import {marine127,secondment} from '../musterRules.js'
import {loadGame} from './loadgame.mjs'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','fit1328','POINTS','CLASSES','LISTS','SIZES','fleetOf','chief80']);a.newGame();a.G.scen='fleet'
const dir=fs.mkdtempSync('/tmp/yard-'),src=fs.readFileSync('online.js','utf8').replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
fs.writeFileSync(dir+'/duel.mjs',src+`\nexport {command1330,options,variants1292,swaps1285,unpack};export function run(books,side,h){seat=books[side];return make(...books,h)}`)
const {command1330,options,variants1292,swaps1285,unpack,run}=await import(dir+'/duel.mjs');fs.rmSync(dir,{recursive:true})
const h={marine127,secondment:(b,m)=>secondment(b,m,c=>!!a.CLASSES[c].escort,()=>false),fleet:a.fleetOf,fit1328:a.fit1328,chief1328:a.chief80,lists:a.LISTS,sizes:a.SIZES,classes:a.CLASSES,points:a.POINTS};let n=0
for(const list of [1,3,4])for(const side of [0,1])for(let k=0;k<8;k++){
 const books=[0,1].map(t=>({player:{name:'test'+t},online:{roll1330:true,flag1330:2,salt:11+k+t,foe:12+k-t,list,fit:Array(11).fill(0)}}))
 const B=run(books,side,h),pool=B.ships.filter(s=>s.team===side&&s.flag1330),old=pool.find(s=>s.admiral1330),q=pool[1],total=()=>B.ships.reduce((n,s)=>n+s.points,0),before=total()
 assert(old&&q,list);const pack=s=>[s.ld,s.flagRolls,s.officerCost79],expected=pack(old)
 assert.equal(command1330(B,h),false);command1330(B,h);assert.equal(total(),before);assert(q.admiral1330);assert.deepEqual(pack(q),expected);if(old!==q)assert.equal(old.ld,old.crew1105)
 const r=run(books,1-side,h);command1330(r,h);const key=B=>B.ships.map(s=>[s.name,s.crew1105,s.points,...pack(s)]);assert.deepEqual(key(B),key(r));n++
}
console.log(n,'Navy seat cases')
