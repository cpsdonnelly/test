import {driveTurn} from '../warpDrive.js'
import {sheetStop,sheetOutcome,sheetSummary} from '../sheetGoals.js'
import {loadGame} from './loadgame.mjs'
import {hunterShift,strike1384} from '../darkness1380.js'
import {fan678,outcome680,field678} from '../fan678.js'
import assert from 'node:assert/strict'
globalThis.bfgBench={};const a=await loadGame('newGame G spend511 rerollOK cmdLd crossesExit recordPursuit bestMoves cloudPreview denseRun travel50 moveRules denseStops blocked blocksLOS makePiece setSheetSun muster fleetOf assignStrikeCommand deployStrikeWing order43 zonesOf ownWreck67 canHit fire turnKey nearestFor ldNow shipPts fallen79 braceLd43 sheva1386 inT crossT'.split(' '))
for(const atk of [0,1])for(const scen of ['fan50102','fan70001','fan70111'])for(const full of scen==='fan50102'?[false,true]:[false]){
 a.newGame();const g=a.G,r=fan678[scen].fan;Object.assign(g,{scen,atk,mode:0,turn:1,auto:true,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(strike1384(r.n,t,atk,full))));if(r.setup.navyCommand){a.assignStrikeCommand();assert.equal(g.fleets[1-atk].total294,full?1490:995)}a.deployStrikeWing();const tau=g.ships.filter(q=>q.team===atk)
 if(r.n===93){
  assert.equal(g.fleets[atk].total294,995);assert.equal(tau.filter(q=>q.cls==='protector').length,3);assert.equal(tau.filter(q=>q.cls==='castellan').length,6);assert.equal(tau.find(q=>q.cls==='emissary').pts,125)
  for(const f of [atk,1-atk])assert.equal(g.units.filter(u=>u.team===f).reduce((n,u)=>n+u.pts,0),g.fleets[f].total294)
  const adm=g.cmd[1-atk],flag=adm.ship
  assert.equal(adm.ld,8);assert.equal(adm.rerolls,2);assert.equal(adm.pts,75);assert.equal(a.shipPts(flag),flag.pts+75);assert.equal(a.fallen79({...flag,dead:true}),75)
  assert(g.surprise1384>=1&&g.surprise1384<=3);assert.equal(a.ldNow(flag),6);g.turn=g.surprise1384+1;assert.equal(a.ldNow(flag),8);g.turn=1
  console.log('Starking, Navy total',g.fleets[1-atk].total294);assert.equal(g.fleets[1-atk].total294,full?1490:995)
  const [m,t]=tau.filter(s=>s.cls==='protector');Object.assign(m,{off:false,x:0,z:0,yaw:0});Object.assign(t,{off:false,x:0,z:-2,hp:0,dead:true,hulk:'drifting'})
  assert(a.ownWreck67(m,t));assert(a.canHit(m,t));assert(a.ownWreck67(m,{...t,hulk:'burning'}));for(const bad of [{off:true},{gone:true},{dead:false},{low:true},{team:1-atk}])assert(!a.ownWreck67(m,{...t,...bad}))
  assert(!a.ownWreck67({...m,team:1-atk},{...t,team:1-atk}));g.phase='shoot';m.unit.tp={key:a.turnKey(),margin:1};await a.fire(m,t);assert(t.firedAt);assert(m.weapons.some(w=>w.fired));console.log('Tau wreck fired on',atk)
  const patrol=g.units.filter(u=>u.patrol1384);assert.equal(patrol.reduce((v,u)=>v+u.pts,0),500);
  const pieces=[];field678(r,kind=>({kind}),(p,x,z)=>pieces.push({...p,x,z}));const belt=pieces.find(t=>t.rectBelt);assert(belt)
  for(const x of [-8.99,0,8.99]){assert(!a.inT(belt,x,2.99));assert(a.inT(belt,x,3.01));assert(a.inT(belt,x,5.99));assert(a.crossT(belt,x,1,x,6));assert(!a.crossT(belt,x,1,x,2.9))}
  for(const q of g.ships.filter(s=>s.depot1384)){const zone=a.zonesOf(q.team,q.unit)[0];assert(q.z>=zone.z0&&q.z<=zone.z1&&q.x>=zone.x0&&q.x<=zone.x1);assert(!a.inT(belt,q.x,q.z,q.base)&&a.inT(belt,q.x,q.z,3))}
  console.log('500 point patrol, belt and depots',atk);
  for(const u of patrol){const b=a.zonesOf(1-atk,u)[0];assert.deepEqual([b.x0,b.x1,b.z0,b.z1],[-2.5,.5,-1.5,1.5])}const ds=g.ships.filter(q=>q.depot1384);assert.equal(ds.length,4);assert(ds.every(q=>q.hp===4&&!q.off&&q.skin79==='supplyDepot'&&q.armor===5&&q.shields===2&&q.turrets===3&&q.weapons[0].range===30&&q.weapons[0].fp===4&&q.weapons[0].arcs.length===4));for(let i=0;i<=4;i++){if(i)ds[i-1].dead=true;assert.equal(outcome680(r,g.ships,atk),i>=3?atk:1-atk)}}
 if(r.n===76)assert(tau[0].tiger1380&&tau[0].speed===25&&tau[1].speed===20)
 if(r.n===77){
  const s=tau[0],e=g.ships.find(q=>q.team!==atk),map=r.setup.huntMap
  const captain=g.cmd[1-atk];assert.equal(captain.ship,e);assert.equal(e.name,'Daedalus');assert.equal(captain.title,'Captain Veliaz');assert.equal(e.ld,9)
  const standby=e.off;e.off=false;const before=a.cmdLd(e);s.order='lock';assert.equal(a.cmdLd(e),before);delete s.order
  assert(a.rerollOK(e.team,e));a.spend511(captain);assert.equal(captain.rerolls,0);assert(!a.rerollOK(e.team,e));assert.equal(g.cmd[atk].rerolls,2);e.off=standby
  const end=()=>sheetStop(r,g,atk,{}),win=()=>sheetOutcome(r,g.ships,atk,3,0,()=>true)
  for(const [x,z,ok] of [[4,-6,true],[6,-4,true],[5,-5,false],[3.98,-6,false],[6,-3.98,false],[-6,-6,false]]){
   assert.equal(a.crossesExit(s,{x,z}),ok);assert(!a.crossesExit(e,{x,z}))
  }
  for(const [x,z] of [[7,-4.5],[4.5,-7]]){
   assert(!a.crossesExit(s,{x,z,pts:[[5,-3], [x,z]] .map(([a,b],i)=>i||x===7?[a,b]:[-b,-a])}))
   assert(a.crossesExit(s,{x,z,pts:[[5,-5],[x,z]]}))
  }
  assert(!end());a.recordPursuit(s,e,'Boarding won');assert(!e.pursuitRaid)
  for(const method of ['Boarding won','Hit & Run']){
   a.recordPursuit(e,s,method);assert(!end());assert.equal(win(),1-atk);assert(sheetSummary(r,g,atk,win(),0,0,null,{}).includes(method))
   s.escaped=true;assert(end());assert.equal(win(),null);delete s.pursuitRaid;assert.equal(win(),atk);delete s.escaped
  }
  s.leftHunt=true;assert(end());assert.equal(win(),null);delete s.leftHunt
  for(const q of [s,e]){q.dead=true;assert(end());assert.equal(win(),1-q.team);delete q.dead}
  for(const fail of [false,true]){
   const m={...s,x:-2,z:2,off:false,unit:{reserve:false}},battle={turn:1,ships:[m,e]},dice=[1,fail?4:3]
   const api={ai:false,board:{width:6,depth:6},speed:2.5,cm:25,ask:async()=>true,point:async()=>[6,-6],roll:()=>dice.shift(),record(){},say(){},marker:q=>({x:q.x,z:q.z}),remove(){},place(){m.off=false}}
   const phase=()=>driveTurn(battle,m,r.setup.drive,api)
   await phase();assert(m.warpHidden&&battle.marker1395);assert.equal(sheetStop(r,battle,atk,{}),false)
   await phase();assert.equal(dice.length,1);battle.turn++;await phase()
   assert(!m.warpHidden&&!m.off&&!m.disengaged);assert.equal(m.warpPenalty,fail);assert.equal(sheetStop(r,battle,atk,{}),false)
   assert.equal(sheetOutcome(r,battle.ships,atk,2,0,()=>true),null)
  }
  await a.setSheetSun(r.setup);assert.equal(g.sun,null)
  const cells=Array(9).fill(0)
  field678(r,a.makePiece,(t,x,z)=>{cells[Math.floor((x+6)/4)+3*Math.floor((z+6)/4)]++;assert.equal(t.denseSlow,10)})
  assert(cells.every(n=>n>=2&&n<=4))
  const fog={kind:'cloud',denseSlow:10,x:0,z:0,a:.5,b:.1,rot:0},stops=[]
  g.terrain=[fog];a.denseStops(g.terrain,s,0,-1,0,1,stops);assert(Math.abs(stops[0]-(.9-s.base)/2)<1e-5)
  for(const ship of [s,e])for(const at of [0,.6,1.9]){
   const q={...ship,x:0,z:0,yaw:0,off:false,moved:false},len=a.moveRules(q).max
   const p={pts:[[0,0],[0,-1],[0,-len]],yaws:[0,0],len,x:0,z:-len,yaw:0}
   g.terrain=[{...fog,z:-at}];const estimate=a.denseRun(q,p,g.terrain,10)
   assert(Math.abs(estimate-Math.min(len,Math.max(len-1,at-.1-q.base)))<.0001)
   const dest=a.cloudPreview(q,{...p,valid:true,x:0,z:-len});assert(Math.abs(dest.z+estimate)<.0001)
   await a.travel50(q,p,0);assert(Math.abs(q.travel43-estimate)<.0001,`${ship.name}: ${q.travel43} vs ${estimate}`)
   assert(Math.abs(-q.z-estimate)<.0001)
  }
  for(const ship of [s,e]){
   const q={...ship,x:0,z:0,yaw:0,off:false,moved:false}
   g.terrain=[fog];const path=a.bestMoves(q).best;assert(path.valid)
   const dest=a.cloudPreview(q,path);await a.travel50(q,path,0)
   assert(Math.hypot(q.x-dest.x,q.z-dest.z)<.0001)
   const blocked=a.cloudPreview({...ship,x:0,z:0,yaw:0},{valid:true,off:true,len:2.5,pts:[[0,0],[0,-2.5]],yaws:[0]});assert(!blocked.off)
  }
  g.terrain=[fog]
  const sight=()=>a.blocked({x:0,z:-1},{x:0,z:1});assert(sight());assert(!a.blocksLOS(fog));delete fog.denseSlow;assert(!sight());g.terrain=[]
  assert.equal(s.unit.pts,240);assert.equal(s.speed,25);[s.x,s.z]=map.tau;[e.x,e.z]=map.marine
  assert(hunterShift(s,e,.5,2,map.half));assert(!hunterShift(s,e,.501,2,map.half));assert.equal(g.cmd[atk].rerolls,2)
 }
 if(r.n===77)assert(!a.order43(tau[0],'aaf')&&tau[0].title.includes('Mantis'))
 console.log(scen,atk,g.ships.length)
}

for(const atk of [0,1])for(const full of [false,true]){
 a.newGame();const g=a.G;Object.assign(g,{scen:'fan50102',atk,mode:0,turn:1,auto:true,build:null,ships:[],units:[],cmd:[null,null],terrain:[]})
 a.muster([0,1].map(t=>a.fleetOf(strike1384(93,t,atk,full,true))));a.assignStrikeCommand()
 const s=g.cmd[atk].ship;assert.equal(s.cls,'protector');assert.equal(g.cmd[atk].rerolls,1);assert.equal(a.shipPts(s),265);assert.equal(g.fleets[atk].total294,995);assert.equal(g.fleets[1-atk].total294,full?1490:995);assert(a.sheva1386(s));assert.equal(a.braceLd43(s),6);s.commandLost79=true;assert(!a.sheva1386(s));assert.equal(a.fallen79(s),75);console.log('boarding wing',atk,full)
}
