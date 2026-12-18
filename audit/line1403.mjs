import {loadGame} from "./loadgame.mjs"
// Exercise the actual locked phase resolver, including re-simulation for a returning captain.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const src=fs.readFileSync('online.js','utf8').replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
const dir=fs.mkdtempSync('/tmp/rejoin-');const code=src.slice(src.indexOf(' const r=logbook(),rival='),src.indexOf(' if(!selecting){selecting=true;mineTab=false;'))
assert(code.includes('otherLog'));const wait=src.slice(src.indexOf(' if(seat.online.foe){',src.indexOf('function connect(')),src.indexOf(" const active=[...having('online')"));assert(wait.includes('Restoring locked'))
fs.writeFileSync(dir+'/online.mjs',src+`\nexport function cargo(books,h){seat=books[1];turn=0;localThings=[];sync1399(h,true);const B=make(...books,h);const g=B.units[1].at(-1);assert.equal(g.length,5);assert(B.units[1].length<=5);assert(g.every(t=>t.line1403));const r=B.units[0].flat().find(t=>!t.escort);for(const q of B.ships)q.speed=0;r.z=-3.7;r.speed=20;resolve(h,B);assert(r.escaped);assert(!B.end);for(const t of g)t.hp=0;turn=4;resolve(h,B);assert.equal(B.end,'Defeat');B.side=0;verdict1003(B);assert.equal(B.end,'Victory');r.escaped=false;verdict1003(B);assert.equal(B.end,'Defeat');return result1403(B).line}
export function simulate(books,side,h){seat=books[side];turn=0;localThings=[];const B=make(...books,h);B.waves??=[];B.mines??=[];B.sparks??=[];B.mineId??=0;B.manual208=true;mob1331(B,h);command1330(B,h);const result=[];while(turn<40&&!B.end){settle208(B);const waiting=B.ships.filter(s=>s.hp&&!acts1397(B,s.team)),coords=waiting.map(s=>[s.x,s.z]);assert(schedule391(B,turn).seq.every(a=>acts1397(B,a.team)));resolve(h,B);assert.deepEqual(coords,waiting.map(s=>[s.x,s.z]));turn++;result.push(JSON.stringify([B.score,B.log,B.end,B.ships.map(s=>[s.x,s.z,s.yaw,s.ld,s.hp,s.guard,s.pending,s.cap]),(B.blasts||[]).map(s=>[s.x,s.z]),B.waves.length]))}return result} export function save(o,B){seat={online:o};record(B)}; export function restore(first,unpack,make,box,h){if(first){selecting=true;private1255=3;${code}}else{${wait}}} export function state(){return {seat,battle,private1255}}`)
const rows=[],online=[];Object.assign(globalThis,{having:k=>k==='online'?online:rows,spawn:t=>(online.push(t),t),me:null,canvas:{width:390,height:699}})
const mods=await Promise.all([0,1].map(i=>import(dir+'/online.mjs?'+i)))
const sizes={fit:11,orders:100,sweep208:70,air276:750,split1312:300,more1313:900,chart1253:96}
const fields=()=>Object.fromEntries(Object.entries(sizes).map(([k,n])=>[k,Array(n).fill(0)]))
for(let i=0;i<2;i++)rows.push({player:{name:String(i),party:{id:7}},signal:fields()})
const go=(i,first)=>{globalThis.me=rows[i].player;mods[i].restore(first,()=>true,(a,b)=>[a.online.salt,b.online.salt],id=>id!=="back",{clear(){}})}
globalThis.destroy=()=>{};globalThis.assert=assert;globalThis.bfgBench={};const originalHaving=globalThis.having;const a=await loadGame(['newGame','G','sheets1399','NAMES','fit1328','POINTS','CLASSES','LISTS','SIZES','fleetOf','chief80','capital461','arcOf','arcsOf','bearing','gunDice']);a.newGame();a.G.scen='fleet'
const h={cost1331:a.capital461,fleet:a.fleetOf,fit1328:a.fit1328,chief1328:a.chief80,lists:a.LISTS,sizes:a.SIZES,classes:a.CLASSES,points:a.POINTS};let n=0
Object.assign(h,{arc:a.arcOf,arcs:a.arcsOf,bearing:a.bearing,dice:a.gunDice,play(){}})
globalThis.having=originalHaving;globalThis.spawn=t=>{if(t.online)online.push(t);return t};globalThis.time={now:0}

h.sheets1399=a.sheets1399;h.freight1400=a.NAMES.transport;const id=a.sheets1399(false).find(x=>x.k==='breaker').id
for(const m of mods)console.log(m.cargo(rows.map((q,i)=>({player:q.player,online:{...fields(),salt:100+i,foe:101-i,list:i+1,rules391:5,variant1278:id,count:40}})),h));fs.rmSync(dir,{recursive:true})
