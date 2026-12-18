// Bench only. bfgBench.trials = [3,0] alternates the test seat every match,
// independently of bfgMind (set both minds to the same base scorer).
const plans=new WeakMap();
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const reach=s=>Math.max(0,...s.weapons.map(w=>w.fp||w.lance?w.range:0))/10;
function goal(s,p){
 const t=p.enemy,a=p.friend||s,d=dist(a,t)||1;
 if(p.kind==='flank')return {x:t.x+1.7*Math.sin(t.yaw)+p.side*1.3*Math.cos(t.yaw),z:t.z+1.7*Math.cos(t.yaw)-p.side*1.3*Math.sin(t.yaw)};
 const r=p.friend?Math.max(.25,d-.8):p.kind==='close'?.9:Math.min(5,Math.max(2.7,reach(s)-.3));
 return {x:t.x+(a.x-t.x)*r/d,z:t.z+(a.z-t.z)*r/d};
}
function plan(s,turn,foes,friends,n){
 const prev=plans.get(s.unit);
 if(prev&&turn>=prev.start&&turn-prev.start<2&&foes.includes(prev.enemy)&&(!prev.friend||friends.includes(prev.friend))){if(prev.start!==turn)n.held++;return prev}
 const enemy=foes[0],carrier=friends.filter(t=>t.unit!==s.unit&&t.weapons.some(w=>w.bays)&&dist(s,t)<3).sort((a,b)=>dist(s,a)-dist(s,b))[0];
 const dx=s.x-enemy.x,dz=s.z-enemy.z,side=dx*Math.cos(enemy.yaw)-dz*Math.sin(enemy.yaw)>0?1:-1;
 const kind=s.escort&&carrier?'screen':reach(s)>reach(enemy)||s.weapons.some(w=>w.bays)||s.hp<=s.maxHp/2?'kite':dist(s,enemy)>3.7||reach(s)<3?'close':'flank';
 const p={start:turn,enemy,friend:kind==='screen'?carrier:null,side,kind};plans.set(s.unit,p);n[kind]++;return p;
}
// Opposing lead replies: straight, half, hard port/starboard. Project next
// activation with refreshed guns; pathFor filters terrain & legal movement.
function replies(t,pathFor,moveRules){
 const q={...t,order:null,braced:false,moved:false,weapons:t.weapons.map(w=>({...w,fired:false}))},r=moveRules(q),out=[];
 for(const h of [0,-1,1,2]){
  const l=h===2?r.max*.5:r.max, a=q.yaw+(Math.abs(h)===1?h*r.tm:0),piv=Math.min(l,r.piv);
  const p=pathFor(q,q.x-piv*Math.sin(q.yaw)-(l-piv)*Math.sin(a),q.z-piv*Math.cos(q.yaw)-(l-piv)*Math.cos(a));
  if(p.valid&&!p.off)out.push({...q,x:p.x,z:p.z,yaw:p.yaw});
 }
 return out.length?out:[q];
}
export function tactics(B,G,s,sc,ev,alive,pathFor,moveRules,evShot,canOrder,cmdLd){
 const level=B.trials[s.team^((B.games?.length||0)%2)];
 if(!level||s.free||s.low||s.runDir||s.transport)return null;
 const live=G.ships.filter(q=>alive(q)&&!q.off&&!q.hulk&&!q.low),foes=live.filter(t=>t.team!==s.team).sort((a,b)=>dist(s,a)-dist(s,b));if(!foes.length)return null;
 const stats=B.tactical??={},n=stats[level]??={held:0,flank:0,screen:0,kite:0,close:0,replies:0,locks:0,offers:0};
 const g=goal(s,plan(s,G.turn,foes,live.filter(t=>t.team===s.team),n)),base=dist(s,g),scale=ev?4:1;
 const candidates=[],seenCourses=new Set();
 // Only bench reply search. Preserve alternate routes through hazards and straight Lock On options.
 function duplicate(p){
  if(level!==4)return false;
  const key=JSON.stringify([p.pts,p.yaws,p.pivot,p.yaw]);
  n.probes=(n.probes||0)+1;
  if(seenCourses.has(key)){n.duplicates=(n.duplicates||0)+1;return true}
  seenCourses.add(key);return false;
 }
 function score(a,x,z,yaw){
  const dx=g.x-x,dz=g.z-z, progress=base-Math.hypot(dx,dz),next=base-Math.hypot(dx+.6*Math.sin(yaw),dz+.6*Math.cos(yaw));
  return sc(a,x,z,yaw)+scale*(progress*.8+next*.42);
 }
 function finish(m){
  if(level!==4||!candidates.length)return m;
  const ranked=candidates.sort((a,b)=>b.v-a.v),pool=ranked.slice(0,B.root85??B.auditWidth??5),orders=canOrder(s);
  // The reply penalty cannot be negative. Once v falls below the best adjusted
  // score, no further ordinary move can improve it. Lock offers remain separate.
  const locks=orders?ranked.filter(c=>c.st).slice(0,2):[];
  if(orders)for(const a of candidates.filter(a=>a.st).slice(0,2))if(!pool.includes(a))pool.push(a);
  const responses=foes.slice(0,2).map(t=>replies(t,pathFor,moveRules));
  let bv=-Infinity,best,st=null,sv=-Infinity;
  let missed=-Infinity, audit=B.auditWidth?[]:null;
  let bound=-Infinity;
  for(const candidate of B.auditWidth||B.boundSearch?ranked:pool){
   const {p,v,st:straight}=candidate;
   const skip=v<=bound&&!locks.includes(candidate);
   if(B.boundSearch||audit){n.possible=(n.possible||0)+1;if(skip)n.saved=(n.saved||0)+1}
   if(skip&&B.boundSearch&&!audit)continue;
   const q={...s,x:p.x,z:p.z,yaw:p.yaw};let threat=0,shot=0;
   for(const group of responses){let worst=0;for(const r of group){n.replies++;worst=Math.max(worst,evShot(r,q)-.23*evShot(s,r,q))}threat+=worst}
   const value=v-scale*.83*threat;
   if(!skip)bound=Math.max(bound,value);
   if(audit)audit.push(value);
   if(B.auditWidth&&!pool.includes(candidate)){missed=Math.max(missed,value);continue}
   if(value>bv){bv=value;best=p}
   if(orders&&straight&&(!B.boundSearch||locks.includes(candidate))){
    n.offers++;for(const t of foes)shot=Math.max(shot,evShot(s,t,q));
    // Lock vs no order: discount approximate reroll benefit by command odds,
    // with an opportunity cost for losing the remaining command chain.
    const ld=cmdLd(s),ok=ld<=7?ld*(ld-1)/72:1-(12-ld)*(13-ld)/72;
    const lock=value+scale*(ok*.55*shot-(1-ok)*.7);
    if(shot>0&&lock>sv){sv=lock;st=p}
   }
  }
  if(audit){const widths=n.widths??={};const peak=Math.max(...audit);if(bound!==peak)n.boundMiss=(n.boundMiss||0)+1;const straight=orders?candidates.filter(a=>a.st).slice(0,2):[];
   for(const w of [2,5,8,12]){const z=widths[w]??={tested:0,missed:0};const vals=audit.slice(0,w);for(const a of straight){const i=candidates.indexOf(a);if(i>=w)vals.push(audit[i])}z.tested+=vals.length;if(Math.max(...vals)<peak-1e-6)z.missed++}}
  if(B.auditWidth){n.searches=(n.searches||0)+1;if(missed>bv+1e-6)n.misses=(n.misses||0)+1}
  if(sv>bv&&sv>1.5)n.locks++;else st=null;
  return {best,bv,st,sv};
 }
 return {score,finish,candidates,duplicate};
}
