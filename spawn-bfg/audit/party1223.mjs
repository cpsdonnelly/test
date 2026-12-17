import fs from 'node:fs'
import assert from 'node:assert/strict'
const src=fs.readFileSync('online.js','utf8');const filter=src.slice(src.indexOf(' const priv=logbook().route===2'),src.indexOf(' list.sort(',src.indexOf('function browse391')));assert(filter.includes('privateMatch'));const list=Function('logbook','having','me',filter+';return list');let n=0
for(const priv of [false,true])for(const party of [1,2,null])for(const other of [1,2,null])for(const role109 of [0,1,2])for(const privateMatch of [true,false])for(const state of ['free','foe','quit','peer']){
 const me={party:party?{id:party}:null}, rival={player:{party:other?{id:other}:null},online:{role109,privateMatch,[state]:1}};const found=list(()=>({route:priv?2:1}),()=>[rival],me);assert.equal(found.length,Number(!!(priv===privateMatch&&role109===1&&state==='free'&&(!priv||party&&party===other))));n++
}console.log(n,'public and private host listings')
const {settle}=await import('../honours.js');const {citations}=await import('../citations.js');for(const side of [0,1]){
 const rival={},me={friends:[rival]},ribbons={flags:new Uint8Array(256),elo:1000};Object.assign(globalThis,{me,having:k=>k==='ribbons'?[{player:me,ribbons}]:[]});for(let i=0;i<6;i++){
 const books=[0,1].map(j=>({player:j===side?me:i?rival:{},online:{startElo:1000,salt:11+2*i+j}}));const b={books,side,end:'Draw'};settle(b);settle(b);assert.equal(ribbons.friendBattles||0,i);assert.equal(ribbons.flags[citations.indexOf('friend')],Number(i===5));assert.equal(ribbons.elo,1000)}
}console.log('Both friend counters, repeated results and stranger exclusions')
