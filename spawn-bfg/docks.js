import {reserveSpeed,dockArrival,losesOrbit} from './rules.js'
// BFG:XR 14_scenarios p99, 06_support-assets; src/destroy_docks.py. The 180 x 120 table, in 10cm units.
const HW=9,HD=6;
// Intentionally NOT in missions: the normal deployment and VP victory don't apply.
const spec={name:'DESTROY THE DOCKS',turns:8,limits:{atk:1500,def:750},
 sub:'Pincer 1500 vs 750 reserves (no battleships) + defences.\n8 turns: destroy both stations, dock, four inner\nplatforms and 25% of reserve points.'};

// Scenario defaults, not owner rosters. Support is mustered separately.
function fleet(team,atk){
 const groups=team===atk?(team?
  ['desolator','devastation','carnage','murder','murder','slaughter','slaughter',['idolator','infidel','iconoclast']]:
  ['mars','overlord','dictator','dominator','lunar','lunar',['firestorm','firestorm','firestorm'],['sword','sword','sword']]):
  (team?['devastation','slaughter','carnage','slaughter']:['mars','lunar','dominator',['sword','sword']]);
 return {team,list:team?'incursion':'gothic',cmd:true,adm:{u:0,s:0},units:groups.map(c=>({ships:Array.isArray(c)?c:[c]}))};
}
function error(B,atk,isBB){
 if(B.team===atk)return B.units.length<2?'Docks: split your fleet into at least two units':'';
 if(B.units.some(u=>u.ships.some(isBB)))return 'Docks: no defending battleships';
 return '';
}
// Exact closest partition in points, keeping squadrons intact. Once at setup.
function split(units){
 const total=units.reduce((v,u)=>v+u.pts,0), half=Math.floor(total/2), paths=[[]];
 for(const u of units)for(let j=half;j>=u.pts;j--){
  if(!paths[j]&&paths[j-u.pts])paths[j]=[...paths[j-u.pts],u];
 }
 const left=paths[paths.length-1];
 for(const u of units)u.dockSide=left.includes(u)?-1:1;
 return [paths.length-1,total-paths.length+1];
}
const objectives=['station','dock','inner'];
function report(G){
 let total=0,lost=0,escaped=0,stations=0,dock=0,inner=0;
 for(const s of G.ships){
  if(s.dockCost){total+=s.dockCost;if(s.dead)lost+=s.dockCost;else if(s.disengaged)escaped+=s.dockCost;}
  if(!s.dead)continue;
  if(s.dockRole==='station')stations++;
  if(s.dockRole==='dock')dock++;
  if(s.dockRole==='inner')inner++;
 }
 const need=Math.ceil(total/4),goal=G.dockGoals||{station:2,dock:1,inner:4},won=stations===goal.station&&dock===goal.dock&&inner===goal.inner&&lost>=need;
 return {total,escaped,lost,need,stations,dock,inner,won,line:`Destroyed: stations ${stations}/${goal.station}, dock ${dock}/${goal.dock}, inner ${inner}/${goal.inner}\nReserves: ${lost}/${need} pts destroyed · ${escaped} escaped`};
}
function finish(G,winName){
 const r=report(G),winner=r.won?G.atk:1-G.atk;
 G.result=G.auto?winName(winner)+' WINS':winner?'DEFEAT':'VICTORY';
 G.resultSub=(r.won?'The orbital yards fall':'The defenders hold')+'\n'+r.line;
}
function zone(G,team,u){
 const rect=(x0,x1,z0,z1,yaw)=>({x0,x1,z0,z1,yaw,div:0});
 if(team===G.atk){
  const l=rect(-HW,-HW+1,-HD,HD,-Math.PI/2),r=rect(HW-1,HW,-HD,HD,Math.PI/2);
  return !u?[l,r]:u.dockSide<0?[l]:[r];
 }
 if(u?.dockRole==='reserve')return [rect(-HW,HW,-HD,-HD+1,Math.PI)];
 const edge=u?.dockRole==='outer'?HW:G.dockPlanet.r+G.dockPlanet.well;
 return [rect(-edge,edge,-HD,HD,team?Math.PI:0)];
}
function valid(G,u,spots){
 const P=G.dockPlanet;
 for(const sp of spots){
  const d=Math.hypot(sp.x,sp.z);
  if(d<P.r+sp.s.base)return false;
  if(u.team!==G.atk&&u.dockRole!=='outer'&&u.dockRole!=='reserve'&&d>P.r+P.well)return false;
 }
 return true;
}
function fieldOK(G,P,x,z){
 return Math.abs(x)<=HW-P.a&&Math.abs(z)<=HD-P.b&&
  Math.hypot(x,z)>=G.dockPlanet.r+G.dockPlanet.well+P.a&&
  !G.terrain.some(t=>t.kind==='rocks'&&Math.hypot(x-t.x,z-t.z)<t.a+P.a);
}
async function field(G,a,team){
 const P={kind:'rocks',a:.75,b:.75,rot:0,dims:'15 x 15cm'};
 if(a.isAI(team)){
  // Keep the fields outside the entire well.
  const sign=team===G.atk?1:-1;
  for(const x of [7.7*sign,-7.7*sign])for(const z of [-4.2,4.2]){
   if(fieldOK(G,P,x,z)){a.addPiece(P,x,z);return;}
  }
 }else{
  G.ter.piece=P;G.ter.turn=0;
  const sites=[];
  for(const x of [-7.7,7.7])for(const z of [-4.4,4.4])if(fieldOK(G,P,x,z)){
   sites.push({x,z})
  }
  const clearSites=a.showFieldSites(sites)
  a.say('Place your asteroid field','Tap a gold star or any clear spot beyond the gravity well.');
  await new Promise(resolve=>{G.dockTap=([x,z])=>{
   if(!fieldOK(G,P,x,z)){
    const target=sites.find(p=>Math.hypot(x-p.x,z-p.z)<1.6);
    if(!target){a.say('Not enough room','Tap a gold star outside the gravity well.');return;}
    x=target.x;z=target.z;
   }
   clearSites();
   G.dockTap=null;a.addPiece(P,x,z);resolve();
  }});
  G.ter.piece=null;G.ter.turn=-1;
 }
}
// Start from the gun platform for its renderer, base, armour and immobility;
// replace the profile before any ship is placed, including the loaded S4 deck.
function station(s,isDock){
 const arcs=['front','right','rear','left'];
 s.title=isDock?'Orbital Dock':'Space Station';s.hp=s.maxHp=isDock?6:8;
 s.escort=false;s.dockStation=true;s.pts=isDock?90:150;
 // Derive these from the LIVE critical list so queued damage never changes
 // this round's defences, and repairs restore both without bookkeeping.
 Object.defineProperties(s,{
  shields:{enumerable:true,configurable:true,get(){return this.crit.reactor48?1:2;}},
  turrets:{enumerable:true,configurable:true,get(){return this.crit.reactor48?2:isDock?3:4;}}
 });
 s.weapons=[{name:'Macrobatteries',arcs,mount:'battery48',range:isDock?30:60,fp:isDock?4:12},
  {name:'Launch bays',bays:4,mount:'bay48',arc:'front',loaded:true}];
 if(!isDock)s.weapons.push({name:'Lances',arcs,mount:'lance48',range:30,lance:3});
}
// Appendix 3 p62, high orbit defences starting on at least 3 hits.
const repairs={lance48:'station lances',battery48:'main batteries',bay48:'ordnance bays',reactor48:'reactors',orbit48:'orbit'};
function crit(s,v,roll){
 const hit=(k,name,extra=0)=>{s.crit[k]=(s.crit[k]||0)+1;return {name,extra}};
 if(v<=3&&(s.dockRole==='station'||s.weapons.some(w=>w.mount==='lance48')))return hit('lance48','LANCES DAMAGED');
 if(v<=4)return hit('battery48','BATTERIES DAMAGED');
 if(v===5)return hit('bay48','BAYS DAMAGED');
 if(v===6)return hit('reactor48','REACTORS DAMAGED',1);
 if(v===7)return hit('fire','FIRE!');
 if(v<=9)return hit('orbit48','ORBIT LOST',1);
 if(v===10&&!s.shieldsGone){s.shieldsGone=true;return {name:'SHIELDS COLLAPSE',extra:0}}
 if(v<=11)return {name:'HULL BREACH',extra:Math.ceil(roll()/2)};
 return {name:'BULKHEAD COLLAPSE',extra:roll()};
}
async function assets(G,a,D){
 const add=(role,cls,name,second)=>{
  const built=!['wplat','lplat','otorp','dmon','sysesc'].includes(cls);if(cls==='nest494')name='Infested '+name;
  const ships=[[cls,name]];if(second)ships.push([cls,second]);
  const u=a.musterUnit(built?{list:a.list}:{},D,{ships,name});u.reserve=true;u.dockRole=role;
  for(const s of u.ships){
   s.dockRole=role;s.dockTarget=objectives.includes(role);if(s.faction!=='tau')s.faction='support';
   if(!built&&(role==='station'||role==='dock'))station(s,role==='dock');
  }
  u.pts=u.ships.reduce((n,s)=>n+s.pts,0);
 };
 const own=a.own,hull=c=>/^(station|dock)504$/.test(c)?'wplat':c,guns=own.platforms,mine=guns[0]==='wplat';
 if(own.dock)add('dock',hull(own.dock),'Orbital Dock');
 if(own.station)for(const name of ['Station Vigil','Station Hope'])add('station',hull(own.station),name);
 G.dockGoals={station:own.station?2:0,dock:own.dock?1:0,inner:guns.length?4:0};
 const auto=!guns.length||a.isAI(D)||await a.ask({title:'Choose your eight platforms',body:'Four inner targets, four outer guards.\n'+(mine?'Take two batteries, a laser and a torpedo platform':'Take two railguns, an ion cannon and a launch bay')+' in each ring, or select each individually.',yes:'BALANCED',no:'CUSTOM'});
 if(guns.length)for(const group of ['outer','inner'])for(let i=0;i<4;i++){
  const label=(group==='inner'?'Inner ':'Outer ')+(i+1);
  const choice=auto?[true,true,false,'alt'][i]:await a.ask({title:label+' · choose one',body:mine?'All round: FP6 batteries or 1 lance at 60 cm,\nor strength 6 torpedoes.':'Waystation, all round: FP3 railguns at 45 cm, 1 ion cannon at 30 cm,\nor 1 launch bay.',yes:mine?'BATTERY':'RAILGUNS',no:mine?'LASER':'ION',alt:mine?'TORPEDO':'BAY'});
  const k=choice===true?0:choice===false?1:2;add(group,guns[k],label+(mine?[' Battery',' Laser',' Torps']:[' Railguns',' Ion',' Bay'])[k]);
 }
 const picket=a.systemShips?.(D,100),patrol=picket?.unit;
 if(patrol){patrol.reserve=true;patrol.dockRole='escort';for(const s of patrol.ships)s.dockRole='escort'}
 else if(!picket?.none){add('monitor','dmon','Monitor Ash');add('escort','sysesc','Picket Dawn','Picket Dusk')}
}
// Few deterministic candidates instead of searching the full table per platform.
function position(G,a,u,i){
 const zone0=zone(G,u.team,u)[0],role=u.dockRole;
 if(role&&role!=='reserve'){
  const ring={station:1.3,dock:1.3,inner:2.2,outer:7.3,monitor:3.4,escort:3.4};
  const angle={station:2*Math.PI*i/3,dock:0,inner:(i+.5)*Math.PI/2,outer:[.49,Math.PI-.49,Math.PI+.49,-.49][i],monitor:0,escort:Math.PI}[role];
  const r=ring[role],spot=a.layout(u,[r*Math.cos(angle),r*Math.sin(angle)]);
  if(spot.ok)return spot;
 }
 // Arrive at the long edge, stacked from the centre as in scenarios.place_arrival_at.
 if(role==='reserve'){
  for(let k=0;k<15;k++){
   const L=a.layout(u,[Math.ceil(k/2)*(k%2?-.8:.8),-HD]);
   if(L.ok)return L;
  }
 }
 let best=null,score=Infinity;
 for(let x=zone0.x0+.2;x<=zone0.x1-.19;x+=.3)for(let z=zone0.z0+.2;z<=zone0.z1-.19;z+=.3){
  const L=a.layout(u,[x,z]);if(!L.ok)continue;
  const v=role==='reserve'?10*(z+HD)+Math.abs(x):role?Math.hypot(x,z):Math.abs(z+2.3)+Math.abs(Math.abs(x)-HW+.65)*.35;
  if(v<score){score=v;best=L;}
 }
 return best;
}
async function deploy(G,a,units,label,hint){
 if(!units.length)return;
 const D=G.dep;D.step='place';D.turn=units[0].team;
 for(const u of units)u.reserve=false;
 const next=()=>units.find(u=>!u.placed);
 while(next()){
  const u=next();D.pick=u;
  if(a.isAI(D.turn)){
   const i=units.filter(v=>v.placed&&(v.dockRole===u.dockRole||u.dockRole==='station'&&v.dockRole==='dock')).length;
   const L=position(G,a,u,i);
   if(L)a.placeUnit(u,L);
   else a.aiPlace([u],u.team);
  }else{
   a.say(label,hint);
   await new Promise(resolve=>{D.wait=resolve});D.wait=null;
  }
  await a.sleep(.45);
 }
 D.step='roll';D.turn=-1;D.pick=null;
}
function firstRoll(roll,atk){
 let x,y;
 do{x=roll()+roll();y=roll()}while(x===y);
 return atk?[y,x]:[x,y];
}
async function setup(G,a){
 const A=G.atk,D=1-A;
 G.phase='deploy';G.dep={step:'roll',turn:-1,pick:null};
 G.terrain=[];G.effects={flares:0,bursts:0};G.ter={step:'rolling',zone:3,turn:-1};
 await a.rollSun();
 G.dockPlanet=a.addPiece({...a.makePiece('planet','large'),r:.8,well:3},0,0);
 await field(G,a,A);await field(G,a,D);G.ter=null;
 for(const u of G.units){
  u.reserve=true;
  if(u.team===D){u.dockRole='reserve';for(const s of u.ships)s.dockCost=a.shipPts(s);}
 }
 const attackers=G.units.filter(u=>u.team===A),points=split(attackers);
 if(G.cmd[D])G.cmd[D].rerolls++;else{const lead=G.ships.find(s=>s.team===D&&!s.escort)||G.ships.find(s=>s.team===D);if(lead)G.cmd[D]={ship:lead,title:'Dock command',ld:lead.ld,rerolls:1,pts:0}}
 await assets(G,a,D);
 const group=(...keys)=>G.units.filter(u=>keys.includes(u.dockRole));
 await deploy(G,a,group('dock','station'),'Dock and stations','Inside the gravity well, clear of the planet.');
 await deploy(G,a,group('outer'),'Outer platforms','Anywhere clear of the planet and the asteroid fields.');
 await deploy(G,a,attackers,`Pincer · ${points[0]} / ${points[1]} pts`,'Tap the highlighted short edge. Each unit has an assigned side.');
 await deploy(G,a,group('inner','escort','monitor'),'Inner defences','Inside the gravity well. The rest of your fleet arrives from the long edge.');
 // Offer an automatic mine ring or the defender's choice of eight sites.
 const ring=a.isAI(D)||await a.ask({title:'Eight orbital mines',body:'Place an automatic ring, or pick eight spots inside the gravity well.',yes:'RING',no:'CUSTOM'});
 const clear=(x,z)=>Math.hypot(x,z)>=G.dockPlanet.r+.05&&Math.hypot(x,z)<=G.dockPlanet.r+G.dockPlanet.well&&
  Math.abs(z)<=HD-.05&&Math.abs(x)<=HW-.05&&!G.ships.some(s=>!s.off&&Math.hypot(s.x-x,s.z-z)<s.base+.07)&&
  !(G.mines||[]).some(m=>Math.hypot(m.x-x,m.z-z)<.12);
 if(!ring){
  let n=8;
  const hint=()=>a.say(`Place ${n} orbital mine${n===1?'':'s'}`,'Tap inside the gravity well, clear of the planet, ships and mines.');hint();
  await new Promise(resolve=>{G.dockTap=([x,z])=>{
   if(!clear(x,z)){hint();return;}
   a.orbitalMine(D,x,z,a.own.mine,true);
   if(--n)hint();else{G.dockTap=null;resolve();}
  }});
 }else for(let i=0;i<8;i++)for(let k=0;k<32;k++){
  const angle=(i+.5+k%8/8)*Math.PI/4,r=2+.4*Math.floor(k/8),x=r*Math.cos(angle),z=r*Math.sin(angle);
  if(!clear(x,z))continue;
  a.orbitalMine(D,x,z,a.own.mine,true);break;
 }
 const [x,y]=firstRoll(a.d6,A);G.first=+(y>x);
 a.say('Attackers roll 2D6, defenders 1D6',`${a.winName(0)} ${x} · ${a.winName(1)} ${y}`);await a.sleep(1.3);
 if(!a.isAI(G.first))G.first=await a.ask({title:'You win the roll',body:'Move first or let your opponent commit?',yes:'FIRST',no:'SECOND'})?0:1;
 G.dep=null;
}
function need(u){
 return dockArrival(reserveSpeed(u.ships),u.dockFails||0);
}
async function reinforce(G,team,a){
 if(team===G.atk||G.dockRolled===G.turn)return;
 G.dockRolled=G.turn;
 const rolls=[];
 for(const s of G.ships)if(losesOrbit(s)&&s.team===team&&!s.dead&&!s.off&&s.crit.orbit48){
  const planets=G.dockPlanet?[G.dockPlanet]:a.planets||[];
  const range=p=>Math.hypot(s.x-(p.x??0),s.z-(p.z??0));
  const p=planets.reduce((t,q)=>!t||range(q)<range(t)?q:t,null);
  if(!p)continue; // No marker: never invent a collision at table centre.
  const d=range(p),drift=a.d6(),edge=p.r+s.base,crash=d<=edge+drift/10+1e-6;
  const k=d>0?Math.min(1,Math.max(edge,d-drift/10)/d):0;
  s.x=(p.x??0)+(s.x-(p.x??0))*k;s.z=(p.z??0)+(s.z-(p.z??0))*k;
  if(crash){const dmg=s.hp;a.hullLoss(s,dmg);await a.afterDamage(s,s,{dmg},false)}
  a.say(s.name+' · orbit lost',crash?'Planet impact · orbit lost':`Falls ${drift}cm toward the planet`);
  await a.sleep(.8);
 }
 if(G.scen!=='docks')return;
 for(const u of G.units)if(u.reserve&&u.dockRole==='reserve'){
  const n=need(u),v=a.arrival426?await a.arrival426([u],n,team):a.d6();
  if(v<n){u.dockFails=(u.dockFails||0)+1;rolls.push(`${u.name} ${v}/${n}+`);continue;}
  if(a.edgeReserve23&&!a.isAI(team)){
   if(await a.edgeReserve23(u)){rolls.push(`${u.name} ${v} joins`);continue}
   rolls.push(`${u.name}: edge blocked`);u.dockFails=(u.dockFails||0)+1;continue
  }
  const L=position(G,a,u,0);
  if(!L){rolls.push(`${u.name}: edge blocked`);u.dockFails=(u.dockFails||0)+1;continue;}
  a.placeUnit(u,L);u.reserve=false;rolls.push(`${u.name} ${v} joins`);
 }
 if(rolls.length){a.say('Reinforcement rolls',rolls.join(' · '));await a.sleep(1.2);}
}
export const dock={station,crit,repairs,spec,fleet,error,split,zone,valid,fieldOK,setup,firstRoll,need,reinforce,report,finish};
