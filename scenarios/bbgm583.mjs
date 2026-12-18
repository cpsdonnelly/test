// Offline fragment checks only. Scenario 47 p80 and 45 pp76–77, not XR.
const need=(ok,msg)=>{if(!ok)throw Error('BBGM review: '+msg)}
const die=(n,max=6)=>{need(Number.isInteger(n)&&n>=1&&n<=max,'die');return n}
const key=id=>typeof id==='string'&&id.length>0
const edges=['left','right','top','bottom']
const side=s=>s==='a'||s==='d'
const money=n=>Number.isFinite(n)&&n>=0
function unique(list){const ids=list.map(s=>s.id);need(ids.every(key)&&new Set(ids).size===ids.length,'unit ids')}
export function hooks583(r,c){
 need(r.reviewOnly===true&&r.approved===false&&c.hooks.length,'unapproved draft required')
 if(r.code==='30006'&&r.id==='tv-bbgm-blockade-run')return blockade(r,c)
 need(r.code==='40006'&&r.id==='tv-bbgm-convoy','unsupported record')
 return convoy(r,c)
}
function blockade(r,c){
 const thirds=c.zones.filter(z=>z.op==='b');need(thirds.length===3,'thirds')
 return {
  battlezone:z=>['outerReach','deepSpace'].includes(z),
  choice(a,d){die(a);die(d);return a===d?null:a>d?'a':'d'},
  // One supplied die per squadron or independent ship, never one per member.
  deploy(units,rolls){
   unique(units);const groups=new Map,points={a:0,d:0}
   for(const s of units){
    need(side(s.side)&&money(s.points)&&c.place(s.side,s.x,s.y,s.facing),'placement')
    points[s.side]+=s.points;need(points[s.side]<=r.sides[s.side].points,'budget')
    if(s.side==='d'){
     const id=s.squadron??s.id;need(key(id)&&Object.hasOwn(rolls,id),'group roll')
     const third=Math.ceil(die(rolls[id])/2),z=thirds[third-1]
     need(s.x>=z.x&&s.x<=z.x+z.w&&s.y>=z.y&&s.y<=z.y+z.h,'wrong third')
     groups.set(id,third)
    }
   }
   need(Object.keys(rolls).length===groups.size,'extra roll');return {groups,points}
  },
  // Caller supplies complete fleets and normal BBGM totals, never substitute XR rates.
  result(units,completedTurns,normalVP){
   unique(units);need(Number.isInteger(completedTurns)&&completedTurns>=0,'completed turns')
   for(const k of ['a','d'])need(units.some(u=>u.side===k),'missing fleet')
   const ledger=units.map(u=>{
    need(side(u.side)&&money(u.points)&&(u.exit==null||edges.includes(u.exit)),'unit')
    const runner=u.side==='a'&&u.exit==='top'&&!u.dead
    return {...u,disengaged:runner||!!u.disengaged}
   })
   const gone=['a','d'].filter(k=>ledger.every(u=>u.side!==k||u.dead||u.disengaged))
   const end=completedTurns>=c.turns||gone.length>0,bonus=c.score({units:ledger})
   const out={ledger,bonus,gone,end,winner:null}
   if(normalVP==null)return out
   need(money(normalVP.a)&&money(normalVP.d),'normal VP')
   out.vp={a:normalVP.a+bonus.a,d:normalVP.d+bonus.d}
   if(end)out.winner=c.result(out.vp)
   return out
  }
 }
}
function convoy(r,c){
 const [w,h]=r.table,p=r.convoy,m=r.contactsRule
 const point=s=>need(money(s.x)&&s.x<=w&&money(s.y)&&s.y<=h,'point')
 function entry(roll,y){
  const left=die(roll)<=3
  need(Number.isFinite(y)&&y>=p.clearance&&y<=h-p.clearance,'entry clearance')
  return {edge:left?'left':'right',x:left?0:w,y}
 }
 // A complete snapshot of the six printed transports, after convoy movement on turn N.
 function passage(roll,y,turn,ships){
  const start=entry(roll,y);unique(ships)
  need(Number.isInteger(turn)&&turn>0&&ships.length===p.squadrons*p.shipsPerSquadron,'convoy')
  const groups=new Map
  const none=turn>=p.lastTurn&&ships.every(s=>s.entered==null)
  const units=ships.map(s=>{
   need(key(s.squadron),'squadron');groups.set(s.squadron,(groups.get(s.squadron)||0)+1)
   const arrived=s.entered!=null
   if(arrived)need(Number.isInteger(s.entered)&&s.entered>=1&&s.entered<=Math.min(turn,p.lastTurn),'arrival')
   if(s.exit!=null)need(arrived&&edges.includes(s.exit)&&!s.dead,'exit')
   if(s.dead)need(arrived,'casualty')
   return {id:s.id,side:'d',type:'transport',exit:s.exit,dead:none||!!s.dead,lost:!none&&!arrived&&turn>=p.lastTurn}
  })
  need(groups.size===p.squadrons&&[...groups.values()].every(n=>n===p.shipsPerSquadron),'formation')
  const end=units.every(s=>s.exit||s.dead||s.lost)
  return {start,units,end,...c.outcome({units,entry:start.edge,end})}
 }
 function hand(d3,rolls){
  need(rolls.length===die(d3,3)+3,'hand size')
  return rolls.map(n=>die(n)<=3?{kind:'ordnance',markers:n}:n===4?{kind:'escort',max:120}:n===5?{kind:'escort',ships:3}:{kind:'capital',max:200})
 }
 // Caller provides fleet LIST capabilities, not bays or ships present in this hand.
 function payload(list,kind,roll,craft=[]){
  need(list.includes(kind)||kind==='cluster','not on list')
  if(kind==='torpedo')return {strength:die(roll)+2,speed:30,starts:'nextOrdnance',anyFacing:true}
  need(kind==='cluster'&&craft.length===die(roll,3)+1&&craft.every(k=>['fighter','bomber','assaultBoat'].includes(k)&&list.includes(k)),'cluster')
  return {craft:[...craft],countsAgainstBays:false,starts:'nextOrdnance',waveOptional:true}
 }
 function contacts(markers){
  unique(markers)
  const counters=markers.map(({id,x,y},i)=>{
   point({x,y});need(Math.min(x,y,w-x,h-y)>=m.margin,'margin')
   for(const a of markers.slice(0,i))need(Math.hypot(a.x-x,a.y-y)>=m.spacing,'spacing or unresolved stacking')
   return {id,x,y,faceUp:false}
  })
  let pending=[],moving=true
  return {
   visible:()=>counters.map(s=>({...s})),
   // Feed all straight segments, in movement order. First contact on the segment,
   // not just proximity at the end of a move. Never remove an activated marker early.
   move(a,b){
    need(moving,'not convoy movement');point(a);point(b)
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),events=[]
    for(const s of counters)if(!s.faceUp){
     const x=s.x-a.x,y=s.y-a.y,along=len?(dx*x+dy*y)/len:0,across=len?Math.abs(dx*y-dy*x)/len:Math.hypot(x,y)
     if(across>m.trigger)continue
     const half=Math.sqrt(m.trigger**2-across**2),distance=Math.max(0,along-half)
     if(distance>len||along+half<0)continue
     s.faceUp=true;events.push({id:s.id,distance})
    }
    events.sort((a,b)=>a.distance-b.distance);pending.push(...events.map(e=>e.id));return events
   },
   endMovement(){need(moving,'already finished');moving=false;const ids=pending;pending=[];return ids},
   attackerStart(ids,specialOrders){
    need(!moving&&typeof specialOrders==='boolean'&&ids.length<=(specialOrders?m.onOrders:m.voluntary),'activation limit or timing')
    const selected=counters.filter(s=>!s.faceUp&&ids.includes(s.id));need(selected.length===ids.length,'unknown or revealed')
    for(const s of selected)s.faceUp=true
    moving=true;return [...ids]
   }
  }
 }
 return {entry,passage,hand,payload,contacts}
}
