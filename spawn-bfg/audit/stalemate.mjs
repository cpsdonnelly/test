/* A battle without a turn limit must end: a stalled one between two AIs is called, and a near-level score is a draw. */
import assert from 'node:assert/strict'
import {ashore} from '../arcianr.js'
import {evenCount,ourTimeUp,level,onlyFixed,quiet,stalled,watch} from '../stalemate.js'
const ship=(team,hp)=>({team,hp,maxHp:8}),g={turn:1,ships:[ship(0,8),ship(1,5)]},at=(t,p=0)=>{g.turn=t;watch(g,p);return stalled(g)}
for(let t=1;t<=8;t++)assert(!at(t),'called on turn '+t)
assert(at(9));g.ships[0].hp=7;assert(!at(10),'a hit starts the count again')
g.ships[0].hp=8;assert(at(18),'a repair does not')
assert(quiet({turn:6,lull:{turn:2}})===.5&&quiet({turn:40,lull:{turn:2}})===1&&quiet({turn:3})===0);g.lull=null;for(let t=1;t<=30;t++)assert(!at(t,t*.03),'a side nearing its goal is not stalled')
assert(level(0,0)&&level(0,1)&&level(1000,900)&&level(900,1000)&&level(153,160),'up to a tenth, rounded up, is a draw')
assert(level(0,15,[750,1500])&&level(35,20,[1500,750])&&!level(0,16,[750,1500])&&!level(0,16,[750,undefined]),'so is a hundredth of the larger limit')
assert(!evenCount(3,2,5)&&evenCount(2,2,5)&&evenCount(9,8,10)&&evenCount(10,9,10)&&!evenCount(10,8,10),'objectives: a tenth of them all, rounded down')
assert(ourTimeUp('ambush',11,10)&&!ourTimeUp('ambush',10,10)&&!ourTimeUp('ambush',40,Infinity))
for(const own of ['raid','purge','gauntlet','hidden','strike','fan10001'])assert(!ourTimeUp(own,11,10),own+' keeps its own ending')
assert(!level(0,2)&&!level(1000,899)&&!level(50,0),'a bigger lead wins')
assert(ashore({arcianr:true},10)&&!ashore({arcianr:true},9)&&!ashore({},25),'ten assault points are enough')
const live=s=>!s.dead&&!s.off,rig={team:0,fixed:true},fort={team:1,fixed:true},gone={team:1,off:true,disengaged:true}
assert(onlyFixed({turn:12,lull:{turn:2},ships:[rig,fort,gone]},live));assert(!onlyFixed({turn:12,lull:{turn:8},ships:[rig,fort]},live))
for(const s of [{team:1},{team:1,off:true,unit:{reserve:true}}])assert(!onlyFixed({turn:12,lull:{turn:2},ships:[rig,s]},live),'a ship that can move or arrive keeps it going')
console.log('stalled battles are called; live ones go on')
