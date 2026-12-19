import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','freightTrack1337','aaLive','hullTrack']);a.newGame()
for(const mode of [0,1,2])for(const hp of [1,2,3])for(const loss of [0,1,3,5]){
const s={hp,maxHp:3,freight683:true},u={ships:[s]};s.unit=u;a.G.mode=mode;a.G.pending=mode?new Map([[s,{loss}]]):null
const n=mode?Math.min(loss,hp):0;assert.equal(a.freightTrack1337(s),hp===3&&!n?'':'■'.repeat(hp-n)+'☒'.repeat(n)+'□'.repeat(3-hp));assert.equal(a.aaLive(u,true)[0],s);s.moved=true;assert.equal(a.aaLive(u,true).length,0);assert.equal(a.aaLive(u,false)[0],s);s.aaLock=true;assert.equal(a.aaLive(u,false).length,0)
}console.log('36 freight and activation eligibility cases passed')
