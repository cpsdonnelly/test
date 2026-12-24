import {vanguardOf} from './ahriman.js'
import {divisionCount,arrivalTarget,reserveSpeed,signalRules as signal} from './rules.js'
// XR 107 · tabletop-scale distances. Manual choices for human captains.
export async function divide71(g,{ask,isAI,random}){
 g.contacts71=[[],[]];g.roll71=[0,0];
 for(let team of [0,1]){
  if(g.vanguard71===team){await splitVanguard(g,team,{ask,isAI});continue}
  const units=g.units.filter(u=>u.team===team&&!u.orbit507),groups=Array.from({length:divisionCount},()=>[]);
  units.forEach((u,i)=>groups[i%divisionCount].push(u));
  if(units.length>divisionCount&&!isAI(team)&&await ask({title:'Five divisions',body:'Each contact needs a unit. Assign your units one by one or use roster order.',yes:'ASSIGN',no:'AUTO'})){
   groups.forEach(a=>a.length=0);
   for(const [i,u] of units.entries()){
    const choices=groups.map((a,j)=>j).filter(j=>!groups[j].length||units.length-i>groups.filter(a=>!a.length).length);
    let n=0;
    while(choices.length>1){const j=choices[n],r=await ask({title:'Division '+(j+1)+' · '+(i+1)+'/'+units.length,body:u.name+' → '+(groups[j].map(q=>q.name).join(', ')||'empty contact'),yes:'ASSIGN',no:'NEXT',alt:'PREVIOUS'});if(r===true)break;n=(n+(r==='alt'?-1:1)+choices.length)%choices.length}
    groups[choices[n]].push(u);
   }
  }
  const start=groups.splice(Math.floor(random()*divisionCount),1)[0];
  for(const u of start)u.start73=true;
  for(const group of groups){for(const u of group)u.reserve=true;g.contacts71[team].push({group})}
 }
}
/* One small division opens; the rest of the fleet is a single contact, due on a set turn. */
async function splitVanguard(g,team,{ask,isAI}){
 const units=g.units.filter(u=>u.team===team&&!u.orbit507),auto=vanguardOf(units);let start=auto
 if(!isAI(team)&&!await ask({title:'Opening division · 300 points at most',body:auto.map(u=>u.name+' '+u.pts).join('\n')+'\nThe rest arrives on turn 2.',yes:'KEEP',no:'CHOOSE'})){
  start=[];let left=300
  for(const u of units)if(u.pts<=left&&start.length<units.length-1&&await ask({title:'Opening division · '+left+' left',body:u.name+' · '+u.pts+' points',yes:'ADD',no:'LEAVE'})){start.push(u);left-=u.pts}
  if(!start.length)start=auto
 }
 for(const u of start)u.start73=true
 const group=units.filter(u=>!start.includes(u));for(const u of group)u.reserve=true
 g.contacts71[team].push({group,due:2})
}
export async function open73(g,first,{ask,isAI,layout,random}){
 let last;
 for(const team of [first,1-first]){
  const units=g.units.filter(u=>u.team===team&&u.start73),options=[];
  for(const x of [-3,3,-2,2,-1,1,0])for(const z of [0,-1,1]){
   if(last&&dist({x,z},last)<signal.exclusion)continue;
   if(!last&&Math.abs(x)!==3)continue;
   const p={x,z,x0:x-1,x1:x+1,z0:z-1,z1:z+1,yaw:team?Math.PI:0};
   if(units.every(u=>{u.zone71=p;return [[0,0],[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].some(([a,b])=>layout(u,[x+a,z+b]).ok)}))options.push(p);
  }
  let p=options[Math.floor(random()*options.length)];
  if(!p){const x=last?-last.x:team?3:-3;p={x,z:0,x0:x-1,x1:x+1,z0:-1,z1:1,yaw:team?Math.PI:0}}
  else if(!isAI(team))p=await choose73(options,'Opening contact',ask);
  for(const u of units)u.zone71=p;last=p;
 }
}
async function choose73(options,title,ask){let i=0;while(options.length>1){const p=options[i],r=await ask({title:title+' · '+(i+1)+'/'+options.length,body:'From centre: '+Math.round(Math.abs(p.x)*10)+'cm '+(p.x<0?'west':'east')+' · '+Math.round(Math.abs(p.z)*10)+'cm '+(p.z<0?'north':'south'),yes:'PLACE',no:'NEXT',alt:'PREVIOUS'});if(r===true)break;i=(i+(r==='alt'?-1:1)+options.length)%options.length}return options[i]}
async function chooseEdge(ask){const names=['West','East','North','South'];let i=0
 while(true){const r=await ask({title:'The fleet arrives · '+names[i]+' edge',body:'Your main fleet enters here at the start of turn 2.',yes:'THIS EDGE',no:'NEXT',alt:'PREVIOUS'});if(r===true)return i;i=(i+(r==='alt'?3:1))%4}}
function zone(edge,v,g){const w=g?.contactWidth1063||6,h=g?.contactDepth1063||4,x=[-w,w,v,v][edge],z=[v,v,-h,h][edge];return {x,z,x0:Math.max(-w,x-1),x1:Math.min(w,x+1),z0:Math.max(-h,z-1),z1:Math.min(h,z+1),yaw:[-Math.PI/2,Math.PI/2,Math.PI,0][edge]}}
const dist=(s,p)=>Math.hypot(s.x-p.x,s.z-p.z);
function near(g,t,p){return g.ships.some(s=>!s.off&&!s.dead&&!s.disengaged&&s.team===t&&dist(s,p)<=signal.support)}
export async function call71(g,t,say,{ask,isAI,random,showContact}){
 const pool=g.contacts71[t].filter(c=>!c.p&&c.group.length);if(!pool.length)return;
 const c=pool[Math.floor(random()*pool.length)],start=c.due&&!isAI(t)?await chooseEdge(ask):Math.floor(random()*4);
 for(let j=0;j<4;j++){
 const edge=(start+j)%4,w=edge<2?(g.contactDepth1063||4):(g.contactWidth1063||6),all=[];
 for(let v=-w;v<=w;v+=.5)all.push(zone(edge,v,g));
 const home=all.some(p=>near(g,t,p)),ok=all.filter(p=>(!home||near(g,t,p))&&!g.ships.some(s=>!s.off&&!s.dead&&!s.disengaged&&s.team!==t&&dist(s,p)<signal.exclusion));
 if(!ok.length)continue;c.p=isAI(t)?ok[Math.floor(random()*ok.length)]:await choose73(ok,['West','East','North','South'][edge]+' signal',ask);c.edge=edge;
 c.tag=showContact(t,c.p)
 say('New contact · '+['west','east','north','south'][edge],'Roll to enter next turn');return;
 }
}
export async function enter71(g,t,a){
 if(g.roll71[t]===g.turn)return;g.roll71[t]=g.turn;
 for(const c of g.contacts71[t])if(c.p&&c.group.length){
 const swarm479=c.group.some(u=>u.ships.some(s=>s.faction==='tyranids'));
 if(!a.isAI(t)&&!c.due&&!c.blocked71&&!await a.ask({title:'Signal division?',body:c.group.map(u=>u.name).join(', ')+' · '+['west','east','north','south'][c.edge]+' edge. +'+(near(g,t,c.p)?signal.bonus:0)+' friendly support.'+(swarm479?` +${signal.shoal} Tyranid shoal.`:''),yes:'ROLL',no:'DEFER'}))continue;
 const v=reserveSpeed(c.group.flatMap(u=>u.ships)),need=c.due?0:arrivalTarget(v)
 const plus=(near(g,t,c.p)?signal.bonus:0)+(swarm479?signal.shoal:0)
 const r=c.due?6:a.arrival426?await a.arrival426(c.group,need-plus,t):a.d6();
 if(!c.due)a.say('Contact · '+r+(plus?' +'+plus:'')+' vs '+need+'+',r+plus>=need?'Moving in':'Standing by');if(r+plus<need||c.blocked71){
  const blocked=!!c.blocked71;c.blocked71=false;const edge=c.edge,axis=edge<2?'z':'x',limit=edge<2?(g.contactDepth1063||4):(g.contactWidth1063||6),at=c.p[axis];
  const candidates=[at,Math.max(-limit,at-v/10),Math.min(limit,at+v/10)].map(n=>zone(edge,n,g));
  let p=c.p;
  if(blocked){p=candidates.find(q=>q!==c.p&&dist(q,c.p)>.1&&c.group.some(u=>{u.zone71=q;return a.layout(u,[q.x,q.z]).ok}))||c.p;}else if(a.isAI(t)){
   const value=q=>Math.min(12,...g.ships.filter(s=>!s.off&&!s.dead&&!s.disengaged&&s.team!==t).map(s=>dist(s,q)))+(near(g,t,q)?5:0);
   for(const q of candidates)if(value(q)>value(p))p=q;
  }else{
   const r=await a.ask({title:'Contact · '+['west','east','north','south'][edge]+' edge',body:'Arrival failed. Slide up to '+v+`cm along the edge. Friendly ships within ${signal.support*10}cm give +${signal.bonus} next roll.`,yes:edge<2?'NORTH':'WEST',no:'STAY',alt:edge<2?'SOUTH':'EAST'});
   p=candidates[r==='alt'?2:r?1:0];
   if(p!==candidates[0]&&Math.abs(p[axis]-at)>.5){const dir=Math.sign(p[axis]-at),opts=[p];for(let d=.5;d<Math.abs(p[axis]-at);d+=.5)opts.push(zone(edge,at+dir*d,g));p=await choose73(opts,'Slide contact',a.ask)}
  }
  c.p=p;a.moveContact(c.tag,p);if(!blocked||r+plus<need)continue;
 }
 for(const u of [...c.group]){
   u.zone71=c.p;let placed=false;const choices=[];
   for(let i=0;i<25;i++){
     const j=a.isAI(t)?i:(i+12)%25,L=a.layout(u,[c.p.x+(j%5-2)*.45,c.p.z+(Math.floor(j/5)-2)*.45]);if(!L.ok)continue;
     if(a.isAI(t)||!L.spots?.length){a.placeUnit(u,L);placed=true;break}
     const x=L.spots.reduce((v,q)=>v+q.x,0)/L.spots.length,z=L.spots.reduce((v,q)=>v+q.z,0)/L.spots.length;
     if(!choices.some(q=>dist(q,{x,z})<.05))choices.push({x,z,L});
   }
   if(choices.length){const q=await choose73(choices,u.name+' · entry',a.ask);a.placeUnit(u,q.L);placed=true}
   if(placed){u.reserve=false;c.group.splice(c.group.indexOf(u),1)}}
 if(!c.group.length){a.clearContact(c.tag);c.tag=null}else{c.blocked71=true;a.say('Entry blocked','Contact will look for a clear approach next turn')}
 }
}
