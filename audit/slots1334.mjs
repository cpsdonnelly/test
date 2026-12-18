import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};let data
globalThis.storage={async read(k){if(k==='positions385'&&data)return new TextEncoder().encode(data)},async write(k,v){if(k==='positions385')data=v}}
const boot=async()=>{const a=await loadGame('G newGame ready1324 POS385 savePos385 loadPos385 pack385 unpack385'.split(' '));await a.ready1324;a.newGame();return a}
const a=await boot();delete globalThis.bfgBench
Object.assign(a.G,{scen:'fleet',turn:3,actor:0,phase:'shoot',auto:false,ships:[],units:[],terrain:[{kind:'rocks',x:2,z:1,a:.5,b:.5}],waves:[],salvos:[],blasts:[],mines:[]});await a.savePos385();assert(JSON.parse(data)[0].seal1334!==undefined)
const b=await boot();const old=b.G;old.phase='scenario';const slot=b.POS385[0],raw=slot.data
async function go(){const p=b.loadPos385();old.prompt.res(true);await p}
slot.data=raw.replace('rocks','cloud');await go();assert.equal(b.G,old);slot.data=raw;await go();assert.notEqual(b.G,old);assert.equal(b.G.terrain[0].kind,'rocks');assert.equal(b.G.turn,3);assert(b.G.practice385)
for(const v of [{$r:5},{$i:0,$a:[{$i:0,$o:{}}]}])assert.throws(()=>a.unpack385(v,[]));console.log('reopened shooting position and rejected three damaged records')
