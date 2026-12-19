import {loadGame} from "./loadgame.mjs"
// Exercise the actual locked phase resolver, including re-simulation for a returning captain.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const src=fs.readFileSync('online.js','utf8').replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
const dir=fs.mkdtempSync('/tmp/rejoin-');const code=src.slice(src.indexOf(' const r=logbook(),rival='),src.indexOf(' if(!selecting){selecting=true;mineTab=false;'))
assert(code.includes('otherLog'));const wait=src.slice(src.indexOf(' if(seat.online.foe){',src.indexOf('function connect(')),src.indexOf(" const active=[...having('online')"));assert(wait.includes('Restoring locked'))
fs.writeFileSync(dir+'/online.mjs',src+`\nexport function simulate(books,side,h){seat=books[side];turn=0;localThings=[];const B=make(...books,h);B.waves??=[];B.mines??=[];B.sparks??=[];B.mineId??=0;B.manual208=true;mob1331(B,h);command1330(B,h);const result=[];while(turn<40&&!B.end){settle208(B);const waiting=B.ships.filter(s=>s.hp&&!acts1397(B,s.team)),coords=waiting.map(s=>[s.x,s.z]);assert(schedule391(B,turn).seq.every(a=>acts1397(B,a.team)));resolve(h,B);assert.deepEqual(coords,waiting.map(s=>[s.x,s.z]));turn++;result.push(JSON.stringify([B.score,B.log,B.end,B.ships.map(s=>[s.x,s.z,s.yaw,s.ld,s.hp,s.guard,s.pending,s.cap]),(B.blasts||[]).map(s=>[s.x,s.z]),B.waves.length]))}return result} export function save(o,B){seat={online:o};record(B)}; export function restore(first,unpack,make,box,h){if(first){selecting=true;private1255=3;${code}}else{${wait}}} export function state(){return {seat,battle,private1255}}`)
const rows=[],online=[];Object.assign(globalThis,{having:k=>k==='online'?online:rows,spawn:t=>(online.push(t),t),me:null,canvas:{width:390,height:699}})
const mods=await Promise.all([0,1].map(i=>import(dir+'/online.mjs?'+i)))
const sizes={fit:11,orders:100,sweep208:70,air276:750,split1312:300,more1313:900,chart1253:96}
const fields=()=>Object.fromEntries(Object.entries(sizes).map(([k,n])=>[k,Array(n).fill(0)]))
for(let i=0;i<2;i++)rows.push({player:{name:String(i),party:{id:7}},signal:fields()})
const go=(i,first)=>{globalThis.me=rows[i].player;mods[i].restore(first,()=>true,(a,b)=>[a.online.salt,b.online.salt],id=>id!=="back",{clear(){}})}
globalThis.assert=assert;globalThis.bfgBench={};const originalHaving=globalThis.having;const a=await loadGame(['newGame','G','fit1328','POINTS','CLASSES','LISTS','SIZES','fleetOf','chief80','capital461','arcOf','arcsOf','bearing','gunDice']);a.newGame();a.G.scen='fleet'
const h={cost1331:a.capital461,fleet:a.fleetOf,fit1328:a.fit1328,chief1328:a.chief80,lists:a.LISTS,sizes:a.SIZES,classes:a.CLASSES,points:a.POINTS};let n=0
Object.assign(h,{arc:a.arcOf,arcs:a.arcsOf,bearing:a.bearing,dice:a.gunDice,play(){}})
globalThis.having=originalHaving;globalThis.spawn=t=>{if(t.online)online.push(t);return t};globalThis.time={now:0}
let phases=0,hurt=0,points=0
for(let j=0;j<12;j++){
 const salt=2009+j*7151,books=rows.map((q,i)=>({player:q.player,online:{...fields(),salt:salt+73*i,foe:salt+73*(1-i),list:i+1,steps391:0,rules391:5,privateMatch:true,map109:0,vote109:0,lead1331:true,roll1330:true,flag1330:i?0:2,mob1331:0,variant1278:j%3===1?5:j%3===0?6:0,short1270:j%3===2,count:0}}))
 const k=1+j*3
 for(let t=0;t<k;t++)for(let i=0;i<2;i++){
  const o=books[i].online;o.count=t+1;for(let u=0;u<5;u++)o.orders[Math.floor(t/4)*10+(t%2)*5+u]=t%2?1+(u+i)%5:0
  globalThis.me=rows[i].player;mods[i].save(o,{books,side:i})
 }
 online.length=0;go(j%2,true);go(1-j%2,true);go(j%2,false)
 const recovered=mods.map(m=>m.state().seat)
 for(const pair of [books,recovered])for(const {online:o} of pair){o.count=40;for(let t=Math.floor(k/4)*2;t<20;t++)for(let u=0;u<5;u++)o.orders[t*5+u]=t%2?1+u:0}
 for(const side of [0,1]){globalThis.me=rows[side].player;const x=mods[side].simulate(books,side,h),y=mods[side].simulate(recovered,side,h);assert.deepEqual(x,y);phases+=x.length;const last=JSON.parse(x.at(-1));assert(last[2]);if(last[0].some(Boolean))points++;if(JSON.parse(x[0])[3].some((s,i)=>s[4]>last[3][i][4]))hurt++;n++}
}
assert(hurt&&points);console.log({n,phases,hurt,points});fs.rmSync(dir,{recursive:true})
