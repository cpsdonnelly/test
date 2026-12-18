import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame('G newGame scenarioPhase cadia536 chanceFlag'.split(' '));
for(const atk of [0,1]){
 globalThis.bfgAtk=atk;globalThis.bfgLists={};globalThis.bfgMind=['heur','heur'];
 const B=globalThis.bfgBench={scen:'chance',left:1,trials:[0,0]};a.newGame();Object.assign(a.G,{atk,scen:'chance'});
 const lists=[a.cadia536(0),a.cadia536(1)];globalThis.bfgLists=new Proxy({},{get:()=>JSON.stringify(lists)});
 await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));const g=a.G;
 console.log(atk,g.atk,g.first,g.result,g.resultSub,g.turn,g.ships.map(s=>s.cls));assert(B.done);assert.equal(g.atk,atk);assert.equal(g.scen,'chance');assert(g.ships.some(s=>s.cls==='pk102'&&s.team===atk));assert(g.ships.some(s=>s.cls==='mars'&&s.team!==atk));
}
