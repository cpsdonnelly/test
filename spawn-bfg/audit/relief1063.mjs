import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {enter71,call71} from '../contacts.js'
globalThis.bfgBench={};const a=await loadGame('G newGame muster fleetOf force1062 annualHelp1062 annualWorld1062 layout placeUnit assaults LO over alive'.split(' '))
for(const atk of [0,1])for(const cls of ['hunter','smstrike','smbarge']){
 a.newGame();const g=Object.assign(a.G,{scen:'fan60216',idea1062:1,turn:1,atk,actor:atk,phase:'move',auto:true,help1062:{cls,n:cls==='hunter'?6:1}});a.muster([0,1].map(t=>a.fleetOf(a.force1062(t))));a.annualHelp1062();const c=g.contacts71[atk][0],u=c.group[0];const opt={random:()=>.25,showContact:()=>({}),moveContact(){},clearContact(){},say(){},d6:()=>6,isAI:()=>true,layout:a.layout,placeUnit:a.placeUnit}
 await call71(g,atk,opt.say,opt);assert(c.p);assert(Math.abs(c.p.x)===9||Math.abs(c.p.z)===6);for(g.turn=2;g.turn<8&&u.reserve;g.turn++)await enter71(g,atk,opt);assert(!u.reserve&&u.ships.every(a.alive),cls+' failed entry');console.log('relief',atk,cls,u.ships.length)
}
for(const atk of [0,1]){a.newGame();const g=Object.assign(a.G,{scen:'fan60216',idea1062:4,turn:1,atk,actor:atk,phase:'shoot',auto:true});a.muster([0,1].map(t=>a.fleetOf(a.force1062(t))));a.annualWorld1062();await a.assaults(atk);assert.equal(g.ap,0);const t=g.ships.find(s=>s.transport);t.low=true;t.x=a.LO.x1-1.9;await a.assaults(1-atk);assert.equal(g.ap,2);console.log('reverse',atk,g.ap)}
