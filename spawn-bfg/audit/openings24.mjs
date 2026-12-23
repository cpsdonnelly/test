import {loadGame} from './loadgame.mjs'
import {fan678} from '../fan678.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const doc=fs.readFileSync('audit/openings24.md','utf8');assert.equal(doc.split('### ').length,25)
const caps=[0,8,8,8,8,0,0,8,8,8,0,0,6,0,0,0,0,10,null,6,0,8,8,6]
const keys='10001 10102 10103 10141 10146 10202 10246 20201 30006 40004 40006 40202 50116 60106 60202 60206 60502 80116 80126 90002 90026 90041 90161 90169'.split(' ')
keys.forEach((k,i)=>{const f=fan678['fan'+k];if(caps[i]!=null)assert.equal(f.turns,caps[i]);assert.equal(f.atkFirst,['40004','40202','50116','60106','90026'].includes(k));assert.equal(f.defMoves,k==='40006')})
globalThis.bfgBench={};const a=await loadGame(['G','newGame','deployPhase','ATK']);const rng=Math.random
for(const atk of [0,1])for(let roll=1;roll<=6;roll++){
 a.newGame();let answer=null;const g=Object.assign(a.G,{scen:'fan20201',atk,auto:true,units:[],ships:[],terrain:[]});assert.equal(a.ATK(),atk)
 const stop=new Error('initiative');Object.defineProperty(g,'first',{configurable:true,set(v){answer=v;throw stop}});Math.random=()=>(roll-.5)/6
 try{await a.deployPhase()}catch(e){if(e!==stop)throw e}assert.equal(answer,roll===6?1-atk:atk)
}
Math.random=rng;console.log('24 opening settings, 23 round defaults, 12 rolls passed')
