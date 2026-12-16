import {loadGame} from './loadgame.mjs'
import {barrier,status58} from '../breaker.js'
import assert from 'node:assert/strict'
const a=await loadGame('G SCENS newGame defaultBuild buildPts buildWhy wings240 LIMIT_'.split(' '));globalThis.bfgBench={};let bad=0
for(const L of [500,750,1000,1500,2000])for(const atk of [0,1])for(const [scen,[x,y]] of Object.entries({breaker:[L,L-Math.ceil(L/200)*30],alien135:[L,L*.75],spaceport:[L,L-150],chance:[L+250,L]})){
a.newGame();Object.assign(a.G,{scen,atk,auto:true});a.SCENS[scen].limits={atk:x,def:y};for(const t of [0,1]){const b=a.defaultBuild(t,null,true);if(!b||a.buildWhy(b)){bad++;console.log(scen,L,atk,t,b&&a.buildWhy(b));continue}assert(a.buildPts(b)<=(t===atk?x:y));if(scen==='alien135'&&t!==atk)for(const w of a.wings240(b))assert(a.buildPts(w)<=L/4)}
if(scen==='breaker'){const g={atk,ships:[{team:atk,unit:{},escaped:true}]};await barrier(g,{count:Math.ceil(L/200),isAI:()=>true,musterUnit(){const u={ships:[{}]};g.ships.push({unit:u,dead:true});return u}});assert(status58(g).won);assert.equal(status58(g).lost,Math.ceil(L/200))}}
assert.equal(bad,0)
