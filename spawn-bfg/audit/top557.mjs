import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('G SCENS newGame chanceList235 chanceFill236 buildPts buildWhy LISTS'.split(' '));globalThis.bfgBench={};let n=0,plus=0,min=1;
for(const L of [500,750,1000,1500,2000])for(const atk of [0,1]){a.newGame();Object.assign(a.G,{scen:'chance',atk,auto:true});a.SCENS.chance.limits={atk:L+250,def:L};for(const t of [0,1])for(const id in a.LISTS){const b=a.chanceList235(t,id);if(!b||a.buildWhy(b))continue;const p=a.buildPts(b);let r=17;const q=a.chanceFill236(b,()=>((r=Math.imul(1664525,r)+1013904223>>>0)/4294967296));assert(!a.buildWhy(q),id);const total=a.buildPts(q),lim=L+(t===atk?250:0);assert(total>=p&&total<=lim);min=Math.min(min,total/lim);n++;if(total>p)plus++}}
console.log({n,plus,min})
