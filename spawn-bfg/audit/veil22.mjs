import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['newGame','G','upWhy','fitted1002','fit1328','musterUnit','veil67','hidden67','POINTS','CLASSES','buildPts'],{simulation:true})
a.newGame();Object.assign(a.G,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const list of ['dynasty','harvest'])for(const cls of ['scythe','cairn','shroud','dirge','jackal',...(list==='dynasty'?['reaper']:[])]){
 const u={ships:[cls],up:[]},B={list,team:0,units:[u]},can=['scythe','reaper','cairn'].includes(cls)
 assert.equal(!a.upWhy(B,0,'veilHull'),can,cls)
 if(!can&&cls!=='shroud')continue
 const pts=a.buildPts(B)
 if(can)u.up.push('veilHull');assert.equal(a.buildPts(B),pts)
 const hp=a.CLASSES[cls].hp-(can?2:0)
 assert.equal(a.fit1328(B,u,0,true).hp,hp)
 const U={ships:[[cls,cls]],up:u.up};a.musterUnit({team:0,list,units:[U]},0,U);const s=a.G.ships.at(-1)
 assert.equal(s.hp,hp);assert.equal(s.maxHp,hp);assert(a.veil67(s));s.sleep=true;assert(a.hidden67(s));s.sleep=false;assert(!a.hidden67(s));s.dead=true;assert(!a.veil67(s))
 if(can){u.up=[];assert(!a.veil67(a.fitted1002(B,u,0)))}else if(list==='dynasty'){u.up=['warShell'];assert(!a.veil67(a.fitted1002(B,u,0)))}
 console.log(list,cls,hp)
}
