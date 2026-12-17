import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame muster fleetOf armada1053 arrange1053 flotilla1051 roster1051 saveBelis1069 offer1069'.split(' '))
for(const atk of [0,1]){
 async function setup(scen,side){a.newGame();const g=Object.assign(a.G,{scen,atk:side,turn:3,phase:'move',auto:false,apl:{x:scen==='fan60503'?0:6.5,z:scen==='fan60503'?-5:0,r:1},cmd:[null,null]});delete globalThis.bfgBench;if(scen!=='fan80111')assert(await a.offer1069(()=>true));globalThis.bfgBench={};g.auto=true;a.muster([0,1].map(t=>a.fleetOf(scen==='fan80111'?a.flotilla1051(t):a.armada1053(t))));if(scen==='fan80111')a.roster1051();else a.arrange1053();return g}
 function commit(g){delete globalThis.bfgBench;g.auto=false;assert(a.saveBelis1069().includes('lost'));globalThis.bfgBench={}}
 const pick=(g,n)=>g.ships.find(v=>v.name===n)
 let g=await setup('fan80111',atk);pick(g,'Ghost Wing 2').dead=true;pick(g,'Chaos Eternus').hp=3;commit(g)
 g=await setup('fan60502',1-atk);pick(g,'Imperious').dead=true;const w=pick(g,'Wage of Sin');Object.assign(w,{disengaged:true,off:true,left1053:3,hp:4});commit(g)
 g=await setup('fan60202',atk);assert(!pick(g,'Ghost Wing 2'));assert(pick(g,'Ghost Wing 3'));assert.equal(pick(g,'Chaos Eternus').hp,3);assert.equal(pick(g,'Wage of Sin').hp,4);pick(g,'Warspite').hp=5;pick(g,'Warspite').ld=9;commit(g)
 g=await setup('fan60503',1-atk);assert(!pick(g,'Ghost Wing 2'));assert(!pick(g,'Imperious'));assert.equal(pick(g,'Warspite').hp,5);assert.equal(pick(g,'Warspite').ld,9);assert.equal(pick(g,'Wage of Sin').hp,4);assert(g.fort1053&&g.hulk1053);assert(g.ships.every(s=>s.hp>0));console.log('Belis 1→4',atk,g.ships.length)
}
const {repair1078}=await loadGame(['repair1078']);const old={log:{'1:A:murder':{hp:1,max:8,attack:true},b:{hp:3,max:8,attack:false},c:{hp:0,max:8,dead:true,attack:true}},contacts:[{attack:true,ships:[{name:'A',cls:'murder',hp:1}]}]};const fixed=repair1078(old);assert.equal(fixed.contacts[0].ships[0].hp,6);assert.equal(fixed.log.b.hp,8);assert.equal(fixed.log.c.hp,0);assert.equal(old.contacts[0].ships[0].hp,1)
const {appeal1079}=await loadGame(['appeal1079']);for(const side of [true,false])for(let r=1;r<=6;r++)for(let k=1;k<=6;k++){const dice=[k,r],a=appeal1079(side,'fan80111',()=>dice.shift());assert.equal(a.ships.length,k<5||r<(side?2:3)?0:r===5?2:1);if(a.ships.length)assert.equal(a.ships[0].cls,side?r===6?'strong499':'bast499':r===6?'smbarge':'smstrike')}
const z1112=await loadGame(['budget1112','key1069']);for(const attack of [false,true])for(const dead of [false,true]){const q={attack,name:'Relief',cls:'strong499'},b={extra:[q],log:{[z1112.key1069(attack,q.name,q.cls)]:{dead}}};assert.equal(z1112.budget1112(b,attack),dead?5:6);assert.equal(z1112.budget1112(b,!attack),5)}
const z1123=await loadGame(['native1123','key1069']);for(const x of [false,true])for(const y of [false,true]){const log={[z1123.key1069(false,'Unyielding','smstrike')]:{dead:x},[z1123.key1069(false,'Victorious','smstrike')]:{dead:y}};assert.equal(z1123.native1123({log}),!x||!y)}
