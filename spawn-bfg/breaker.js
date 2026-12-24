import {lineRules as line,lineAllowance,breachReport,platformCount} from './rules.js'
// XR14 Line Breaker on the 180 x 120 table: defender within 60cm of its long edge, attacker within 15cm of the
// other, platforms more than 30cm from every edge and more than 15cm from each other.
export const breach={name:'LINE BREAKER',turns:0,limits:{atk:line.attack,def:lineAllowance},defFirst:true,atkFirst:true,
 sub:'1000 each. Defenders reserve 150 for five satellites.\nClear every platform and exit a capital ship across\nthe opposite long edge. Attackers move first.'};
const HW=9,HD=6;
// the AI's platform spots: 20cm apart along the centre line, then rows 15cm either side
export const lineSpots=[0,-1.5,1.5].flatMap(z=>[0,-2,2,-4,4,-6,6].map(x=>[x,z]));
export function lineZone(team,atk,u){
 const platform=u?.barrier58,depth=team===atk?1.5:6;
 return [{x0:platform?-HW+3.01:-HW,x1:platform?HW-3.01:HW,z0:platform?-HD+3.01:team?-HD:HD-depth,z1:platform?HD-3.01:team?depth-HD:HD,yaw:team?Math.PI:0,div:0}];
}
export function lineOK(G,u,spots,touch){
 for(const p of spots){
  if(u.barrier58&&G.terrain.some(t=>touch(t,p)))return false;
  if(u.barrier58&&G.ships.some(q=>q.unit.barrier58&&!q.off&&Math.hypot(q.x-p.x,q.z-p.z)<=1.5))return false;
 }
 return true
}
export async function barrier(G,a){
 const team=1-G.atk,guns=a.own.platforms,human=guns[0]==='wplat',count=G.barrierCount553=guns.length?a.count??line.mix.length:0;
 if(!count)return;
 let spare=a.spare;const auto=a.isAI(team)||!human||await a.ask({title:`Line Breaker · ${line.price*count} pts`,body:'Independent platforms, 30 points each. Use a mixed formation?',yes:'BALANCED',no:'CUSTOM'});
 for(let i=0;i<count;i++){
  const pick=auto?null:await a.ask({title:'Platform '+(i+1)+' / '+count,body:'All round · battery FP6, laser S1 or torpedoes S6',yes:'BATTERY',no:'LASER',alt:'TORPS'});
  const name='Bulwark '+(i+1);
  if(!human){
   // a waystation with a launch bay costs a platform's 30 points; the other modules need 5 spare points each
   const rich=guns.filter(c=>a.points[c]-line.price<=spare);let k=a.isAI(team)?i%rich.length:0;
   if(!a.isAI(team))while(rich.length>1&&!await a.ask({title:name+' · '+(i+1)+' / '+count,body:a.titles[rich[k]].title+' · '+a.points[rich[k]]+' pts',yes:'TAKE',no:'NEXT'}))k=(k+1)%rich.length;
   spare-=a.points[rich[k]]-line.price;
   const u=a.musterUnit({list:a.list},team,{name,ships:[[rich[k],name]]});u.barrier58=true;u.ships[0].dockTarget=true;continue
  }
  const key=auto?line.mix[i%line.mix.length]:pick===true?'wplat':pick===false?'lplat':'otorp';
  const u=a.musterUnit({},team,{name,ships:[[key,name]]});u.barrier58=true;u.ships[0].dockTarget=true;
 }
}
export function status58(G){
 let lost=0,exit=false;
 for(const q of G.ships){if(q.unit.barrier58&&q.dead)lost++;if(q.team===G.atk&&!q.escort&&q.escaped&&!q.dead)exit=true}
 return breachReport(lost,exit,G.barrierCount553??line.mix.length)
}


export const lineScenario={
 guardStarter:true,
 defencePatrol(list){
  const rows={
   expedition:[['rtgalleon'],['rtbrig'],['tyrant'],['rtconveyor'],Array(6).fill('rtcaravel')],
   hivefleet:[['charybdis'],['scylla'],[...Array(7).fill('edrone'),'vdrone','vdrone'],
    [...Array(4).fill('edrone'),'kraken','kraken']],
   gestating:[['scylla'],['scylla'],['prowler'],['carnivore'],Array(5).fill('edrone'),Array(5).fill('edrone')]
  }
  return rows[list]?.map(ships=>({ships,...(list==='gestating'&&ships[0]==='scylla'?{up:['spore5']}:{})}))
 },
 zone:line.zone,formation:lineZone,valid:lineOK,objective:status58,
 defenceError(points,limit){
  const count=platformCount(limit),minimum=line.interval*(count-1)
  if(points+line.price*count<=minimum)return 'Defence · need over '+minimum+' points including platforms'
 },
 defenceLabel(points){
  const n=line.mix.length,cost=n*line.price
  return `${n} platforms · ${cost} pts reserved · ${points+cost} total defence`
 },
 prepare:(g,limit,helpers)=>barrier(g,{...helpers,count:platformCount(limit)}),
 obstructs:(x,z,r)=>lineSpots.slice(0,7).some(([a,b])=>Math.hypot(a-x,b-z)<r+line.clearance),
 crosses:(s,p,atk,depth)=>s.team===atk&&!s.escort&&(s.team?p.z>depth-line.edge:p.z< -depth+line.edge),
 target:t=>t.unit?.barrier58,
 runner:(g,s)=>!s.escort&&!g.ships.some(q=>q.team===s.team&&q.escaped),
 finish(g,surrender,winName,moment){
  if(surrender)return
  const r=status58(g),winner=r.won?g.atk:1-g.atk
  g.result=g.auto?winName(winner)+' WINS':winner?'DEFEAT':'VICTORY'
  g.resultSub=(r.won?'Blockade broken':'The line holds')+'\n'+r.line
  if(r.won)try{moment('Broke through the orbital blockade',8,4)}catch{}
 }
}
