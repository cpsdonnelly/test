// XR 14_scenarios, rearguard (p97), tournament games pp117-122.
// All zones at XR's printed sizes on the 180 x 120 cm table (HW 9, HD 6 meters).
const even={atk:1000,def:1000}, raid={atk:500,def:1000};
export const missions={
 navigate:{name:'NAVIGATE THE STORM',turns:0,limits:{atk:750,def:1000},atkDeploy:true,sub:'16 rifts · use marked exit.\nSave 5 cargo + 25% fleet vs 8 kills + 50% VP.'},
 domination:{name:'DOMINATION',turns:0,limits:even,atkDeploy:true,atkFirst:true,
 sub:'1000 each. Roll one of six maps. Attacker first.\nEnd within 15cm of a beacon without enemies for +1.\nFirst to 10 or fleet gone. Most beacons scored wins.'},
 storm:{name:'WARP STORM',turns:0,limits:even,atkDeploy:true,atkFirst:true,
 sub:'1000 each in deep space. Attacker deploys and moves first.\nSplit capitals and escort groups evenly across opposite corners.\nFight until one fleet is gone. Fleeing ships test Ld or count as destroyed.'},
 convoy:{name:'CONVOY',turns:0,limits:even,defFirst:true,defMoves:true,
 sub:'Tournament · 1000 each. Defender gets 1 freighter per 100 pts or part.\nWarships deploy first, then raiders, then freight. Defender moves first.\nExit across enemy long edge: +100 VP. Lost: +50 to raiders.\nEnds when all cargo is gone.'},
 clashline:{name:'CONFRONTATION',turns:0,limits:even,atkDeploy:true,atkFirst:true,
 sub:'1000 points each. Attacker deploys the whole fleet first and moves first.\nStart within 30 cm of your long edge. Fight to destruction or withdrawal.\nHighest victory points wins.'},
 ambush:{name:'AMBUSH',turns:0,limits:raid,defFirst:true,atkFirst:true,
 sub:'500 raiders surround 1000 defenders. Raiders move first.\nDefenders start unloaded. No orders or disengage tests on turn one.\nFight to destruction or withdrawal. Highest victory points wins.'},
 rear:{name:'REARGUARD ATTACK',turns:8,limits:raid,defFirst:true,atkFirst:true,
 sub:'500 raiders strike first against 1000 defenders at −1 Ld for D6 turns.\nLast units (at least 25% by cost) reinforce from the right edge.\nCall reserves on any turn. Most VP after eight turns wins.'},
 spaceport:{name:'SPACE ASSAULT',turns:0,limits:{atk:1000,def:850},defFirst:true,atkFirst:true,
 sub:'1000 each. Station costs 150. Keep 30 per extra platform.\nDefender deploys first. Attacker moves first.\nStation destroyed: +250 attacker VP. Otherwise +250 defender VP.'},
 rescue:{name:'RESCUE',turns:0,limits:even,defFirst:true,defMoves:true,
 sub:'1000 each. Defenders act first. Save the lone flagship at centre.\nNo flagship orders on turn one. It can only flee over its home short edge.\nDestroyed or wrong exit: double its value to the enemy. Most VP wins.'}
};
const HW=9,HD=6;
export function missionZones(key,team,def){
 const edge=(a,b)=>[{x0:-HW,x1:HW,z0:team?a-HD:HD-b,z1:team?b-HD:HD-a,yaw:team?Math.PI:0,div:0}];
 const lateral=(right,a,b,z=HD)=>({x0:right?HW-b:a-HW,x1:right?HW-a:b-HW,z0:-z,z1:z,yaw:right?Math.PI/2:-Math.PI/2,div:0});
 if(key==='navigate')return [team===def?{x0:-HW+2,x1:0,z0:0,z1:HD,yaw:-2.15,div:0}:{x0:0,x1:HW-2,z0:-HD+1,z1:0,yaw:1,div:0}];
 if(key==='spaceport')return edge(0,3);
 if(key==='storm')return [-1,1].map((a,i)=>{
   const b=team===def?a:-a;
   return {x0:a<0?-HW:HW-3,x1:a<0?-HW+3:HW,z0:b<0?-HD:HD-3,z1:b<0?-HD+3:HD,yaw:Math.atan2(a,b),div:i+1};
 });
 if(key==='convoy')return team===def?edge(0,3):edge(1.5,4.5);
 if(key==='clashline')return edge(0,3);
 if(key==='rescue')return [lateral(!!team,0,3)];
 if(key==='rear'&&team===def)return [lateral(true,6,2*HW,HD-3)];
 if(key==='ambush'&&team!==def)return [...edge(0,3),...edge(2*HD-3,2*HD).map(z=>({...z,yaw:team?0:Math.PI})),lateral(true,0,3),lateral(false,0,3)];
}
export function prepMission(G,def,place){
 const line=G.units.filter(u=>u.team===def&&!u.orbit507);
 if(G.scen==='rear'){
   let outstanding=line.reduce((n,u)=>n+u.pts,0)/4;
   for(const u of line.reverse()){if(outstanding<=0)break;u.reserve=true; outstanding-=u.pts;}
 }
 if(G.scen==='ambush')for(const u of line)for(const s of u.ships)for(const w of s.weapons)if(w.torp||w.bays)w.loaded=false;
 if(G.scen==='rescue'){
   const s=G.ships.find(q=>q.team===def&&q.cmd);
   if(s){s.rescue=true;place(s.unit,{spots:[{s,x:0,z:0}],yaw:def?-Math.PI/2:Math.PI/2});}
 }
}
export function addFreight(fleets,def,pts,names){
 const list=[...names,'Bright Oath','Sanctuary','Gethsemane','Jade Crown'].slice(0,Math.ceil(pts/100));
 let i=0;
 while(list.length){const ships=list.splice(0,list.length>5?Math.ceil(list.length/2):list.length).map(n=>['transport',n]);
 fleets[def].units.push({name:'Convoy '+(++i),ships});}
 return fleets;
}
export function cargoReport(G){
 let saved=0,lost=0,live=0;
 let capacity=0;for(const s of G.ships)if(s.transport){if(s.escaped&&!s.noCredit501)capacity+=s.transport*(!s.escort&&s.hp<=s.maxHp/2?.5:1);if(s.unit?.late372)live++;else if(s.escaped){if(!s.noCredit501)saved++}else if(s.dead||s.disengaged||s.off)lost++;else live++;}
 return {saved,lost,live,capacity:Math.floor(capacity),line:`Cargo: ${saved} through (+${100*saved}) · ${lost} lost (+${50*lost})`};
}
// XR p125–126: the 180x120 diagrams at their printed size. Capture radius 15cm.
export function charter67(n){
 const top=[[-9,-6,9,-3]],left=[[-9,-6,-4.5,6]];
 const [zones,spots]=[
 [top,[[-6,0],[0,0],[6,0]]],
 [[[-9,-6,3,-3]],[[6,-3],[0,0],[-6,3]]],
 [[[-9,3,-4.5,6],[-9,1.5,-6,3]],[[-6,-3],[0,-3],[0,3],[6,3]]],
 [top,[[-4.5,0],[4.5,0],[0,-1.5],[0,1.5]]],
 [left,[[0,-3],[3,-3],[-3,3],[0,3]]],
 [left,[[0,-4.5],[0,0],[0,4.5]]]
 ][n-1];
 return {n,points:[0,0],last:[0,0],spots:spots.map(([x,z])=>({x,z})),zones:[1,-1].map(k=>zones.map(([a,b,c,d])=>({x0:k===1?a:-c,x1:k===1?c:-a,z0:k===1?b:-d,z1:k===1?d:-b,yaw:n>=5?-k*Math.PI/2:n===3?(k===1?0:Math.PI):k===1?Math.PI:0,div:0})))};
}
export function claim67(p,ships,frame){
 let mask=0;
 for(let i=0;i<ships.length&&mask!==3;i++){
  const s=ships[i],j=i*5;if(!s)continue;
  if(frame?((frame[j+4]&13)!==9):s.dead||s.off||s.low||s.spectral66)continue;
  const dx=(frame?frame[j]:s.x)-p.x,dz=(frame?frame[j+1]:s.z)-p.z;
  if(dx*dx+dz*dz<=2.250001)mask|=1<<s.team;
 }
 return mask;
}
export function score67(g,team){
 const m=g.relay67;if(!m||m.last[team]===g.turn)return 0;
 m.last[team]=g.turn;
 const v=m.spots.filter(p=>claim67(p,g.ships)===(1<<team)).length;
 m.points[team]+=v;return v;
}
export function pull67(g,s,x,z){
 let best=-Infinity;
 for(const p of g.relay67.spots){
  const d=Math.hypot(p.x-x,p.z-z),near=g.ships.some(q=>q!==s&&!q.off&&!q.dead&&q.team===s.team&&Math.hypot(p.x-q.x,p.z-q.z)<=1.5);
  const foe=claim67(p,g.ships)&(1<<(1-s.team));
  best=Math.max(best,(d<=1.500001?(foe?12:21):0)-Math.min(6,d)*4-(near?14:0));
 }
 return best;
}

// Which edge the actual final segment crossed, even if its end is past a corner.
export function missionExit(s,p){
 const axis=s.runDir||s.rescue?'x':'z',other=s.runDir||s.rescue?'z':'x',limit=s.runDir||s.rescue?6:4;
 const side=s.runDir?s.runDir:s.rescue?(s.team?1:-1):(s.team?1:-1);
 if(p[axis]*side<=limit)return false;
 const a=p.pts?.[p.pts.length-2];if(!a)return true;
 const x=a[axis]??a[axis==='x'?0:1],z=a[other]??a[other==='x'?0:1];
 if(!Number.isFinite(x+z))return true;
 return Math.abs(z+(p[other]-z)*(limit*side-x)/(p[axis]-x))<=10-limit;
}

// Test that the partial assignment can still reach the closest feasible split.
// Capital squadrons deploy intact. A whole escort group counts just once.
export function divides63(G,u,div){
 let total=0,placed=0,possible=new Set([0]),free=new Set([0]);
 for(const q of G.units){
  if(q.team!==u.team||!!q.escort!==!!u.escort||q.reserve)continue;
  const n=q.escort?1:q.ships.length;total+=n;
  for(const v of [...possible])possible.add(v+n);
  if(q===u||q.placed){if((q===u?div:q.div)===1)placed+=n;}
  else for(const v of [...free])free.add(v+n);
 }
 const diff=n=>Math.abs(2*n-total),best=Math.min(...[...possible].map(diff));
 return [...free].some(n=>diff(placed+n)===best);
}
export function return63(G,ld,d6,report){
 if(G.storm63)return;
 const log=G.storm63=[];
 for(const u of G.units){
  const left=u.ships.filter(s=>s.disengaged&&!s.dead);
  if(!left.length)continue;
  for(const group of u.escort?[left]:left.map(s=>[s])){
   const target=Math.max(...group.map(ld)),roll=d6()+d6(),lost=roll>target;
   if(lost)for(const s of group){s.disengaged=false;s.dead=true;s.hp=0;s.warpDeath63=true;}
   const name=u.escort?u.name:group[0].name;
   log.push({name,roll,target,lost,count:group.length});
   report(name+(lost?' · LOST IN THE WARP':' · escaped the storm'),roll+' against Ld '+target+(lost?' · destroyed':''));
  }
 }
}

// XR p121. The mandatory station is part of the budget. Only unspent
// defence points can buy more platforms. Pick the long edge before terrain.
export async function port65(g,a){
 const team=1-g.atk,ai=a.isAI(team),budget=(a.cap??850)-g.units.reduce((p,u)=>p+(u.team===team?u.pts:0),0);
 g.north65=ai?!!team:await a.ask({title:'Station · choose the defending edge',body:'Place the station 30 cm in from a long edge.\nOn the upright chart, north is left.',yes:'NORTH',no:'SOUTH'});
 const assets=[];
 for(let n=budget;n>=30;n-=30){
  let k=0;
  if(!ai){for(;;){const pick=await a.ask({title:'Orbital guard · '+n+' pts left',body:['FP6 weapons platform','Defence laser · 1 lance','Torpedo launcher · S6'][k]+'\n30 points · all round · '+assets.length+' purchased',yes:'BUY',no:'DONE',alt:'CHANGE'});if(pick==='alt'){k=(k+1)%3;continue}if(!pick)k=-1;break}}
  else k=assets.length%3;
  if(k<0)break;assets.push(['wplat','lplat','otorp'][k]);
 }
 const name='Station Vesper',unit=a.musterUnit({},team,{name,ships:[['wplat',name]]});
 const s=g.port65=unit.ships[0];s.dockRole='station';s.faction='support';a.station(s,false);unit.escort=false;unit.pts=s.pts;
 for(const [i,cls] of assets.entries()){
  const n='Sentinel '+(i+1);a.musterUnit({},team,{name:n,ships:[[cls,n]]});
 }
}
export function portPoints65(g,team){return g.port65&&team===(g.port65.dead?g.atk:1-g.atk)?250:0}
