// Exercise the actual locked phase resolver, including re-simulation for a returning captain.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const src=fs.readFileSync('online.js','utf8').replace(/^import .*?(?:chronicle|honours).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
const dir=fs.mkdtempSync('/tmp/rejoin-');const code=src.slice(src.indexOf(' const r=logbook(),rival='),src.indexOf(' if(!selecting){selecting=true;mineTab=false;'))
assert(code.includes('otherLog'));const wait=src.slice(src.indexOf(' if(seat.online.foe){',src.indexOf('function connect(')),src.indexOf(" const active=[...having('online')"));assert(wait.includes('Restoring locked'))
fs.writeFileSync(dir+'/online.mjs',src+`\nexport function save(o,B){seat={online:o};record(B)}; export function restore(first,unpack,make,box,h){if(first){${code}}else{${wait}}} export function state(){return {seat,battle}}`)
const rows=[],online=[];Object.assign(globalThis,{having:k=>k==='online'?online:rows,spawn:t=>(online.push(t),t),me:null,canvas:{width:390,height:699}})
for(let i=0;i<2;i++){const player={name:String(i),party:{id:1}},signal={orders:new Uint16Array(100),fit:new Uint8Array(11)};rows.push({player,signal})}
const mods=await Promise.all([0,1].map(i=>import(dir+'/online.mjs?'+i)));const books=rows.map((q,i)=>({online:{salt:30+i,foe:31-i,list:1,fit:Array(11).fill(i),orders:Array.from({length:100},(_,j)=>500+i*100+j),count:19,steps391:2,rules391:2,privateMatch:true,map109:102,vote109:1}}));const go=(i,first)=>{globalThis.me=rows[i].player;mods[i].restore(first,()=>true,(a,b)=>[a.online.salt,b.online.salt],()=>true,{clear(){}})};for(const i of [0,1]){globalThis.me=rows[i].player;mods[i].save(books[i].online,{books,side:i})}go(0,true);go(1,true);go(0,false);for(const i of [0,1]){const {battle,seat}=mods[i].state();assert.deepEqual(battle,[30,31]);for(const k of ['orders','count','steps391','rules391','privateMatch','map109','vote109','fit'])assert.deepEqual(seat.online[k],books[i].online[k])}console.log('both logs restored');fs.rmSync(dir,{recursive:true})
