import {loadGame} from './loadgame.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const a=await loadGame(['serviceBook1325']);assert(a.serviceBook1325({gothic:{hulls:{a:{damage:3}},own:[1]}}));for(const bad of [[],{gothic:null},{gothic:{hulls:{a:null}}}])assert(!a.serviceBook1325(bad))
const s=fs.readFileSync('online.js','utf8'),r=s.slice(s.indexOf(' if(grace){\n  if(seat.online.privateMatch)'),s.indexOf(' if(prompt208(h,B,mid,bot)||locked)return'));assert(r.includes('rescue1325'))
const run=Function('having','me','seat','box','open','const grace=1,mid="",bot=()=>"",ice="";'+r),me={party:{id:1}},seat={online:{privateMatch:true,salt:14,foe:25}}
for(const id of [0,1,2]){let uri='',btn='';run(()=>id?[{player:{party:{id}},signal:{privateMatch:true,salt:25,foe:14}}]:[],me,seat,k=>btn=k,v=>uri=v);assert.equal(btn,id===1?'resume1325':'rescue1325');assert.equal(uri,id===1?'':id?'spawn:party/add/[object Object]':'spawn:invite')}
console.log('campaign structure and all 3 private grace states passed')
