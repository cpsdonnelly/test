import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={};const a=await loadGame(['G','newGame','guns1067']);let n=0
for(const navy of [0,1])for(const [score,m] of [[24,1],[25,2],[39,2],[40,3]])for(const pts of [499,500,501,900,1000,1001,1500])for(const divert of [0,30,60,90])for(const die of [1,6]){
 a.newGame();const renown=[0,0];renown[1-navy]=score;a.guns1067({navy,renown,divert},pts,()=>die);const extra=Math.min(divert,Math.floor(pts/10));assert.equal(a.G.fleetDef296,extra);assert.equal(a.G.defPts,extra+Math.ceil(pts/500)*die*10*m);n++
}console.log(n,'pirate allowance fixtures')
