import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['G','newGame','scenarioPhase']);for(const atk of [0,1]){globalThis.bfgAtk=atk;const B=globalThis.bfgBench={scen:'gauntlet',left:1,trials:[0,0]};globalThis.bfgMind=['heur','heur'];a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));const g=a.G;console.log(atk,g.first,g.result,g.resultSub,g.turn);assert(B.done);assert.equal(g.first,atk);assert.equal(g.scen,'gauntlet')}
