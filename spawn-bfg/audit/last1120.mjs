import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('newGame G musterUnit fleet971 deploy971 glands1120 graph1056 canBoard declareBoard settleBoards readyBoard1120'.split(' '))
for(const atk of [0,1])for(const pending of [null,new Map()]){
a.newGame();const g=Object.assign(a.G,{scen:'fan90026',solFit1093:1,atk,actor:atk,auto:true,turn:1,ships:[],units:[],cmd:[null,null],fleets:[],terrain:[],waves:[],salvos:[],blasts:[],mines:[],pending})
for(const team of [atk,1-atk]){const f=a.fleet971(team);for(const u of f.units)a.musterUnit(f,team,{...u,name:u.ships[0],ships:u.ships.map(c=>[c,c])})}a.deploy971();const [d,s,r,h]=g.ships;assert.equal(a.glands1120(g),2);h.weapons.push({bays:6});assert(!a.graph1056(g));h.weapons.at(-1).bays++;assert.match(a.graph1056(g),/8 Tyranid/);h.weapons.pop()
d.x=d.z=h.z=s.z=r.z=0;h.x=h.base+d.base;s.x=-.6;r.x=-.61;d.silent984=true;assert(a.readyBoard1120(d));assert(!a.canBoard(h).includes(d));a.declareBoard(d,h);assert(d.seen984&&d.silent984&&d.board===h);d.board=null;d.aaLock=h.aaLock=false;a.declareBoard(h,d);assert(h.board===d);const saved=Math.random;Math.random=()=>.4;g.pending=null;await a.settleBoards(null);Math.random=saved;assert(d.dead&&d.gone&&!h.board);assert.equal(g.blasts.length,1);assert.equal(s.crit.fire,2);assert.equal(h.crit.fire,2);assert.equal(r.crit.fire,0)
}console.log('4 two-seat sacrifice and boarding cases')
const b=await loadGame('appeal1079 G newGame fleet1048 deploy1048 musterUnit'.split(' '))
for(let n=1;n<=6;n++){const dice=[5,n],xs=b.appeal1079(false,'fan80111',()=>dice.shift(),true).ships;assert.equal(xs.length,n===1?0:n===5?2:1);for(const x of xs)assert(!x.attack&&x.cls===(n===6?'strong499':'bast499'))}
for(const atk of [0,1]){b.newGame();const g=Object.assign(b.G,{scen:'fan90145',atk,turn:1,auto:true,fleets:[],dw1093:true});for(const team of [atk,1-atk]){const f=b.fleet1048(team);for(const u of f.units)b.musterUnit(f,team,{...u,name:u.ships[0],ships:u.ships.map(c=>[c,c])})}b.deploy1048(1);assert.equal(g.ships.filter(s=>s.dw1093).length,1);assert.equal(g.ships.find(s=>s.dw1093).team,atk)}
