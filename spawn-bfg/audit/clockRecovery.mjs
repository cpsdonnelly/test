import fs from 'node:fs'
import assert from 'node:assert/strict'
import {tickClock} from '../duelClock.js'
const s=fs.readFileSync('online.js','utf8'),part=s.slice(s.indexOf('function restoreCaptain'),s.indexOf('function clockFinish'))
const list=[],{restoreCaptain,priorClockResult}=Function('readFit','having','me',part+';return {restoreCaptain,priorClockResult}')(r=>r.fit,()=>list,1)
for(const side of [0,1])for(const rules391 of [1,5])for(const frozen of [true,false]){
 const r={side,rules391,foe:162,salt:161,dial:19,ticked:100,revision:3,running:2,steps391:2,count:1,frozen,pauseAt:frozen?100:0,goldTime:120,violetTime:91,orders:[7],decisions:[2],fit:[]}
 const b={...r,side:1-side,salt:r.foe,foe:r.salt};list.splice(0,list.length,{player:2,signal:b});assert(!priorClockResult(r))
 for(const peer of [null,list[0]]){const o=restoreCaptain(r,peer);assert.equal(o.peer,peer);assert.equal(o.orders[0],7);assert.equal(o.decisions[0],2);assert.equal(o.steps391,2);assert.equal(tickClock(o,b,19,2,145).remain[1],frozen?91:46)}
 b.foe=0;b.verdictClock=2;b.finishedAgainst=161;assert.equal(priorClockResult(r),b);b.finishedAgainst=164;assert(!priorClockResult(r))
}
console.log('16 restored books; matched and stale result receipts passed')
// Write through the production order path; reconstruct fresh local books from
// the backup, including the transition to extended orders after round ten.
{
 const piece=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
 const make=Function('seat','logbook',piece('const stride1407=','let format1270=')+piece('function record(B)','function exit(h,')+';return {put1407,get1407,record}')
 let cases=0
 for(const side of [0,1])for(const rules391 of [1,2,3,4,5]){
  const fresh=salt=>({salt,fit:Array(11).fill(0),rules391,orders:Array(100).fill(0),sweep208:Array(70).fill(0),extra1407:[],count:0})
  const backup=fresh(0),seat={online:fresh(100+side)},books=[{online:fresh(100)},{online:fresh(101)}];books[side]=seat
  const {put1407,get1407,record}=make(seat,()=>backup),B={side,books}
  for(const round of [1,10,11,12,20,30]){
   const base=(round-1)*7,o=seat.online
   Object.assign(o,{count:round*(rules391===5?4:2),dial:1+16*round*(rules391===5?4:2),running:1<<side,ticked:100,revision:1,goldTime:199,violetTime:188})
   put1407(o,'sweep208',base+1,round+side);put1407(o,'sweep208',base+2,2);put1407(o,'sweep208',base,1);record(B)
   const restored=restoreCaptain(structuredClone(backup));assert.equal(restored.foe,101-side);assert.equal(restored.count,o.count)
   for(const prior of [1,10,11,12,20,30].filter(n=>n<=round)){
    const at=7*(prior-1);assert.deepEqual([0,1,2].map(j=>get1407(restored,'sweep208',at+j)),[1,prior+side,2])
   }
   assert.equal(tickClock(restored,{rules391},o.dial,o.running,120).remain[side],side?168:179)
   seat.online=restored;cases++
  }
  seat.online=fresh(200+side);record(B);assert(!backup.sweep208.some(Boolean));assert.equal(backup.extra1407.length,0)
 }
 console.log(cases,'committed clearance restores and 10 fresh duel resets passed')
}
// First frame of an outage, stable grace, replacement seat and rejoin.
{
 const start=s.indexOf(' const missing=!other.online'),end=s.indexOf(' const now=B.roomSecond,o=seat.online',start)
 assert(start>=0&&end>start)
 const run=Function('other','grace','replacement',`let confirm=true;const seat={player:1,online:{salt:11,foe:12,rules391:5}},B={},side=0,books=[seat,other],same1407=()=>true,having=()=>replacement?[replacement]:[];function step(){${s.slice(start,end)}}}step();return [confirm,seat.online.peer===replacement&&!!replacement]`)
 const rival={player:2,online:{salt:12,foe:11,rules391:5}}
 for(const gone of [{},{online:rival.online},{player:2}]){
  assert.deepEqual(run(gone,0),[false,false]);assert.deepEqual(run(gone,.001),[true,false]);assert.deepEqual(run(gone,2,rival),[false,true]);assert.deepEqual(run(gone,0,rival),[false,true])
 }
 assert.deepEqual(run(rival,1),[false,false]);assert.deepEqual(run(rival,0),[true,false])
 console.log('14 confirmation transition cases passed')
}
// Simulate a skipped frame across a return boundary, both original and replacement seats.
import {lostSignal} from '../duelClock.js'
{
 const start=s.indexOf(' if(!B.end&&B.signalLostAt!=null'),end=s.indexOf(' if(!grace&&!B.end&&seat.online.roll1330',start)
 assert(start>0&&end>start)
 const run=Function('B','seat','rival','nowSec','replacement','lostSignal',`let grace=1,confirm=false;const turn=null,mapBearings=()=>false,h={},side=B.side,other=replacement?{}:rival,books=[],having=()=>[rival],same1407=()=>true,Date={now:()=>{throw Error('device time used')}},clockFinish=(b,n,why)=>{b.end=n;b.why=why};${s.slice(start,end)}`)
 let cases=0
 for(const side of [0,1])for(const replacement of [true,false])for(const frozen of [true,false])for(const seconds of [15,60,80])for(const offset of [-.25,0,5]){
  const B={side,signalLostAt:100,roomSecond:100+Math.min(60,seconds)+offset},seat={player:1,online:{salt:11,foe:12,rules391:5,dial:5,ticked:100,goldTime:seconds,violetTime:seconds,running:1<<side,frozen}},rival={player:2,online:{salt:12,foe:11,rules391:5}}
  run(B,seat,rival,100+Math.min(60,seconds)+offset,replacement,lostSignal)
  if(frozen||offset<0){assert(!B.end);if(replacement)assert.equal(seat.online.peer,rival)}else{assert.equal(B.end,seconds<=60?side+1:2-side);assert.equal(B.why,seconds<=60?'Time expired':'Rival disconnected');assert(!seat.online.peer)}cases++
 }
 console.log(cases,'rejoin deadline cases passed')
}
import {restoreDisplay} from '../duelClock.js'
for(const side of [0,1])for(const rules391 of [1,2,3,4,5]){
 const a={side,rules391,salt:2,foe:3,dial:7,revision:1,running:1,ticked:100,goldTime:95,violetTime:60},b={...a,side:1-side,salt:3,foe:2,revision:2,running:2}
 const before=JSON.stringify([a,b]);assert.equal(restoreDisplay(a,b,side,115),side?'You 0:45':'Rival 0:45');assert.equal(restoreDisplay(a,b,side,160),'Clock at zero · awaiting result');assert.equal(restoreDisplay({...a,pauseAt:110},{...b,pauseAt:113},side,180),'Both clocks paused');assert.equal(restoreDisplay(a,{...b,foe:7},side,115),'');assert.equal(restoreDisplay({...a,untimed:true},b,side,115),'');assert.equal(JSON.stringify([a,b]),before)
}
console.log('10 dual-return preview cases passed')
import {restoredExpiry} from '../duelClock.js'
for(const rules391 of [1,2,3,4,5])for(const running of [1,2]){
 const a={rules391,running,side:0,salt:11,foe:12,count:0,dial:3,revision:1,ticked:100,goldTime:30,violetTime:30},b={...a,side:1,salt:12,foe:11}
 assert.equal(restoredExpiry(a,b,130),running);assert.equal(restoredExpiry(b,a,129),0)
 assert.equal(restoredExpiry(a,{...b,count:1},140),rules391===5&&running===1?1:0)
 for(const bad of [{count:2},{revision:2},{frozen:true},{untimed:true},{running:3},{ticked:101},{dial:4},{goldTime:35},{foe:42},{side:0}])assert.equal(restoredExpiry(a,{...b,...bad},140),0)
 assert.equal(restoredExpiry({...a,pauseAt:102},{...b,pauseAt:103},140),0)
}
console.log('10 matching clock expiries and conflicting return guards passed')
// Standard automatically submits the waiting side; that one-book lead is
// not a clock conflict. Check both first players and both return directions.
{
 let n=0
 for(const first of [0,1])for(const phase of [0,1,2,3,4,5,6,7,40,41,42,43]){
  const acting=((phase>>1)&1)^first
  const pair=[0,1].map(side=>({side,salt:51+side,foe:52-side,rules391:5,count:phase+Number(side!==acting),dial:3+16*phase,running:1<<acting,revision:1,ticked:100,goldTime:1200,violetTime:1200}))
  const a=pair[acting],b=pair[1-acting]
  assert.equal(restoredExpiry({...a,count:phase+1},b,1300),0)
  for(const [x,y] of [[a,b],[b,a]]){
   assert.equal(restoredExpiry(x,y,1299),0);assert.equal(restoredExpiry(x,y,1300),1<<acting)
   for(const change of [{rules391:3},{running:1<<(1-acting)},{dial:1+phase*16},{dial:2+phase*16},{frozen:true},{running:3}])assert.equal(restoredExpiry({...x,...change},{...y,...change},1300),0)
   assert.equal(restoredExpiry({...x,count:x.count+2},y,1300),0);n++
  }
 }
 console.log(n,'Standard passive seat expiry cases passed')
}
