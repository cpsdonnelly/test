/* Hold the Line: the printed tables, the growing edges, the Inquisition's ships, the arrivals and the score. */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {arrivalsFor,defendZone,entryZones,holdLine,reachOf,spent} from '../holdLine.js'
const all=()=>true,pick=(n,t,has=all)=>arrivalsFor(n,t,has).map(([k,c])=>c+k).join('/')
assert.deepEqual([2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,30].map(t=>pick(true,t)),['1dirge','1dirge','1esc','1esc','1lc/2esc','1lc/2esc','3esc','3esc','1lc/1cr','1lc/1cr','1cr','2cr','2cr','1bb','1bb','1bb'])
assert.deepEqual([2,4,5,6,7,9,10,11,12,13,14,15,40].map(t=>pick(false,t)),['1craft','1craft','1esc','1esc','2esc','2esc','3esc/1cr','1cr','2cr/1hc','2cr/1hc','1gc/1hc','1bb','1bb'])
assert.equal(pick(false,15,k=>k!=='bb'),'1gc/1hc');assert.equal(pick(false,14,k=>k==='cr'),'2cr','the next lowest row')
assert.deepEqual([1,2,5,10,30].map(reachOf),[0,1,4,9,9])
for(const left of [true,false]){
 const D=defendZone(left,9,6);assert.equal(D.x1-D.x0,6);assert.equal(Math.min(D.x0+9,9-D.x1),3,'30cm from its own edge')
 assert.equal(entryZones(left,1,9,6).length,1);const late=entryZones(left,20,9,6);assert.equal(late.length,3)
 for(const Z of late)assert(left?Z.x1>0&&Z.x0>=0:Z.x0<0&&Z.x1<=0,'the attackers keep to their half')
}
globalThis.bfgBench={}
const a=await loadGame('G newGame defaultBuild buildPts buildWhy fleetOf muster seatInquisition zonesOf rollArrivals vp shipPts command CLASSES LISTS holding'.split(' '))
for(const atk of [0,1])for(const foe of ['harvest','incursion','greentide','corsair']){
 a.newGame();const g=a.G,d=1-atk;Object.assign(g,{scen:'fan80101',atk,auto:true,build:{lists:[]},terrain:[],turn:1,phase:'enemy'})
 assert(a.holding())
 const b=[];b[atk]=a.defaultBuild(atk,foe);b[d]=a.defaultBuild(d,'gothic')
 assert.equal(b[atk].units.length,0);assert(!a.buildWhy(b[atk]));assert(!a.buildWhy(b[d]),a.buildWhy(b[d]));assert(a.buildPts(b[d])<=1500&&a.buildPts(b[d])>1200)
 assert(!a.buildWhy({...b[atk],cmd:true}),'the builder may leave a commander behind');assert(a.buildWhy({...b[atk],list:'hivefleet'}))
 const imp={team:d,list:'gothic',cmd:true,adm:{u:0,s:0},units:[{ships:['lunar']},{ships:['gothic']},{ships:['blackShip9']},{ships:['deathwatch14']}]}
 assert(!a.buildWhy(imp),a.buildWhy(imp))
 assert.match(a.buildWhy({...imp,units:[...imp.units,{ships:['blackShip9']}]}),/0-1/);assert.match(a.buildWhy({...imp,adm:{u:2,s:0}}),/commander/)
 assert(a.buildWhy({...imp,list:'corsair',units:[{ships:['deathwatch14']}],cmd:false,adm:null}),'only an Imperial fleet has them')
 b[d]=imp;a.muster(b.map(q=>a.fleetOf(q)));await a.seatInquisition(b)
 const black=g.ships.find(s=>s.cls==='blackShip9'),watch=g.ships.find(s=>s.cls==='deathwatch14'),navy=g.ships.find(s=>s.cls==='gothic')
 assert.equal(watch.cmd.title,'Inquisitor Marek');assert.equal(watch.ld,10);assert.equal(watch.pts,175+watch.cmd.pts);assert.equal(watch.ups.length,2)
 assert.equal(black.wingCmd255,watch.cmd);assert(!navy.wingCmd255);assert.equal(black.pts,270);assert(await a.command(black,'ALL AHEAD FULL'))
 for(const [i,s] of g.ships.entries())Object.assign(s,{x:3+i%3,z:i-3,off:false})
 let seen=0;for(g.turn=1;g.turn<=16;g.turn++){await a.rollArrivals();const n=g.ships.filter(s=>s.team===atk).length;assert(n>=seen);seen=n}
 const came=g.ships.filter(s=>s.team===atk);assert(came.length>10);assert(came.every(s=>s.off||Math.abs(s.x)<=9&&Math.abs(s.z)<=6))
 const lead=came.filter(s=>s.cmd);assert(lead.length<=1);if(foe==='harvest')assert.equal(lead[0].cmd.title,'Sepulchre')
 if(foe==='incursion'&&lead[0])assert(lead[0].ups.includes('khorne')&&lead[0].ups.includes('tzeentch')&&lead[0].cmd.rerolls===1)
 assert.equal(a.vp(atk),0);const big=came.find(s=>!s.escort),was=a.vp(d);big.dead=true;assert(a.vp(d)>was)
 const now=a.vp(d);navy.disengaged=navy.off=true;assert.equal(a.vp(d),now-a.shipPts(navy),'a ship that leaves costs its worth')
 console.log(atk,foe,came.length,'arrived')
}
assert.equal(holdLine.goal,2000);assert.equal(spent([],0,()=>1),0)
console.log('hold the line holds');process.exit(0)
