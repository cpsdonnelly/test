/* A battle without a turn limit must end: an AI breaks off a stalled fight, and a fleet too big for its arrival marker comes on in parts. */
import assert from 'node:assert/strict'
import {ashore} from '../arcianr.js'
import {watch,breaksOff,onlyFixed,stalled} from '../stalemate.js'
const ship=(team,hp,pts=100)=>({team,hp,maxHp:8,pts}),g={turn:1,ships:[ship(0,8),ship(1,5)]}
for(let t=1;t<=8;t++){g.turn=t;watch(g,0);assert(!breaksOff(g,1,{atk:0,otherAI:true}),'left on turn '+t)}
g.turn=9;watch(g,0);assert(breaksOff(g,1,{atk:0,otherAI:true}));assert(!breaksOff(g,0,{atk:0,otherAI:true}),'the stronger fleet stays')
g.turn=15;watch(g,0);assert(breaksOff(g,0,{atk:0,otherAI:true}));assert(!breaksOff(g,0,{atk:0,otherAI:false}),'never against a player')
g.ships[0].hp=7;watch(g,0);assert(!breaksOff(g,1,{atk:0,otherAI:true}),'a hit starts the count again')
g.turn=23;g.ships[0].hp=8;watch(g,0);assert(breaksOff(g,1,{atk:0,otherAI:true}),'a repair does not')
g.lull=null;for(let t=1;t<=30;t++){g.turn=t;watch(g,t*.03);assert(!breaksOff(g,1,{atk:0,otherAI:true}),'a side nearing its goal is not stalled')}
assert(!stalled({turn:9,lull:{turn:2}})&&stalled({turn:10,lull:{turn:2}})&&!stalled({turn:10}))
assert(ashore({arcianr:true},10)&&!ashore({arcianr:true},9)&&!ashore({},25),'ten assault points are enough')
const live=s=>!s.dead&&!s.off,rig={team:0,fixed:true},fort={team:1,fixed:true},gone={team:1,off:true,disengaged:true}
assert(onlyFixed({turn:12,lull:{turn:2},ships:[rig,fort,gone]},live));assert(!onlyFixed({turn:12,lull:{turn:8},ships:[rig,fort]},live))
for(const s of [{team:1},{team:1,off:true,unit:{reserve:true}}])assert(!onlyFixed({turn:12,lull:{turn:2},ships:[rig,s]},live),'a ship that can move or arrive keeps it going')
console.log('stalled fights end; live ones go on')
