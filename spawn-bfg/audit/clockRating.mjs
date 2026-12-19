import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=p=>fs.readFileSync(p+'.js','utf8'),part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const o=read('online'),h=read('honours')
import {applyDuelRating,postDuel} from '../honours.js'
const [recover,apply,prior,accept,unread]=Function('by1399','having','me','applyDuelRating','postDuel',part(o,'function duelSheet','function make(a,b,h)')+part(o,'function priorClockResult','function clockFinish')+';return [recoverRating,applyDuelRating,priorClockResult,acceptClock,unreadClock]')(new Map([[22,{}]]),()=>signals,1,applyDuelRating,postDuel)
const ledger=()=>({elo:1000,recent1335:new Uint32Array(62),wins:0,duelWins:0,soloWins:0,flags:new Uint8Array(256),factions:new Uint32Array(12)})
let signals=[],count=0
for(const side of [0,1])for(const loss of [1,2,3])for(const why of [0,4,8])for(const variant1278 of [0,22]){
 const a={side,salt:21,foe:22,variant1278,startElo:1000},b={...a,side:1-side,salt:22,foe:0,finishedAgainst:21,verdictClock:loss+why}
 signals=[{player:2,signal:b}];assert.equal(prior(a),b);assert(!prior({...a,variant1278:42}))
 const r=ledger()
 const expected=variant1278||loss===3?1000:loss===side+1?984:1016
 recover(a,b,r);assert.equal(r.elo,expected);recover(a,b,r);assert.equal(r.elo,expected)
 if(!variant1278){assert(!apply(r,a,b,'Victory'));assert.equal(r.elo,expected);apply(r,{...a,salt:33},b,'Victory');recover(a,b,r);assert.equal(r.elo,expected+16)}
 count++
}
console.log(count,'clock receipts: opposing seats, draw, timeout, quit, disconnect, stale, unrated, repeated and intervening results')
const archive=Function(part(o,'function clockFormat','function clockOutcome')+';return archiveClock')()
for(const side of [0,1]){
 const a={side,salt:51,foe:52,variant1278:0,startElo:1000,limit1407:10,rules391:5,privateMatch:true}
 const b={...a,side:1-side,salt:52,finishedAgainst:51,foe:0,verdictClock:1};signals=[{player:2,signal:b}]
 archive(b);archive(b);assert.equal(b.timedHistory.length,6)
 for(let i=0;i<31;i++){Object.assign(b,{salt:100+i,finishedAgainst:200+i,startElo:1300,verdictClock:2});archive(b)}
 assert.equal(b.timedHistory.length,192);assert.equal(prior(a).startElo,1000);assert.equal(prior(a).verdictClock,1)
 for(const bad of [{privateMatch:false},{rules391:3},{limit1407:8},{side:1-side},{foe:81},{untimed:true}])assert(!prior({...a,...bad}))
 const record=ledger();recover(a,prior(a),record);recover(a,prior(a),record);assert.equal(record.elo,side?1016:984)
 b.salt=777;archive(b);assert(!prior(a))
}
console.log('both seats: 32-result retention, rejection, deduplication, rating, eviction passed')
// Frozen result, mirrored twice and then recovered: one receipt and one rating delta.
let mirrored=0
for(const side of [0,1])for(const loss of [1,2])for(const offset of [4,8]){
 const seat={online:{salt:101,foe:102,startElo:1000,frozen:true}},r={...seat.online,side},b={salt:102,startElo:1000,frozen:true,verdictClock:offset+loss},B={side,books:side?[{online:b},seat]:[seat,{online:b}]}
 const finish=Function('seat','logbook','snapshot',part(o,'function clockFormat','function clockUI')+';return (B,code)=>clockFinish(B,code%4,mirroredReason(code,B.side))')(seat,()=>r,()=>{})
 finish(B,b.verdictClock);finish(B,b.verdictClock)
 assert.equal(r.verdictClock,b.verdictClock);assert.equal(r.timedHistory.length,6);assert.equal(r.timedHistory[3],b.verdictClock)
 assert.equal(B.reasonClock,offset===4?(side+1===loss?'Conceded':'Rival conceded'):(side+1===loss?'Disconnected':'Rival disconnected'))
 const record={elo:1000,recent1335:new Uint32Array(62)}
 apply(record,seat.online,b,B.end);recover(seat.online,b,record);assert.equal(record.elo,loss===side+1?984:1016);mirrored++
}
console.log(mirrored,'frozen mirrored results applied once')
let deliveries=0
for(const side of [0,1])for(const loss of [1,2,3])for(const offset of [0,4,8])for(const variant1278 of [0,22]){
 const code=loss+offset,a={side,salt:301,foe:302,rules391:5,variant1278,startElo:1000,draft208:[7]},receipt={salt:302,startElo:1000,verdictClock:code},r=ledger(),fleet={fac:'tau'}
 const outcome=loss===3?'Draw':side+1===loss?'Defeat':'Victory',reason=offset===8?'Disconnect':offset===4?'Concession':'Time expired'
 const elo=variant1278||loss===3?1000:outcome==='Victory'?1016:984
 assert(!accept(a,{...receipt,salt:42},r,fleet));assert(!unread(a))
 if(!variant1278)assert(!accept(a,receipt,null,fleet))
 const old={...a};assert(accept(a,receipt,r,fleet));assert(!accept(a,receipt,r,fleet))
 assert.deepEqual(a.timedHistory,[301,302,1000,code,variant1278,5+524288*side]);assert.deepEqual(a.draft208,[])
 const copy=structuredClone(a);assert.equal(unread(copy),`${outcome} · ${reason} · ${variant1278?'Unrated':'Elo '+elo}`)
 for(const diff of [{noticeSalt:0},{noticeAgainst:55},{foe:7},{untimed:true}])assert(!unread({...copy,...diff}))
 accept(old,receipt,r,fleet);if(!variant1278)postDuel(r,old,receipt,outcome,fleet)
 const won=Number(!variant1278&&outcome==='Victory');assert.equal(r.elo,elo);assert.equal(r.wins,won);assert.equal(r.duelWins,won);assert.equal(r.factions[6],won);assert.equal(r.soloWins,0);deliveries++
}
console.log(deliveries,'full receipt payload, unread, duplicate, rating and victory cases passed')
