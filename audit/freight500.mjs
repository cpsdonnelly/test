import {book500} from '../freight500.js'
import {loadGame} from './loadgame.mjs'
import {cargoReport} from '../missions.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','musterUnit']);a.newGame();let n=0;for(let tc=1;tc<=10;tc++)for(let left=0;left<=100;left+=10){const f={list:'gothic',units:[]};await book500([f],0,tc,left,()=>true);a.G.ships=[];for(const u of f.units)a.musterUnit(f,0,u);const ss=a.G.ships;assert.equal(ss.reduce((v,s)=>v+s.transport,0),tc);assert(ss.reduce((v,s)=>v+s.pts,0)<=left);for(const s of ss)s.escaped=true;assert.equal(cargoReport(a.G).capacity,tc-ss.filter(s=>s.noCredit501).length);assert.equal(cargoReport(a.G).saved,ss.filter(s=>!s.noCredit501).length);assert(ss.some(s=>!s.noCredit501));n++}console.log(n)
