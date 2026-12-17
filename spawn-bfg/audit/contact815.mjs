import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G lockBoard boardChoice786 canBoard hullTrack hullLoss settleAA'.split(' '));a.newGame();delete globalThis.bfgBench
const g=a.G;let n=0
for(const aa of [false,true])for(const cancel of [true,false]){
 const make=(team,x)=>({name:'ship'+x,title:'Lunar',team,hp:8,maxHp:8,cls:'lunar',crit:{},x,z:0,yaw:0,base:.2,turrets:2,weapons:[{fp:6}]});const s=make(0,0),d=make(1,-.4),e=make(1,.4)
 Object.assign(g,{ships:[s,d,e],turn:1,actor:0,auto:false,sel:0,phase:'shoot',activationPhase:'move',pending:aa,scen:'fleet',mode:+aa,cmd:[null,null],terrain:[],blasts:[],prompt:null,busy:false});assert.equal(a.canBoard(s).length,2)
 const p=aa?a.lockBoard(s):a.boardChoice786(s,a.canBoard(s));await Promise.resolve();assert.match(g.prompt.title,/1 \/ 2/);g.prompt.res('alt');await Promise.resolve();assert.match(g.prompt.title,/2 \/ 2/);g.prompt.res(!cancel);await p;assert.equal(s.board,cancel?undefined:e);assert.equal(!!s.aaLock,aa&&!cancel);assert.equal(!!e.aaLock,aa&&!cancel);n++
}
console.log('contact prompt paths',n)
