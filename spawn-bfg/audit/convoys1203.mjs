import {loadGame} from './loadgame.mjs'
import {cargo683,fan678} from '../fan678.js'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','exit683']);let n=0
for(const atk of [0,1])for(const scen of ['fan40011','fan40111'])for(let saved=0;saved<=6;saved++){
 a.newGame();const ships=Array.from({length:6},(_,j)=>({team:1-atk,freight683:true,escaped:j<saved,dead:j>=saved}));Object.assign(a.G,{scen,atk,ships});const r=fan678[scen].fan,o=cargo683(r,ships,atk)
 assert.equal(o.winner,r.n===80?(saved>=5?1-atk:saved>=3?null:atk):saved>=4?1-atk:atk);assert(o.done);assert(a.exit683(ships[0],{x:9,z:0}));assert(!a.exit683(ships[0],{x:0,z:6}));if(r.n===207)assert(o.line.includes(saved===3||saved===4?'marginal':'full'));n++
}console.log(n,'convoy results and draft exit')
const b=await loadGame(['G','newGame','convoy1229','orders703','protected703']);let runs=0
for(const atk of [0,1])for(const dist of [4.51,4.5,4.49])for(const saved of [0,2,4,6]){
 b.newGame();const r={team:atk,cls:'protector',x:0,z:0},ships=Array.from({length:6},(_,j)=>({team:1-atk,freight683:true,x:dist,z:0,escaped:j<saved,off:j<saved}));Object.assign(b.G,{atk,scen:'fan40011',ships:[r,...ships],host703:false});b.orders703();const host=dist<=4.5&&saved<6;assert.equal(b.G.host703,host);assert.equal(!!b.protected703(r,ships[5]),host);b.G.captured703=host&&!saved?6:0;const text=b.convoy1229(cargo683(fan678.fan40011.fan,ships,atk));assert(text.includes(saved+'/6 escaped'));assert.equal(text.includes('6 hostage'),host&&!saved);assert.equal(text.includes('still on table'),saved<6&&!(host&&!saved));runs++
}console.log(runs,'Ry’zon orders and convoy results')
