import {loadGame} from './loadgame.mjs'
import {strike1384,barrage1385} from '../darkness1380.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G muster fleetOf fleet895 fleet731 shipPts goods705 dark703 fleet967 braceLd43 cmdLd bayN boardMods rerollOK'.split(' '))
for(const atk of [0,1])for(const [scen,make,c,ld,r] of [['fan40011',a.dark703,'protector',9,1],['fan70001',t=>strike1384(76,t,atk),'protector',9,1],['fan30031',a.fleet967,'protector',8,1],['fan70111',t=>strike1384(77,t,atk),'emissary',8,2],['fan60004',t=>barrage1385(t,atk),'emissary',8,1],['fan40016',a.goods705,'castellan',8,1]]){
 a.newGame();const g=a.G;Object.assign(g,{scen,atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(make(t))));for(const q of g.ships)q.off=false
 const tau=g.ships.filter(q=>q.team===atk),s=tau.find(q=>q.cmd),cmd=s.wingCmd255||g.cmd[atk];assert.equal(s.cls,c);assert.equal(s.ld,ld);assert.equal(cmd.rerolls,r);assert.equal(cmd.ship,s)
 if(ld===9){assert.equal(s.speed,25);assert(s.ups.includes('elite'));assert.equal(s.weapons.find(w=>w.torp).torp,5)}
 if(scen==='fan70001')for(const [i,p] of tau.slice(0,2).entries()){
  assert.equal(p.skin79,i?'revivalProtector':'ryzonProtector');assert.equal(p.weapons[0].fp,i?4:6);assert.equal(p.weapons.find(w=>w.torp).torp,i?4:5)
  assert.equal(a.bayN(p),2-i);p.crit.port=1;assert.equal(a.bayN(p),2-i);p.crit.dorsal=1;assert.equal(a.bayN(p),0);p.crit.port=p.crit.dorsal=0;assert.equal(a.bayN(p),2-i)
 }
 if(scen==='fan70001'){assert.equal(tau[1].wingCmd255.ship,tau[1]);assert.equal(tau[1].speed,20)}
 if(scen==='fan60004')assert.equal(s,tau.filter(q=>q.cls==='emissary')[2])
 if(scen==='fan30031'){tau[3].ecf967=true;s.taska967=true;assert.equal(a.rerollOK(atk,tau[3]),false)}
 if(scen==='fan40016'){const d=g.ships.find(q=>q.team!==atk),mod=()=>a.boardMods(tau[1],d,[tau[1],s],2,2).ma;assert.equal(a.braceLd43(tau[1]),a.cmdLd(tau[1])-2);const m=mod();s.commandLost79=true;assert.equal(mod(),m-1);assert.equal(a.braceLd43(tau[1]),a.cmdLd(tau[1]))}
 console.log(scen,atk,s.name,'passed')
}

for(const atk of [0,1])for(const chapter of [false,true]){
 a.newGame();const g=Object.assign(a.G,{scen:chapter?'fan70511':'fan10077',atk,mode:0,turn:1,phase:'enemy',auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(chapter?a.fleet731(t):a.fleet895(t))))
 const [m,l]=g.ships.filter(q=>q.team===atk&&q.cls==='emissary');assert(m.advancedMissiles);assert.equal(m.ld,8);assert.equal(m.unit.pts,a.shipPts(m))
 if(chapter){assert.equal(m.hunter1389,'N');assert(!m.ambushStart);assert(!m.wingCmd255)}
 else {assert(l.warpDrive);assert.equal(m.ambushStart,1);assert(!l.ambushStart);assert.equal(m.unit.pts,220);assert.equal(l.unit.pts,240);assert.equal(m.wingCmd255.rerolls,1);assert.equal(l.wingCmd255.rerolls,2);m.wingCmd255.rerolls--;assert.equal(l.wingCmd255.rerolls,2)}
 console.log('Marauder captain',g.scen,atk,'passed')
}
