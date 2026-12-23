import {allowance,windowFor,tickClock} from '../duelClock.js'
import assert from 'node:assert/strict'
for(const mode of [0,1,2,3,4,5]){
 const [a,b]=[0,1].map(()=>({rules391:mode,count:0})),budget=allowance(mode)
 const run=(now,key=3,mask=1)=>{let s=tickClock(a,b,key,mask,now);assert.deepEqual(s.update,tickClock(b,a,key,mask,now).update);Object.assign(a,s.update);Object.assign(b,s.update);return s}
 run(10);a.pauseAt=15;assert.equal(run(20).remain[0],budget-10);b.pauseAt=25;assert(run(26).frozen);assert.equal(run(1000).remain[0],budget-15);b.resumeAt=1000;run(1000);assert.equal(run(1010).remain[0],budget-25);assert.equal(tickClock({...a},{...b},3,1,1015).remain[0],budget-30);assert.equal(run(1000+budget-15).loss,1);assert.equal(run(3000,19,2).remain[1],budget);assert.equal(run(3000+budget,19,2).loss,2);a.untimed=true;assert.equal(tickClock(a,b,19,2,5000),null)
 if(mode>0&&mode<5){a.steps391=1;assert.deepEqual(windowFor(0,mode,[a,b],{}, {team:1}),[4,2])}
}
console.log('clock transitions passed')
import {lostSignal,resumeSignal} from '../duelClock.js'
for(const side of [0,1])for(const rules391 of [1,5]){
 const o={rules391,dial:3,revision:2,ticked:100,frozen:true,pauseAt:100,running:1<<side,goldTime:90,violetTime:90}
 const peer={...o};assert.equal(lostSignal(o,side,120,2000).loss,0)
 Object.assign(o,resumeSignal(o,2000));assert.equal(lostSignal(o,side,2000,2059).loss,0)
 assert.equal(lostSignal(o,side,2000,2060).loss,2-side)
 const back=tickClock(peer,o,3,o.running,2010);assert(!back.frozen);assert.equal(back.remain[side],80)
 assert.equal(lostSignal(o,side,2000,3000).loss,2-side)
 o.goldTime=o.violetTime=15;assert.equal(lostSignal(o,side,2000,3000).loss,side+1)
 o.untimed=true;assert(!lostSignal(o,side,2000,2050).loss)
}
console.log('paused absence, resume, rejoin and first deadline passed')
for(const rules391 of [1,2,3])for(const side of [0,1]){
 const old=1<<side,next=3-old,a={rules391},b={rules391}
 const run=(mask,now)=>{const s=tickClock(a,b,3,mask,now);Object.assign(a,s.update);Object.assign(b,s.update);return s}
 run(old,100);assert.equal(run(next,399).loss,0);assert.equal(run(old,419).remain[side],1)
 assert.equal(run(next,420).loss,side+1)
 const fresh=tickClock(a,b,4,next,421);assert.deepEqual(fresh.remain,[300,300]);assert(!fresh.loss)
}
console.log('six alternating decision handoffs and fresh activation balances passed')
import {clearingSide} from '../duelClock.js'
for(const mode of [1,2,3,4,5])for(const round of [0,1,2,3]){
 const books=[{rules391:mode},{rules391:mode}],turn=(round+1)*(mode===5?4:2),budget=mode===5?1200:300
 for(const step of [0,1]){
  const q={step,at:7*round},side=(round+step)%2
  assert.equal(clearingSide(q),side)
  const [key,mask]=windowFor(turn,mode,books,null,null,q,0)
  assert.equal(mask,1<<side);assert.equal(key,1+16*turn+step)
  const now=100+step*budget,state=tickClock(...books,key,mask,now)
  for(const b of books)Object.assign(b,state.update)
  const later=tickClock(...books,key,mask,now+11)
  assert.equal(later.remain[side],budget-11);assert.equal(later.remain[1-side],budget)
  assert.equal(tickClock(...books,key,mask,now+budget).loss,1+side)
 }
}
console.log('40 blast clearance choices: order, charge and expiry passed')
// Exercise the actual clock UI gate before any final marker button can be dispatched.
{
 const s=(await import('node:fs')).readFileSync('online.js','utf8')
 const from=s.indexOf('function clockFinish('),to=s.indexOf(' const mine=B.side,other=1-mine,short=',from)
 const gate=Function('tickClock','windowFor','seat','logbook','turn','Date',`const grace=0,archiveClock=()=>{},clockOutcome=()=>1,snapshot=()=>{};${s.slice(from,to)}return false};return clockUI`)
 let cases=0
 for(const mode of [1,2,3,4,5])for(const round of [1,2,11,30])for(const step of [0,1])for(const delta of [-1,0,1]){
  const turn=round*(mode===5?4:2),clear208={at:7*(round-1),step,picked:[2]},side=clearingSide(clear208),books=[0,1].map(()=>({online:{rules391:mode,foe:42}})),B={side,books,clear208,roomSecond:100+allowance(mode)+delta},r={draft208:[2]},seat=books[side]
  const [key,mask]=windowFor(turn,mode,null,null,null,clear208)
  Object.assign(seat.online,tickClock(seat.online,books[1-side].online,key,mask,100).update)
  const blocked=gate(tickClock,windowFor,seat,()=>r,turn,{now:()=>{throw Error('device date used to expire a duel')}})({},B)
  assert.equal(blocked,delta>=0);assert.equal(r.draft208.length,Number(delta<0));assert.equal(r.verdictClock,delta<0?undefined:side+1);cases++
 }
 console.log(cases,'clearance clock gates before, at and past expiry passed')
}
for(const side of [0,1])for(const running of [1,2,3])for(const mode of [1,5]){
 const o={dial:3,running,ticked:100,goldTime:15,violetTime:15,rules391:mode}
 const name=running===3?'Both clocks':running===(1<<side)?'Your clock':'Rival clock'
 assert.equal(lostSignal(o,side,102,105.5).label,`Signal lost · ${name} 0:10`)
 assert.equal(lostSignal(o,side,102,115).loss,running)
 assert.equal(lostSignal({...o,untimed:true},side,102,105.5).label,'Reconnect · 57s')
 assert.equal(lostSignal({...o,goldTime:100,violetTime:100},side,102,105.5).label,'Reconnect · 57s')
 assert.equal(lostSignal({...o,frozen:true},side,102,200).paused,true)
}
console.log('12 first-deadline display cases passed')
// Both captains independently read the same pair in local-first order.
// No local date, no combining the best figures from two different books.
{
 let n=0
 for(const rules391 of [0,1,2,3,4,5])for(const mask of [1,2,3])for(const frozen of [false,true]){
  const a={rules391,dial:3,revision:4,ticked:100,running:mask,goldTime:12,violetTime:25,frozen,pauseAt:frozen?100:0}
  for(const diff of [{goldTime:22,violetTime:9},{ticked:101},{revision:3,goldTime:1},{running:mask===1?2:1},{frozen:!frozen}]){
   const b={...a,...diff}
   for(const now of [105,112,130]){
    const x=tickClock(a,b,3,mask,now),y=tickClock(b,a,3,mask,now)
    assert.deepEqual(x.update,y.update);assert.equal(x.loss,y.loss);assert.deepEqual(x.remain,y.remain)
    const z=tickClock({...a,...x.update},{...b,...y.update},3,mask,now)
    assert.deepEqual(z.update,x.update);assert.equal(x.loss,z.loss);n++
   }
  }
  assert.equal(tickClock(a,a,3,mask,0),null)
  if(!frozen){
   const b={...a,goldTime:22,violetTime:9}
   assert.deepEqual(tickClock(a,b,3,mask,105).remain,mask===1?[7,25]:mask===2?[22,4]:[17,4])
   if(mask===3){assert.equal(tickClock(a,b,3,mask,130).loss,2);assert.equal(tickClock(a,a,3,mask,130).loss,1)}
  }
 }
 console.log(n,'paired deadline conflict cases passed')
}
