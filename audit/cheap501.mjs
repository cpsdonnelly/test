import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame cheap501 UPS musterUnit fitted1002 upCost upWhy'.split(' '));a.newGame();let n=0
for(const k of a.cheap501)for(const team of [0,1]){const u={ships:Array(3).fill('rtcutter'),up:[k,'fish492']},b={team,list:'expedition',units:[u]};assert(!a.upWhy(b,0,k));const cost=a.UPS[k].pts;assert.equal(a.upCost(u,b),cost);const f=a.musterUnit({list:b.list},team,{...u,ships:u.ships.map(c=>[c,'Cutter'])});assert.equal(f.pts,105+cost);assert(f.ships.every(s=>s.ups.includes(k)&&s.weapons[1].torp===2));assert.equal(u.ships.reduce((v,c,i)=>v+a.fitted1002(b,u,i).pts,0),105+cost);n++}console.log(n)
