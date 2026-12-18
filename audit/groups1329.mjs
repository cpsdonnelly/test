import {loadGame} from './loadgame.mjs'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['newGame','G','fit1328','POINTS','CLASSES','LISTS','SIZES','fleetOf','chief80']);a.newGame();a.G.scen='fleet'
const dir=fs.mkdtempSync('/tmp/yard-'),src=fs.readFileSync('online.js','utf8').replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
fs.writeFileSync(dir+'/duel.mjs',src+`\nexport {options,variants1292,swaps1285,unpack};export function run(books,side,h){seat=books[side];return make(...books,h)}`)
const {options,variants1292,swaps1285,unpack,run}=await import(dir+'/duel.mjs');fs.rmSync(dir,{recursive:true})
const h={fleet:a.fleetOf,fit1328:a.fit1328,chief1328:a.chief80,lists:a.LISTS,sizes:a.SIZES,classes:a.CLASSES,points:a.POINTS};let n=0,m=0,f=0
for(let list=13;list<=options.length;list++)for(let j=0;j<=(list>=30?variants1292[list-30]:swaps1285[options[list-1][1]]).length;j++){
const books=[0,1].map(t=>({player:{name:'test'+t},online:{salt:t+1,foe:2-t,list,fit:[j,...Array(10).fill(0)]}}))
for(const side of [0,1]){
const b=unpack(h,books[side].online,side,true),fleet=a.fleetOf(b),battle=run(books,side,h),ships=battle.ships.filter(s=>s.team===side);assert.equal(battle.side,side);assert.equal(ships.length,fleet.units.flatMap(u=>u.ships).length);assert(battle.units[side].length<=5);n++
for(const [k,u] of fleet.units.entries())for(const [i,[cls,name]] of u.ships.entries()){
const q=ships.find(s=>s.name===name);assert.equal(q.cls,cls);assert.equal(q.officerCost79,fleet.cmd?.aboard===name?fleet.cmd.pts||0:0);if(k>=5)m++
if(u.up?.length){const p=a.fit1328(b,b.units[k],i);assert.deepEqual(q.weapons,p.weapons);assert.equal(q.shields,p.shields);if(p.skin79)assert.equal(q.skin79,p.skin79);f++}
}}
}console.log({seatCases:n,mergedShips:m,fitted:f})
