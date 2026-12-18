import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf sacred1055 ownWreck67 disengageTests pathFor'.split(' '))
for(const team of [0,1])for(const pass of [false,true]){
 a.newGame();const g=Object.assign(a.G,{scen:'fleet',auto:true,turn:1,mode:0,phase:'move',actor:team,atk:0})
 const b=t=>({team:t,list:'gothic',cmd:false,units:['lunar','gothic','tyrant','mlunar','mlunar','lunar','gothic','tyrant'].map(c=>({ships:[c]}))});a.muster([0,1].map(t=>a.fleetOf(b(t))))
 const [navy,,,s,w]=g.ships.filter(q=>q.team===team);Object.assign(s,{hp:4,ld:7,x:6,z:0,yaw:-Math.PI/2,off:false});Object.assign(w,{off:false,dead:true,hulk:'burning'});assert(a.sacred1055(s));assert(a.ownWreck67(s,w));assert(!a.ownWreck67(navy,w));let old=Math.random
 try{Math.random=()=>pass?.05:.95;await a.disengageTests(team)}finally{Math.random=old}
 if(pass)assert(s.disengaged&&s.off);else{assert(s.retreat508&&!s.off);g.turn++;const p=a.pathFor(s,-5,-4);assert(p.x>s.x)}
}
console.log('Gothic Mechanicus reserve · two seats, withdrawal pass/fail, friendly hulk access')
