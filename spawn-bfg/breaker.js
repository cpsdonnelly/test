// XR14 Line Breaker on the 180 x 120 table: defender within 60cm of its long edge, attacker within 15cm of the
// other, platforms more than 30cm from every edge and more than 15cm from each other.
export const breach={name:'LINE BREAKER',turns:0,limits:{atk:1000,def:850},defFirst:true,atkFirst:true,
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
 const team=1-G.atk,count=G.barrierCount553=a.count??5;
 const auto=a.isAI(team)||await a.ask({title:`Line Breaker · ${30*count} pts`,body:'Independent platforms, 30 points each. Use a mixed formation?',yes:'BALANCED',no:'CUSTOM'});
 for(let i=0;i<count;i++){
  const pick=auto?[true,false,'alt',false,true][i%5]:await a.ask({title:'Platform '+(i+1)+' / '+count,body:'All round · battery FP6, laser S1 or torpedoes S6',yes:'BATTERY',no:'LASER',alt:'TORPS'});
  const name='Bulwark '+(i+1),key=pick===true?'wplat':pick===false?'lplat':'otorp';
  const u=a.musterUnit({},team,{name,ships:[[key,name]]});u.barrier58=true;u.ships[0].dockTarget=true;
 }
}
export function status58(G){
 let lost=0,exit=false;
 for(const q of G.ships){if(q.unit.barrier58&&q.dead)lost++;if(q.team===G.atk&&!q.escort&&q.escaped&&!q.dead)exit=true}
 return {won:lost===(G.barrierCount553??5)&&exit,lost,exit,line:'Platforms '+lost+'/'+(G.barrierCount553??5)+' · Capital '+(exit?'through':'must cross')}
}
