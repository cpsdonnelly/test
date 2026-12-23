import {strategicList,strategicCommand,strategicPrice} from '../rules.js'
import {settleDraw} from '../duelChoices.js'
import {compareInitiative,initiativeEdge,initiativeSpeed} from '../activationOrders.js'
import fs from 'node:fs';import assert from 'node:assert/strict'
const s=fs.readFileSync('online.js','utf8');const run=Function('compareInitiative','initiativeEdge','settleDraw','initiativeSpeed','leadership',s.slice(s.indexOf('function schedule391'),s.indexOf('function make(a,b,h)'))+';return active391')(compareInitiative,initiativeEdge,settleDraw,initiativeSpeed,u=>u[0].ld)
let n=0;for(let mode=1;mode<=4;mode++)for(let k=0;k<20;k++){const B={books:[0,1].map(team=>({online:{rules391:mode,salt:23+team,count:k,steps391:0}})),units:[0,1].map(team=>Array.from({length:5},(_,j)=>[{hp:7,max:8,ld:5+j}]))};let used=new Set;for(let i=0;i<10;i++){let a=run(B,k);if(mode===4)assert.equal(a.team,((k>>1)+i)%2);if(mode===1||mode===3)assert.equal(B.draw391.seq.length,i+1);let C=structuredClone(B);delete C.draw391;assert.deepEqual(run(C,k),a);used.add(a.team*5+a.j);B.books[a.team].online.steps391++;n++}assert.equal(used.size,10);assert(!run(B,k))}console.log(n,'draws')
for(const mode of [1,2,3])for(let k=0;k<12;k++){
 const B={books:[0,1].map(t=>({online:{rules391:mode,salt:t*713,count:k,steps391:0,decisions:[]}})),units:[0,1].map(t=>Array.from({length:5},(_,j)=>[{hp:6,max:6,speed:20,ld:6+t*2,flagRolls:j?0:6}]))}
 const used=new Set()
 for(let i=0;i<100;i++){
  const a=run(B,k),d=B.draw391,C=structuredClone(B);delete C.draw391;assert.deepEqual(run(C,k),a);assert.deepEqual(C.draw391,d)
  if(d.prompt){const p=d.prompt;B.books[p.team].online.decisions[p.index]=p.options.length;continue}
  if(!a)break
  used.add(a.team*5+a.j);B.books[a.team].online.steps391++
 }
 assert.equal(used.size,10);assert(B.draw391.spent.every(n=>n<=6));assert(B.draw391.spent.some(n=>n>0))
}
console.log('36 contested phases replayed')
import {windowFor} from '../duelClock.js'
for(const edge of [0,1])for(const bonus of [1,2,3])for(const phase of [0,1]){
 const B={books:[0,1].map(team=>({online:{count:phase,steps391:0,decisions:[]}})),units:[0,1].map(()=>Array.from({length:5},()=>[{hp:8,ld:8}]))}
 const draw=()=>settleDraw(B,phase,3,B.units.flatMap((f,t)=>f.map((_,j)=>({team:t,j}))),()=>0.999,bonus,edge)
 const keys=new Set()
 for(let i=0;i<bonus;i++){
  const d=draw();assert.equal(d.prompt.team,edge);assert.equal(d.seq.length,0);assert.equal(d.dice[edge],5+bonus-i-1);assert.equal(d.left[edge],5)
  keys.add(windowFor(phase,3,B.books.map(b=>b.online),d,null)[0]);assert.equal(d.prompt.index,phase*128+8*i+4)
  B.books[edge].online.decisions[d.prompt.index]=2
 }
 assert.equal(keys.size,1);const d=draw();assert.equal(d.seq.length,1);assert.equal(d.dice[0]+d.dice[1],9);assert.deepEqual(draw(),d)
 B.books[edge].online.decisions[phase*128+4]=1;const act=draw();assert.equal(act.seq[0].team,edge);assert.equal(act.dice[edge],4+bonus)
}
console.log('12 adjusted pass, act, replay and clock cases passed')

for(const delta of [0,2,3,7,8,14,15]){
 const {edge,extra}=initiativeEdge([40+delta,40],[5,5]);assert.equal(edge,delta>=3?0:-1);assert.equal(extra,delta>=15?3:delta>=8?2:0)
}
for(const edge of [0,1])for(const k of [0,1])for(const v of [1,2]){
 const B={books:[0,1].map(team=>({online:{rules391:3,count:k,salt:team,steps391:0,decisions:[]}})),units:[0,1].map(t=>Array.from({length:5},()=>[{max:8,hp:8,ld:t===edge?9:7,flagRolls:2}]))}
 assert.equal(run(B,k),null);const d=B.draw391,p=d.prompt;assert.equal(p.team,edge);assert.equal(p.index,128*k+5);assert.equal(d.dice[edge],7)
 B.books[edge].online.decisions[p.index]=v;const u=run(B,k);assert.equal(u.team,v===1?edge:1-edge);assert.equal(B.draw391.dice[edge],7-Number(v===1));assert.deepEqual(B.draw391.spent,[0,0]);assert.equal(B.draw391.prompt,undefined)
 const C=structuredClone(B);delete C.draw391;assert.deepEqual(run(C,k),u)
}
console.log('Opening decisions both sides, movement + fire, threshold and replay passed')

const testPay=Function(s.slice(s.indexOf('const flagship=fleet'),s.indexOf('const reduced=s=>'))+';return payDraw')()
for(const team of [0,1])for(const k of [0,1]){
 const B={books:[0,1].map(()=>({online:{count:k,steps391:0,decisions:[]}})),units:[0,1].map(()=>[[{hp:6}],[{hp:6}],[{hp:6}]])}
 const champ=B.units[team][1][0];champ.shipRolls=1
 const draw=()=>settleDraw(B,k,2,[0,1].flatMap(team=>[0,1,2].map(j=>({team,j}))),()=>0,0,-1)
 const p=draw().prompt;assert.equal(p.team,team);assert.equal(p.options.length,2);assert.match(p.options[1],/Champion/)
 B.books[team].online.decisions[p.index]=2;const d=draw();assert.deepEqual(d.seq[0],{team,j:1});assert.deepEqual(d.spent,[0,0]);assert.deepEqual(draw(),d)
 testPay(B,d);testPay(B,d);assert.equal(champ.shipRolls,0);assert(!draw().prompt)
}
console.log('Champion-only forces, both seats and phases, paid once')
const retry=Function(s.slice(s.indexOf('const empty=u=>'),s.indexOf('function moveDuel('))+';return reload')()
const local={shipRolls:1,hp:6,ld:8,weapons:[]},leader={flagRolls:2,hp:6,weapons:[]},dice=[6,6,1,2]
retry({dice:()=>dice.shift()},[[local],[leader]],q=>q===local?80:0)
assert(local.lock54);assert.equal(local.shipRolls,0);assert.equal(leader.flagRolls,2)
import {allowed46,fee46,limit46} from '../mineFits.js'
const kit=Function('strategicList','strategicCommand','strategicPrice','roster','starters1284','allowed46','fee46','limit46',s.slice(s.indexOf('const hulls='),s.indexOf('let edit=null,wing='))+';return {encode,unpack,inspect,hulls}')(strategicList,strategicCommand,strategicPrice,()=>({list:'incursion',adm:{u:0}}),{},allowed46,fee46,limit46)
assert(kit.hulls.length<=64)
const h={commandMenu:()=>[{pts:50}],classes:{desolator:{},murder:{},slaughter:{}},points:{desolator:300,murder:175,slaughter:140},quota:()=>''}
const roster={list:'incursion',adm:{u:0},rank:0,units:['desolator','murder','slaughter','slaughter','slaughter'].map((c,i)=>({ships:[c],up:i===2?['champR263']:[]}))}
h.points.murder=185
assert.equal(kit.inspect(h,roster).total,1000)
assert.deepEqual(kit.unpack(h,{list:2,fit:kit.encode(roster)},0),roster)
roster.units[0].up=['champR263'];assert.match(kit.inspect(h,roster).error,/flagship/)
console.log('Fixture: local retry, formation encoding, cost and flagship conflict passed')
for(const mode of [1,3])for(const k of [0,1])for(const edge of [0,1]){
 const B={books:[0,1].map(t=>({online:{rules391:mode,salt:t,count:k,steps391:0,pickGroup:true,decisions:[]}})),units:[0,1].map(t=>Array.from({length:5},(_,j)=>[{hp:8,max:8,ld:t===edge?9:7,name:'Test '+j,flagRolls:4}]))}
 const left=[5,5];let choices=0
 for(let i=0;i<100;i++){
  const a=run(B,k),d=B.draw391,p=d.prompt
  if(p){const o=B.books[p.team].online;assert(!o.decisions[p.index]);o.decisions[p.index]=p.options.length;if(p.group){assert.equal(left[p.team],p.options.length);choices++;const key=windowFor(k,mode,B.books.map(b=>b.online),d,null);const u=run(B,k);assert.equal(u.team,p.team);assert.deepEqual(windowFor(k,mode,B.books.map(b=>b.online),B.draw391,u),key)}continue}
  if(!a)break
  assert.equal(a.j,--left[a.team]);B.books[a.team].online.steps391++
 }
 assert.deepEqual(left,[0,0]);assert.equal(choices,8);delete B.draw391;assert.equal(run(B,k),null);assert.equal(B.draw391.seq.length,10)
}
console.log('8 free selection phases including contests, passes, handoff and recovery passed')

for(const k of [0,1])for(const adm of [false,true])for(let seed=0;seed<20;seed++){
 const B={books:[0,1].map(t=>({online:{salt:seed*t,rankTie:true,rules391:2,count:k}})),units:[0,1].map(t=>[[{hp:8,max:8,speed:adm?20:30-10*t,ld:adm?8:7+t,admiral1330:true,rankLd:adm?8+t:10-t}]])}
 assert.equal(run(B,k).team,k);const C=structuredClone(B);delete C.draw391;assert.deepEqual(run(C,k),run(B,k))
}
console.log('80 equal rank leadership / admiral cases with replay')
for(let seed=1;seed<=40;seed++){
 const fresh=mode=>({books:[0,1].map(t=>({online:{salt:t*seed,roundOrder:true,rankTie:true,rules391:mode,count:0,decisions:[]}})),units:[0,1].map(()=>[8,8,8].map(ld=>[{hp:8,max:8,ld,speed:20}]))})
 const B=fresh(2),C=fresh(2),ids=b=>b.draw391.seq.map(u=>10*u.team+u.j)
 run(B,0);const order=ids(B);run(C,0)
 for(const b of [B,C]){
  b.units[0][1][0].hp=0;b.units[0][2][0].ld=3
  run(b,1);assert.deepEqual(ids(b),order.filter(n=>n!==1).reverse())
  run(b,2);assert.equal(ids(b)[0],2);assert.equal(b.roundOrder.round,1)
 }
 const A=fresh(3);A.units[0][0][0].ld=14;run(A,0);assert.equal(A.draw391.prompt.team,0)
 A.units[0][0][0].hp=0;run(A,1);assert.equal(A.draw391.prompt.team,0);assert.deepEqual(A.draw391.total,[2,3]);assert.equal(A.draw391.prompt.index,133)
 run(A,2);assert.equal(A.roundOrder.advantage.edge,-1)
}
console.log('40 round reversals, replay, departures, adjusted advantage and refresh passed')
for(const mode of [1,2,3])for(const accept of [true,false]){
 const B={books:[0,1].map(t=>({online:{repeatContest:true,decisions:mode===2?[2]:t?[2]:[0,2],tieVotes:[]}})),units:[0,1].map(()=>[[{name:'A',hp:8,flagRolls:4,ld:8}]])}
 const draw=()=>{
  const dice=[...(mode===2?[]:[0]),0,0,0,0,0,0,.2,.2,.2,.2,0,0,.3,.3,.9,.9]
  return settleDraw(B,0,mode,[{team:0,j:0},{team:1,j:0}],()=>{assert(dice.length);return dice.shift()},0,-1)
 }
 let d=draw();assert.equal(d.prompt.team,0);assert(d.prompt.tieKey);assert.deepEqual(d.spent,[1,1]);const key=d.prompt.tieKey
 B.books[0].online.tieVotes.push(key+Number(!accept));d=draw()
 if(accept)assert.deepEqual(d.spent,[1,1]);else{
  assert.equal(d.prompt.team,0);assert.notEqual(d.prompt.tieKey,key);assert.deepEqual(d.spent,[2,1]);B.books[0].online.tieVotes.push(d.prompt.tieKey);d=draw();assert.deepEqual(d.spent,[2,1])
 }
 assert.deepEqual(draw(),d)
}
console.log('6 tied contests, repeated decisions and replay')
const champKit=Function(s.slice(s.indexOf('const champCost='),s.indexOf('function encode(B)'))+';return {nextFit,fitChampion,champCost}')()
for(const can of [false,true]){
 const u={up:[]};for(const pts of can?[0,30,30,45,45,0]:[30,45,0]){u.up=champKit.nextFit(u,can);assert.equal(champKit.champCost(u),pts)}assert.deepEqual(u.up,[])
}
roster.units[0].up=[];h.points.murder=200
for(let j=1;j<5;j++){
 roster.units.forEach((u,i)=>u.up=i===j?['champ263']:[])
 assert.equal(kit.inspect(h,roster).total,1000);assert.deepEqual(kit.unpack(h,{list:2,fit:kit.encode(roster)},0),roster)
 for(const bag of [true,false])for(const ld of [7,9,10]){
  const q={ld,points:140};champKit.fitChampion(q,roster.units[j].up,bag);assert.deepEqual(q,{ld:ld===7?8:ld,points:170})
 }
}
for(const rolls of [0,1]){
 const q={hp:6,ld:8,shipRolls:1,weapons:[]},flag={hp:6,flagRolls:rolls,weapons:[]},B={units:[[[flag],[q]],[]]},d={spent:[0,0],localSpent:[1,null]}
 testPay(B,d);const vals=[6,6,1,1];retry({dice:()=>vals.shift()},B.units[0],x=>x===q?80:0);assert.equal(q.shipRolls,0);assert.equal(flag.flagRolls,0);assert.equal(q.lock54,!!rolls)
}
console.log('Champion picker, both loadouts, books and retry after Force passed')
const balance=Function(s.slice(s.indexOf('const flagship=fleet'),s.indexOf('const reduced=s=>'))+';return commandBalance')()
for(const team of [0,1])for(const mode of [1,2,3,4,5]){
 const n=[1,3].includes(mode)?2:1
 const fleet=[[{hp:8,flagRolls:2*n}],[{hp:6,shipRolls:n}],[{hp:4,shipRolls:n}],[{hp:0,shipRolls:2}],[{hp:2,bridge:1,shipRolls:2}]]
 const d={spent:[0,0],localSpent:[null,null]};if(mode===2)d.localSpent[team]=1;else if(n===2)d.spent[team]=1
 const before=balance(fleet,d,team);assert.equal(before.label,`↻${n===2?3:2} C${2*n-Number(mode===2)}`)
 const B={units:[[],[]]};B.units[team]=fleet;testPay(B,d);testPay(B,d);assert.deepEqual(balance(fleet,d,team),before)
 assert.equal(balance(fleet.slice(0,1),null,team).label,'↻'+before.fleetLeft)
}
console.log('10 duel balances before/after payment incl lost and broken bridges')
