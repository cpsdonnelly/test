import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.room={build:true};globalThis.bfgBench={};globalThis.me={};globalThis.time={now:1};globalThis.page={}
const m=await loadGame(['greenRoster','settleRange','beforeOrders','startRange','endRange','G','fan678'],{simulation:true})
const h={ld:6},r={turn:1,renown:10,war91:{player:10},origin31:{units:[{ships:['lunar'],ids27:['lunar:1']}]},hulls:{'lunar:1':h}}
m.setup({log:[],dice:[],deal:1});let n=0;const go=()=>n++
const [pick]=m.greenRoster(r);assert(pick);assert(m.fan678.fan80102)
await m.beforeOrders(r,'bastion',go,()=>1,async()=>false);assert.equal(n,1)
await m.beforeOrders(r,'bastion',go,()=>{throw Error('reroll')});assert.equal(n,2)
for(const hp of [8,7,4,0]){h.ld=6;r.renown=10;m.settleRange({range:{r,pick},ships:[{hp,maxHp:8}],turn:6,drillKills:1},false,()=>5);assert.equal(r.renown,({8:10,7:8,4:6,0:3})[hp]);assert.equal(h.ld,hp===8?7:6)}
console.log('skip, once per turn, promotion, hull loss passed')
await m.startRange(r,'bastion',pick,go);console.log(m.G.phase,m.G.rocks1048.length,m.G.ships[0].cls)
const drill=m.G;assert.equal(drill.phase,'move');assert.equal(drill.ships.length,1)
assert(drill.rocks1048.length>=2);const p=m.endRange(true);assert(drill.prompt);drill.prompt.res(true);await p;assert.equal(n,3);assert.equal(m.G,drill.range.prior);console.log('back to orders')
