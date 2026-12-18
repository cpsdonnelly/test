// Exercise the actual locked phase resolver, including re-simulation for a returning captain.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const src=fs.readFileSync('online.js','utf8').replace(/^import .*?(?:chronicle|honours).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
const dir=fs.mkdtempSync('/tmp/rejoin-');const code=src.slice(src.indexOf(' const r=logbook(),rival='),src.indexOf(' if(!selecting){selecting=true;mineTab=false;'))
assert(code.includes('otherLog'));const wait=src.slice(src.indexOf(' if(seat.online.foe){',src.indexOf('function connect(')),src.indexOf(" const active=[...having('online')"));assert(wait.includes('Restoring locked'))
fs.writeFileSync(dir+'/online.mjs',src+`\nexport function save(o,B){seat={online:o};record(B)}; export function restore(first,unpack,make,box,h){if(first){selecting=true;private1255=3;${code}}else{${wait}}} export function state(){return {seat,battle,private1255}}`)
const rows=[],online=[];Object.assign(globalThis,{having:k=>k==='online'?online:rows,spawn:t=>(online.push(t),t),me:null,canvas:{width:390,height:699}})
const mods=await Promise.all([0,1].map(i=>import(dir+'/online.mjs?'+i)))
const sizes={fit:11,orders:100,sweep208:70,air276:750,split1312:300,more1313:900,chart1253:96}
const fields=()=>Object.fromEntries(Object.entries(sizes).map(([k,n])=>[k,Array(n).fill(0)]))
for(let i=0;i<2;i++)rows.push({player:{name:String(i),party:{id:7}},signal:fields()})
const go=(i,first)=>{globalThis.me=rows[i].player;mods[i].restore(first,()=>true,(a,b)=>[a.online.salt,b.online.salt],()=>true,{clear(){}})}
let n=0
for(let mode=0;mode<5;mode++)for(let first=0;first<2;first++)for(let k=0;k<=20;k++)for(let simultaneous of [true,false]){
 const salt=100+n*2,books=rows.map((q,i)=>({online:{...fields(),salt:salt+i,foe:salt+1-i,list:1,steps391:0,rules391:mode,privateMatch:true,map109:102,vote109:1,lead1331:true,roll1330:true,flag1330:i+1,mob1331:0,variant1278:1,count:0}}))
 for(let turn=0;turn<=k;turn++)for(let side=0;side<2;side++){
  const o=books[side].online;o.count=turn;o.steps391=mode&&turn<20?2+side:0
  for(const [field,length] of Object.entries(sizes)){
   const phases=turn+Number(!!o.steps391),limit=field==='orders'?5*phases:field==='air276'?75*Math.ceil(phases/2):field==='more1313'?90*Math.floor(phases/2):field==='split1312'?30*Math.floor(phases/2):length
   for(let j=0;j<limit;j++)o[field][j]=(side+1+j+n)%201+1
  }
  globalThis.me=rows[side].player;mods[side].save(o,{books,side})
 }
 online.length=0;go(first,true);const held=simultaneous?online.pop():null;go(1-first,true);if(held){online.push(held);go(1-first,false)}go(first,false)
 for(let i=0;i<2;i++){const {battle,seat,private1255}=mods[i].state();assert.deepEqual(battle,[salt,salt+1]);assert.equal(private1255,0);for(const [field,v] of Object.entries(books[i].online))assert.deepEqual(seat.online[field],v,`${mode}/${k}/${i} ${field}`)}n++
}
console.log(n,'paired order restores, including simultaneous return');fs.rmSync(dir,{recursive:true})
