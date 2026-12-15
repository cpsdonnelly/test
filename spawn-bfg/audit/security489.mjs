import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('G newGame defenceShop defenceOptions'.split(' '));a.newGame();let n=0
for(const list of ['kororvesh','merchantfleet'])for(const team of [0,1]){Object.assign(a.G,{scen:'assault',atk:1-team,defPts:50,ships:[],units:[],auto:true,fleets:[{list},{list}]});await a.defenceShop();const s=a.G.ships[0];assert.equal(s.cls,'security489');assert.equal(s.hp,4);assert.equal(s.weapons[1].arcs.length,4);n++}console.log(n)
const {dock}=await import('../docks.js');const s=a.G.ships[0];s.x=2;s.z=0;s.off=false;s.crit.orbit48=1;a.G.turn=2;const args={planets:[{r:.5,x:0,z:0}],say(){},sleep(){},d6:()=>6,hullLoss(t,n){t.hp-=n},afterDamage(){}};for(const x of [1.4,.8,0]){await dock.reinforce(a.G,s.team,args);await dock.reinforce(a.G,s.team,args);if(x)assert(Math.abs(s.x-x)<.001);else assert.equal(s.hp,0);a.G.turn++}console.log('two falls then impact')
