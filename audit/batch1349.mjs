import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','land1349','raid7','vp','objective1349','coast1349']);globalThis.bfgBench={left:true};Math.random=()=>.75
for(const atk of [0,1]){
a.newGame();const g=a.G;Object.assign(g,{auto:true,scen:'fan50202',atk,terrain:[{x:0,z:0,r:1,kind:'planet'}]});const s={team:atk,shadow5:true,faction:'darkeldar',name:'Fiend',hp:6,maxHp:6,x:2,z:0,ups:[],weapons:[],cls:'fiend5'},t={team:1-atk,defence:true,fixed:true,hp:2,maxHp:2,ups:[],weapons:[],x:2,z:1,cls:'wplat'}
assert.equal(await a.land1349(s),true);assert.equal(a.vp(atk),50);s.x=2.01;assert.equal(await a.land1349(s),false);assert.equal(a.objective1349(s,{...t,fixed:false}),false);assert.equal(a.objective1349({...s,faction:'chaos'},t),false);assert.equal(a.objective1349(s,{...t,team:atk}),false)
for(const boat of [false,true]){const r=await a.raid7(s,t,boat);assert.equal(r.dmg,0);assert.match(r.line,/50 VP/)}t.braced=true;await a.raid7(s,t,true);assert.equal(t.hp,2);assert.equal(a.vp(atk),150);assert.equal(a.vp(1-atk),0);assert.equal(g.captiveVP,undefined);g.scen='fleet';assert.equal(a.vp(atk),0);assert.equal(a.objective1349(s,t),false)
}
console.log('Both sides: planet teleport, range exclusion, defence teleport and boat, brace, no damage, VP isolation')
