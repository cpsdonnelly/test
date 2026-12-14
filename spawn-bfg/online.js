import { winLine } from './honours.js'
import {footprint} from "./bases.js"
import {officer79,squad79,fractionVP,unitVP,scoreHull79} from './victory.js'
import {campaigns,citations} from './citations.js'
import { medal, settle, profile, sink, friend, rating, carrier, recordOf } from "./honours.js"
import { capture, duelResult } from "./chronicle.js"
import { fee46, allowed46, limit46 } from './mineFits.js'
// Fleet duel. Each captain owns one append-only order book. An entry is one phase,
// one byte per formation. Neither simulation runs ahead of the shorter book.
export const schema={startElo:'u32',infected:'bool',map109:'u32',vote109:'u8',role109:'u8',privateMatch:'bool',list:'u8',since:'f32',salt:'u32',peer:'thing',foe:'u32',orders:'u16[80]',count:'u8',quit:'bool',fit:'u8[11]'}
let seat=null, battle=null, ui={}, localThings=[], turn=0, chosen=0, draft=[], aim107=[], patrol=false, coverPick=[], retreat=false, confirm=false, grace=0
const hide='display:none;', gold='#ffdb80', ice='#95ddff'
const drawn=new Set()
function box(id,text,where,button=false,col=gold,trim=""){
 drawn.add(id)
 let b=ui[id]; if(!b) b=ui[id]=spawn(button?{style:hide,press:{}}:{style:hide})
 const style=`position:absolute;z-index:20;${where};font:bold ${canvas.width<650?11:14}px Georgia,serif;line-height:1.4;white-space:pre-line;text-align:center;color:${col};padding:8px 5px;background:linear-gradient(#312939,#120f19);border:1px solid ${button?'#bc9049':'#64506b'};box-shadow:0 3px 12px #0009;border-radius:5px;${button?'&:hover {filter:brightness(1.5);}':'pointer-events:none;'}${trim}`
 if(b.style!==style)b.style=style;if(b.text!==text)b.text=text
 return button&&globalThis.deckPress1046(b)
}
function logbook(){for(const q of having('signal'))if(q.player===me)return q.signal}
function record(B){const r=logbook();if(!r)return;const o=seat.online;r.map109=o.map109;r.vote109=o.vote109;r.startElo=o.startElo;r.infected=o.infected;r.privateMatch=o.privateMatch;r.list=o.list;for(let i=0;i<11;i++)r.fit[i]=o.fit[i];r.salt=o.salt;r.foe=B.books[1-B.side].online.salt;r.side=B.side;r.since=o.since;for(let i=0;i<5*o.count;i++)r.orders[i]=o.orders[i];r.count=o.count}
function exit(lost=false){
 if(!lost){const r=logbook();if(r){r.foe=0;r.count=0}}
 logbook().route=0;if(seat?.online)destroy(seat);seat=null;battle=null;for(const t of localThings)destroy(t);localThings=[]
 for(const b of Object.values(ui))destroy(b);ui={};held=[];confirm=false;turn=0;chosen=0;patrol=false;coverPick=[];aim107=[];draft=[];grace=0;retreat=false
}
let leaf=0;let selecting=false, mineTab=false
// Keep 1–5 stable for original books. Mine purchases are fixed, rebalanced variants,
// not a free switch on the table. Last column: converted formation indices.
const options=[
 ['Gothic','gothic','mars dominator lunar lunar','firestorm firestorm firestorm firestorm','Mars & Firestorms'],
 ['Incursion','incursion','desolator murder murder slaughter','infidel infidel infidel iconoclast','Desolator & Infidels'],
 ['Armageddon','armageddon','mars dictator tyrant tyrant','sword sword sword','Mars & Dictator'],
 ['Bastion','bastion','overlord dictator lunar tyrant','firestorm firestorm cobra cobra firestorm','Overlord & Dictator'],
 ['13th Crusade','crusade13','desolator carnage carnage slaughter fanatic','','Twin Carnages'],
 ['Gothic','gothic','mars dominator lunar lunar','cobra cobra cobra cobra','Mars S4 · +20',[0]],
 ['Incursion','incursion','desolator devastation murder slaughter','infidel infidel iconoclast','Devastation S4 · +20',[1]],
 ['Armageddon','armageddon','mars dictator lunar tyrant','sword sword sword','Dictator S4 · +20',[1]],
 ['Bastion','bastion','mars dictator tyrant tyrant','cobra cobra cobra','Mars + Dictator S8 · +40',[0,1]],
 ['13th Crusade','crusade13','styx devastation carnage slaughter fanatic','','Styx S6 · +30',[0]]
]
function roster(team,id){
 const [,list,caps,esc,,fits]=options[id-1]
 const units=caps.split(' ').map((c,i)=>({ships:[c],up:fits?.includes(i)?['mineSwap']:[]}))
 if(esc)units.push({ships:esc.split(' ')})
 return {team,list,units,rank:id===3?1:0,cmd:true,adm:{u:0,s:0}}
}
function fleetName(id){const row=options[id-1];return row[0]+(row[5]?' ✦':'')}
// Unchanged presets (including old signals) leave fit empty. Custom: rank + 1,
// four capitals then either another or up to six escorts. IDs are append-only.
const hulls='- mars overlord dictator dominator gothic lunar tyrant dauntless endeavour firestorm sword cobra desolator repulsive styx hades acheron devastation carnage inferno murder slaughter fanatic schismatic heretic idolator infidel havoc iconoclast falchion'.split(' ')
const navy='mars dictator gothic lunar tyrant firestorm sword',chaos='desolator repulsive styx hades acheron devastation carnage murder slaughter idolator infidel iconoclast'
const pools=Object.fromEntries(Object.entries({gothic:navy+' overlord dominator dauntless cobra',armageddon:navy+' endeavour falchion',bastion:navy+' overlord dauntless endeavour cobra',incursion:chaos,crusade13:chaos+' inferno fanatic schismatic heretic havoc'}).map(([k,v])=>[k,v.split(' ')]))
const readFit=o=>Array.from({length:11},(_,i)=>o.fit[i])
function encode(B){
 const fit=Array(11).fill(0);fit[0]=1+B.rank
 for(const [j,u] of B.units.entries())u.ships.forEach((c,i)=>fit[1+j+i]=hulls.indexOf(c)+(u.up?.length?128:0))
 return fit
}
function unpack(h,o,team,resume=false){
 const B=roster(team,o.list),fit=readFit(o)
 if(!fit[0])return fit.some(Boolean)?null:B
 B.rank=fit[0]-1
 B.units=fit.slice(1,6).map(n=>({ships:[hulls[n&127]],up:n&128?['mineSwap']:[]}))
 for(const n of fit.slice(6))if(n)B.units[4].ships.push(hulls[n])
 if(encode(B).some((n,i)=>n!==fit[i])||inspect(h,B,resume&&!!o.foe).error)return null
 return B
}
// Mirror Fleet muster only for this five-formation subset. Flag follows the
// highest base-cost capital (required for Chaos); conversions never change it.
function inspect(h,B,locked=false){
 const pts=h.points
 let total=50+25*B.rank,top=0
 const invalid={error:'Invalid formation'}
 if(B.rank>1)return invalid
 for(const [j,u] of B.units.entries()){
  if(u.up?.length&&allowed46(B.list,u,'mineSwap'))return invalid
  for(const c of u.ships){
   if(!pools[B.list].includes(c))return invalid
   const q=h.classes[c],escort=!!q.escort
   if(escort&&(j!==4||u.ships.length>6)||!escort&&u.ships.length!==1)return invalid
   if(!escort){
    if(pts[c]>top){top=pts[c];B.adm.u=j}

   }
   total+=pts[c]+(u.up?.length?fee46(c,u.up,'mineSwap'):0)
  }
 }
 const error=!locked&&B.units.some(u=>u.ships.length===1&&h.classes[u.ships[0]].escort)?'Need 2–6 escorts':limit46(B)?'Max 2 swaps':h.quota(B)||(total>1000?`Remove ${total-1000} pts`:total<1000?`Add ${1000-total} pts for parity`:'')
 return {total,error}
}
let edit=null,wing=false
function dockyard(h,pos){
 const {id,B}=edit,optionsHere=pools[B.list],caps=optionsHere.filter(c=>!h.classes[c].escort),esc=optionsHere.filter(c=>h.classes[c].escort)
 const {total,error}=inspect(h,B),last=B.units[4],squad=h.classes[last.ships[0]].escort,unit=c=>({ships:[c],up:[]})
 const tap=(key,label,i,col=ice,tab=0)=>box('yard'+key,label,pos(i,tab),true,col)
 const cycle=(arr,c)=>arr[(arr.indexOf(c)+1)%arr.length]
 const fmt=c=>c[0].toUpperCase()+c.slice(1)+'  ·  '+h.points[c]
 box('sum',`${fleetName(id).replace(' ✦','')}   /   ${total} pts   ·   ${wing?'Escorts':error||'Ready'}`,pos(0),false,error?'#ffad97':gold)
 if(wing){
  for(let i=0;i<last.ships.length;i++){
   const c=last.ships[i]
   if(tap('e'+i,fmt(c)+' ↻',1+i,ice,1))last.ships[i]=cycle(esc,c)
   if(last.ships.length>2&&tap('rm'+i,'Remove',1+i,'#ffad97',2)){last.ships.splice(i,1);return null}
  }
  if(last.ships.length<6&&tap('add','+ Escort',last.ships.length+1))last.ships.push(esc[0])
  if(tap('done','◂ FORMATIONS',7,gold))wing=false
 }else{
  if(tap('rank','★ Flag · '+(B.rank?'Ld9 / 75':'Ld8 / 50')+' ↻',1,gold,1))B.rank^=1
  if(tap('reset','Reset preset',1,ice,2))edit={id,B:roster(0,id)}
  B.units.forEach((u,j)=>{
   const c=u.ships[0],isWing=j===4&&squad,can=!allowed46(B.list,u,'mineSwap'),fit=u.up?.length
   const text=isWing?`${u.ships.length} escorts · ${u.ships.reduce((a,c)=>a+h.points[c],0)}`:(B.adm.u===j?'★ ':'')+fmt(c)
   if(tap('h'+j,text+' ↻',2+j,ice,can||isWing?1:0)){
    const next=isWing?caps[0]:cycle(caps,c)
    B.units[j]=j===4&&!isWing&&next===caps[0]?{ships:[esc[0],esc[0]],up:[]}:unit(next)
   }
   if(can&&tap('fit'+j,(fit?'✦ Mines +':'Bays → mines +')+fee46(c,[],'mineSwap'),2+j,fit?gold:ice,2))u.up=fit?[]:['mineSwap']
   if(isWing&&tap('esc','Edit escorts',6,gold,2))wing=true
  })
  if(tap('leave','◂ LISTS',7,gold,1))edit=null
  if(logbook().route===4){if(tap('save109',error?'Need legal 1,000':'SAVE NEW',7,gold,2)&&!error){save109('duels',edit);edit=null;logbook().route=0;selecting=false;page109='editor'}return null}
  if(tap('join',error?'Need legal 1,000':'JOIN DUEL  ▸',7,error?'#968999':ice,2)&&!error&&edit&& !inspect(h,B).error){
   edit=null
   const fit=encode(B)
   return {list:id,fit:encode(roster(0,id)).every((n,i)=>n===fit[i])?Array(11).fill(0):fit}
  }
 }
 return null
}
function make(a,b,h){
 if(friend(a===seat?b.player:a.player))medal('friend');const ids=[a.online.list,b.online.list],modern=ids.every(id=>options[id-1]),names=modern?ids.map(fleetName):['Gothic','Incursion']
 const ships=[],units=[[],[]];let seed=(a.online.salt^b.online.salt)||713
 for(let team=0;team<2;team++){
 const B=modern?unpack(h,[a,b][team].online,team,a.online.foe===b.online.salt&&b.online.foe===a.online.salt):h.build(team),F=h.fleet(B)
 F.units.forEach((u,j)=>{
 const group=[];units[team].push(group)
 u.ships.forEach(([cls,name],k)=>{
 const c=h.classes[cls],x=(j-2)*1.95+(k-(u.ships.length-1)/2)*.48,z=team?-2.9:2.9,yaw=team?Math.PI:0
 const t=spawn({[cls]:true,label:true,at:[1,x,.24,z],size:h.sizes[cls]??[.32,.17,.8],rotation:[0,yaw,0]})
 const tag=spawn({label:true,at:[1,x,.46,z],style:`font:bold 16px Georgia;color:${team?'#ffac92':'#91e5ff'};text-shadow:0 0 4px black;background:#100d19cb;white-space:nowrap;pointer-events:none;padding:1px 4px`,text:''})
 localThings.push(t,tag)
 const fitted=u.up?.includes('mineSwap'),command=F.cmd?.aboard===name?F.cmd:null
 const weapons=c.weapons.map(w=>fitted&&w.bays?{mine:w.bays,loaded:true}:{...w})
 const s={...c,weapons,cls,x,z,yaw,name,team,j,t,tag,max:c.hp,officerCost79:command?.pts||0,flagRolls:command?.rerolls||0,ld:command?.ld??8,
  points:h.points[cls]+(command?.pts||0)+(fitted?fee46(cls,u.up,'mineSwap'):0)}
 ships.push(s);group.push(s)
 })})}
 const layout=agreed109(a,b),terrain=[]
 if(layout){for(let i=0;i<24;i++)if(layout&(1<<i))terrain.push({kind:'rocks',x:(i%8-3.5)*1.42,z:Math.floor(i/8)*1.45-1.45,a:.72,b:.44,rot:0})}
 else {let v=seed>>>0;for(const sign of [-1,1]){v=(Math.imul(v,1664525)+1013904223)>>>0;terrain.push({kind:'rocks',x:sign*(1.2+v%290/100),z:((v>>>12)%201-100)/100,a:.82,b:.58,rot:0})}}
 for(const r of terrain)localThings.push(spawn({rocks:true,label:true,at:[1,r.x,.12,r.z],size:[2*r.a,.5,2*r.b]}))
 return {composition:profile(ships.filter(s=>s.team===(a===seat?0:1)),s=>s.points),names,waves:[],mines:[],sparks:[],mineId:0,price:modern?1000:980,terrain,books:[a,b],side:a===seat?0:1,ships,units,dice(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return 1+Math.floor(seed/4294967296*6)},score:[0,0],log:'',shots:[]}
}
const dist=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z)
const arc=(h,s,t)=>h.arc(h.bearing(s,t.x,t.z))
// Segment in ellipse-local space, including endpoints. Keep the two legs of a turn separate.
function through(B,s,t){return B.terrain.some(r=>{
 const x=(s.x-r.x)/r.a,z=(s.z-r.z)/r.b,u=(t.x-s.x)/r.a,v=(t.z-s.z)/r.b
 const k=Math.min(1,Math.max(0,-(x*u+z*v)/(u*u+v*v||1)))
 return (x+k*u)**2+(z+k*v)**2<=1
})}
function crosses(B,s,t){return through(B,s,t.pivotAt)||through(B,t.pivotAt,t)}
// Movement byte: course in low 3 bits. 8 skip, 16 Lock On, 32 Brace, 40 Full, 48 Retros. 64 requests a flagship retry.
// All are read from both immutable books, including on resume. No extra network fields.
// Fire byte: priority 0–5, CAP 1–5 << 3, 6 << 3 mixed escort, 64 holds bays/mines, 128 holds torps.
const empty=u=>u.some(s=>s.hp&&s.weapons.some(w=>(w.torp||w.bays||w.mine)&&!w.loaded))
const leadership=u=>Math.max(...u.filter(s=>s.hp).map(s=>s.ld??8))
const flagship=fleet=>fleet.flat().find(s=>s.hp&&!s.bridge&&s.flagRolls)
const reduced=s=>s.brace54||s.boost||s.retros
function reload(B,fleet,order){
 let failed=false,n=0,ok=0
 for(const group of fleet){
  group.reload='';const request=order(group[0])&56,stance=request===16?'Lock':request===32?'Brace':request===40?'Full':request===48?'Retros':''
  for(const s of group){s.lock54=false;s.brace54=false;s.boost=0;s.retros=false}
  if(!group.some(s=>s.hp)||!stance&&!empty(group))continue
  if(request===8){group.reload='Skip';continue}
  if(failed&&request!==32){group.reload='Blocked';continue}
  n++;const ld=leadership(group),flag=flagship(fleet)
  let v=B.dice()+B.dice(),trace=''+v
  if(v>ld&&flag&&(order(group[0])&64)){flag.flagRolls--;v=B.dice()+B.dice();trace+='→'+v}
  if(v>ld&&request!==32)failed=true
  group.reload=(stance||'Reload')+' '+trace+(v>ld?' fail':' pass')
  if(v<=ld){ok++;const boost=request===40?B.dice()+B.dice()+B.dice()+B.dice():0
  if(boost)group.reload+=' +'+boost+'cm'
  for(const s of group){if(stance){s.lock54=request===16;s.brace54=request===32;s.boost=boost;s.retros=request===48}else for(const w of s.weapons)if(w.mine||w.torp||w.bays)w.loaded=true}}
 }
 return n?ok+'/'+n:'–'
}
function moveDuel(B,order,checks){
 let risks=0,failed=0,damage=0
 for(const fleet of B.units)for(const group of fleet){
 const touched=[]
 for(const s of group)if(s.hp){const p=course(s,order(s)&7);s.impact=0;if(exits(p)){s.fled=s.hp;s.hp=0;continue}if(crosses(B,s,p))touched.push(s);s.still67=dist(s,p.pivotAt)+dist(p.pivotAt,p)<.499999;Object.assign(s,p)}
 if(!touched.length)continue
 risks++;const escort=touched[0].escort,pass=()=>B.dice()+B.dice()+(touched[0].boost?B.dice():0)<=leadership(group)
 if(pass()||escort&&pass())continue
 failed++;let pool=B.dice()
 for(const [i,s] of touched.entries()){
 const n=escort?Math.ceil(pool/(touched.length-i)):i?B.dice():pool
 if(escort)pool-=n
 s.impact=n;damage+=n
 }
 }
 B.log=`Rocks ${failed}/${risks} failed · ${damage} hits`+(checks.every(t=>t==='–')?'':` · Orders ${checks.join(' : ')}`)
}
function bears(h,s,t,w){const d=dist(s,t)*10;return d<=(w.range??(w.bays?40:w.speed??30))+.001&&d>=(w.min??0)&&(w.bays||h.arcs(w).includes(arc(h,s,t)))}
function course(s,n,boost=s.boost,retros=s.retros){
 if(boost)n=0
 const angle=(s.lock54||s.engine?0:([0,1,-1,0,0][n]))*(s.turn??45)*Math.PI/180
 const d=(boost||0)*.1+(n===4&&retros!==false?0:Math.max(0,s.speed-(s.thrusters?10:0)-(s.hp<=s.max/2?5:0))*(n>=3?.05:.1))
 const a=s.yaw+(d>0&&d+.00001>=(s.pivot||0)*.1?angle:0),p=Math.min(d,(s.pivot||0)*.1),cl=(v,l)=>Math.min(l,Math.max(-l,v));return {pivotAt:{x:s.x-p*Math.sin(s.yaw),z:s.z-p*Math.cos(s.yaw)},yaw:a,x:cl(s.x-p*Math.sin(s.yaw)-(d-p)*Math.sin(a),100),z:cl(s.z-p*Math.cos(s.yaw)-(d-p)*Math.cos(a),100)}
}
function exits(p){return Math.abs(p.x)>6||Math.abs(p.z)>4||Math.abs(p.pivotAt.x)>6||Math.abs(p.pivotAt.z)>4}
function warning(u,n){return u.some(s=>s.hp&&(exits(course(s,n,0,false))||(held[s.j]&56)===40&&exits(course(s,0,24))))}
function snapshot(B,who){
 const r=B.rec??={meta:B.ships.map(s=>({cls:s.cls,name:s.name,team:s.team,base:radius(s),maxHp:s.max,escort:!!s.escort,size:[s.t.size.x,s.t.size.y,s.t.size.z]})),snaps:[]};
 r.snaps.push({turn:1+(turn>>1),who,ships:new Float32Array(B.ships.flatMap(s=>[s.x,s.z,s.yaw,s.hp,s.hp?9:s.hulk===2?19:s.hulk?3:0])),blasts:(B.blasts||[]).flatMap(q=>[q.x,q.z]),ord:B.waves.map(m=>({x:m.x,z:m.z,id:m.id,team:m.team,title:title(m)})).concat((B.mines||[]).map(({x,z,id,team})=>({x,z,id,team,title:'✦ MINE'}))),log:[{line:who,sub:B.log}]});
 if(B.end&&!B.rec.awarded){B.rec.awarded=true;settle(B);if(B.rating)for(const t of B.ships)if(!t.hp&&!t.fled&&t.team!==B.side)sink(t.finish);try{page.moment("Fleet Duel · "+B.end+" · "+B.score.join(":"),7,3)}catch{}}
 if(B.end){capture(r,{terrain:B.terrain,result:B.end+' · '+B.score.join(' : ')},'FLEET DUEL',B.names.join(' vs '));duelResult(r.film)}
}
const radius=s=>footprint(s)
function deckPower(s,w){
 const bays=w.bays||w.mine
 if(!bays)return 0
 const n=bays*(2-Number(!!s.port)-Number(!!s.starboard))/2
 return s.hp<=s.max/2?Math.ceil(n/2):n
}
function launch(B,s,n){
 for(let i=0;i<n;i++){
  const a=s.yaw+(i-(n-1)/2)*.55,x=s.x-radius(s)*Math.sin(a),z=s.z-radius(s)*Math.cos(a)
  const body=spawn({label:true,glowball:3,at:[1,x,.32,z],size:[.105,.105,.105],color:s.team?[.76,.23,25]:[.82,.19,208]})
  localThings.push(body);B.mines.push({id:++B.mineId,x,z,team:s.team,body})
 }
}
// One 10cm pursuit per shared ordnance phase. No dependence on the launcher's survival.
function hunt(B,impact,side){
 B.mines=B.mines.filter(m=>{
  if(m.team!==side)return true
  let t=null,d=Infinity
  for(const q of B.ships)if(q.hp&&q.team!==m.team&&dist(m,q)<d){t=q;d=dist(m,q)}
  if(!t)return true
  const travel=Math.max(0,d-radius(t)-.1),fraction=Math.min(1,travel)/(d||1)
  const dx=(t.x-m.x)*fraction,dz=(t.z-m.z)*fraction
  const along=(q,r)=>entry((m.x-q.x)/r,(m.z-q.z)/r,dx/r,dz/r)
  const cap=B.waves.filter(w=>w.team!==m.team&&w.f&&along(w,.2)<=1).sort((a,b)=>along(a,.2)-along(b,.2))[0]
  const stop=cap?along(cap,.2):1
  if((B.blasts||[]).some(b=>along(b,.19)<=stop)&&B.dice()===6){m.left=.55;B.sparks.push(m);return false}
  m.x+=dx*stop;m.z+=dz*stop
  if(cap){strip(cap,1);if(!cap.n){B.waves.splice(B.waves.indexOf(cap),1);localThings.splice(localThings.indexOf(cap.tag),1);destroy(cap.tag);cap.left=.55;B.sparks.push(cap)}m.left=.55;B.sparks.push(m);return false}
  if(travel>1.000001)return true
  m.hit=impact(m,t);m.left=.55;B.sparks.push(m);return false
 })
}
function showMine(m,dt){
 const p=m.body.at,k=Math.min(1,dt*9)
 p.x+=(m.x-p.x)*k;p.z+=(m.z-p.z)*k
}
function drawMines(B,dt){
 for(const m of B.mines)showMine(m,dt)
 for(const m of B.waves){
  showMine(m,dt)
  m.tag.at.x=m.body.at.x;m.tag.at.z=m.body.at.z
  const label=title(m);if(m.tag.text!==label)m.tag.text=label
 }
 if(B.sparks.length)B.sparks=B.sparks.filter(m=>{
  showMine(m,dt);m.left-=dt
  if(m.left<=0){localThings.splice(localThings.indexOf(m.body),1);destroy(m.body);return false}
  if(m.left<.3){const size=m.left*(m.hit?1.4:.4);m.body.size=[size,size,size];m.body.glowball=4}
  return true
 })
}
// XR Appendix 5. Each locked pair resolves on both devices together.
const repairs63=['fire','engine','thrusters','prow','port','starboard','dorsal']
const damage63={fire:'Fire',engine:'Engine',thrusters:'Thrust',prow:'Prow',port:'Port',starboard:'Stbd',dorsal:'Dorsal',bridge:'Bridge',collapse:'Shields'}
const mount63=w=>w.mount||({left:'port',right:'starboard',front:'prow'})[w.arc]
const offline63=(s,w)=>!w.mine&&!w.bays&&!!s[mount63(w)]
const flags63=s=>Object.keys(damage63).filter(k=>s[k]).map(k=>damage63[k]+(s[k]>1?'×'+s[k]:'')).join(' ')
function critical63(s,c,roll){
 const mines=s.weapons.some(w=>w.mine),deck=mines||s.weapons.some(w=>w.bays)
 for(;c<=5;c++){
  const key=['dorsal','starboard','port','prow'][c-2],side=c===3||c===4
  if(!s.weapons.some(w=>mount63(w)===key)&&!(side&&deck))continue
  s[key]=(s[key]||0)+1
  return side&&mines?Math.ceil(roll()/2):0
 }
 if(c<=8){const k=c===6?'engine':c===7?'fire':'thrusters';s[k]=(s[k]||0)+1;return c===7?0:1}
 if(c===9&&!s.bridge){s.bridge=1;s.flagRolls=0;s.ld=Math.max(0,s.ld-3);return 0}
 if(c<=10&&!s.collapse&&s.shields){s.collapse=1;s.shields=0;return 0}
 return c===12?roll():Math.ceil(roll()/2)
}
// XR Appendix 5. Resolve a queue, never recursively explode the same ship
// twice. Only the shared dice stream, never display frames, move this state.
function debris66(B,s,n){
 for(let i=0;i<n;i++){const a=2*Math.PI*i/n,d=n===1?radius(s)+.025:i?.17:0;
  (B.blasts??=[]).push({x:s.x+d*Math.cos(a),z:s.z+d*Math.sin(a),age:0})}
}
const fouled66=(B,s)=>(B.blasts||[]).some(b=>dist(b,s)<radius(s)+.09)
function drift66(B){
 for(const s of B.ships)if(s.hulk){const d=(B.dice()+B.dice()+B.dice()+B.dice())*.1;
  const p={x:s.x-Math.sin(s.yaw)*d,z:s.z-Math.cos(s.yaw)*d};
  if(Math.abs(p.x)>6||Math.abs(p.z)>4||through(B,s,p)){s.hulk=0;continue}
  Object.assign(s,p);debris66(B,s,1);s.burn66=s.hulk===2
 }
}
function wrecks66(B,fallen){
 const dice=B.dice,queue=fallen.filter(s=>!s.escort&&!s.fled);let blasts=0;
 for(const s of B.ships)if(s.burn66&&s.hulk){s.burn66=false;queue.push(s)}
 for(const s of queue){
  const v=dice()+dice();if(v<=8){s.hulk=v<=6?1:2;continue}
  s.hulk=0;blasts++;const r=(dice()+dice()+dice())*.1,n=v===12?s.max:Math.ceil(s.max/2);debris66(B,s,n);
  for(const field of ['waves','mines'])B[field]=B[field].filter(m=>{
    if(dist(m,s)>r)return true;
    if(m.tag){const i=localThings.indexOf(m.tag);if(i>=0)localThings.splice(i,1);destroy(m.tag)}
    if(m.body){m.hit=true;m.left=.45;B.sparks.push(m)}return false
  });
  for(const t of B.ships)if(t.hp&&dist(s,t)<=r){let hits=0;for(let i=0;i<n;i++)if(dice()>=4)hits++;
   const stop=block106(B,t,s,hits);hits-=stop;
   let damage=0;for(let i=0;i<hits;i++)if(!t.brace54||dice()<4){damage++;if(!t.escort&&dice()===6)damage+=critical63(t,dice()+dice(),dice)}
   t.hp=Math.max(0,t.hp-damage);if(!t.hp&&!t.escort)queue.push(t)
  }
 }
 return blasts
}
function deckCriticals(B,s){
 if(!s.hp||s.escort)return 0
 const roll=()=>B.dice(),check=()=>roll()===6?critical63(s,roll()+roll(),roll):0
 const fix=()=>{let k=repairs63.find(k=>s[k]);if(!k)return
  for(let i=0;i<Math.ceil((s.hp-s.pending)/(fouled66(B,s)?2:1))&&k;i++)if(roll()===6){s[k]--;k=repairs63.find(key=>s[key])}}
 const raw=s.pending,ordinary=raw-(s.raidLoss73||0);s.raidLoss73=0
 // As on the shared table, old damage gets an extra repair pass.
 const newRaid=s.newRaid80||{};s.newRaid80=null
 for(const k in newRaid)s[k]-=newRaid[k]
 s.pending=0;fix();const old=s.fire||0;s.pending=raw
 for(const k in newRaid)s[k]+=newRaid[k]
 for(let i=0;i<ordinary;i++)s.pending+=check()
 for(let i=0;i<old&&s.pending<s.hp;i++)s.pending+=1+check()
 fix();const fires=s.fire||0
 for(let i=0;i<fires&&s.pending<s.hp;i++)s.pending+=1+check()
 return s.pending-raw
}
// One sweep per locked phase. Movement sweeps the two ship legs against
// stationary markers. In flight, salvo/salvo contacts use relative velocity.
const title=m=>!m.n?'×':m.patrol95?'CAP '+m.n:m.f?'F'+m.f+' B'+(m.n-m.f):(m.raid?'A':m.bomb?'B':'T')+m.n
function strip(m,n){m.n=Math.max(0,m.n-n);m.f=Math.max(0,(m.f||0)-n)}
function launchWave(B,s,t,w,n,mix,raid=false,group=[s]){
 const {team,x,z}=s,bomb=!!w.bays,d=dist(s,t)||1,speed=raid?3:bomb?2:(w.speed||30)/10
 const body=spawn({label:true,glowball:3,at:[1,x,.32,z],size:bomb?[.19,.06,.11]:[.065,.065,.28],rotation:[0,Math.atan2(x-t.x,z-t.z),0],color:team?[.76,.23,25]:[.82,.19,208]})
 const tag=spawn({label:true,at:[1,x,.48,z],style:`font:bold 14px monospace;color:${team?'#ffac92':'#91e5ff'};background:#100d19df;pointer-events:none;`,text:''})
 localThings.push(body,tag)
 const immune=new Set(group)
 if(!bomb)for(const a of (group.length>1?immune:group))for(const b of B.ships)if(b.hp&&b.team===team&&dist(a,b)<=radius(a)+radius(b)+.001)immune.add(b)
 B.waves.push({group,immune,raid,body,tag,x,z,team,n,f:mix?Math.floor(n/2):0,bomb,id:++B.mineId,source:s,target:t,w,born:turn,dx:(t.x-x)*speed/d,dz:(t.z-z)*speed/d,met:new Set()})
}
// Time of first entry, or >1. Marker footprints approximated as discs.
function entry(x,z,u,v){
 const c=x*x+z*z-1,a=u*u+v*v,b=x*u+z*v,k=b*b-a*c
 return c<=1e-7?0:b>=0||k<0?2:(-b-Math.sqrt(k))/a
}
function sweep(h,B,moving,attack,active,mineHit){
 const events=[],waves=B.waves
 for(const m of moving?[...waves,...B.mines]:[active]){
  const mine=!m.w
  if(mine){m.n=1;m.met=new Set()}
  if(moving){m.last=m.met;m.met=new Set()}
  else if(m.bomb){
   if(m.patrol95&&!m.target.hp){m.target=B.ships.find(s=>s.hp&&s.team===m.team);if(!m.target){m.n=0;continue}}
   if(!m.target.hp)m.target=B.ships.filter(t=>t.hp&&t.team!==m.team).sort((a,b)=>dist(a,m)-dist(b,m))[0]
   if(!m.target){m.n=0;continue}
   const k=Math.min(1,(m.raid||m.patrol95?3:2)/(dist(m,m.target)||1));m.dx=(m.target.x-m.x)*k;m.dz=(m.target.z-m.z)*k
  }
  m.stop=1
  const {x,z,dx,dz}=m,r=m.bomb||mine?.1:.125
  if(!moving){
   for(const b of B.blasts||[]){const a=r+.09,f=entry((x-b.x)/a,(z-b.z)/a,dx/a,dz/a);if(f<=1)events.push({m,f,blast:true})}
   for(const a of B.terrain){const w=a.a+r,l=a.b+r,f=entry((x-a.x)/w,(z-a.z)/l,dx/w,dz/l);if(f<=1)events.push({m,f,rock:true})}
   if(!m.bomb){
    const f=Math.min(dx?((dx>0?6:-6)-x)/dx:2,dz?((dz>0?4:-4)-z)/dz:2)
    if(f<=1)events.push({m,f,exit:true})
   }
   for(const q of waves)if(q!==m&&q.n&&(!m.bomb&&!q.bomb||m.bomb!==q.bomb&&(m.f||q.f)||q.team!==m.team&&(m.f||q.f))){
     const a=r+(q.bomb?.1:.125),f=entry((x-q.x)/a,(z-q.z)/a,dx/a,dz/a)
     if(f<=1)events.push({m,q,f})
   }
   if(m.f)for(const q of B.mines)if(q.team!==m.team){const f=entry((x-q.x)*5,(z-q.z)*5,dx*5,dz*5);if(f<=1)events.push({m,q,f,field:true})}
  }
  for(const t of B.ships)if(t.hp){
   const a=radius(t)+r
   if(mine?t.team===m.team:m.patrol95?t!==m.target:m.bomb?t.team===m.team:m.born===turn&&(m.immune.has(t)||m.group.some(a=>!h.arcs(m.w).includes(arc(h,a,t)))))continue
   if(!mine&&moving&&m.last.has(t)&&dist(t,m)<=a+.00001){m.met.add(t);continue}
   if(m.met.has(t))continue
   let f,pose=t
   if(moving){
    const p=course(t,B.books[t.team].online.orders[turn*5+t.j]&7),v=p.pivotAt
    const leg=(i,j)=>entry((i.x-x)/a,(i.z-z)/a,(j.x-i.x)/a,(j.z-i.z)/a)
    let i=t,j=v,k=leg(i,j),second=k>1
    if(second){i=v;j=p;k=leg(i,j)}
    if(k>1)continue
    f=(Number(second)+k)/2;pose={x:i.x+(j.x-i.x)*k,z:i.z+(j.z-i.z)*k,yaw:second?p.yaw:t.yaw}
   }else f=entry((x-t.x)/a,(z-t.z)/a,dx/a,dz/a)
   if(f<=1)events.push({m,f,t,pose})
  }
 }
 events.sort((a,b)=>Math.round(a.f*1e7)-Math.round(b.f*1e7))
 for(const {m,f,q,t,pose,rock,exit,field,blast} of events){
  if(!m.n||q&&!field&&!q.n)continue
  if(blast){if(!m.test95){m.test95=true;if(B.dice()===6)m.n=0}continue}
  if(field){if(m.f&&B.mines.includes(q)){strip(m,1);B.mines.splice(B.mines.indexOf(q),1);q.left=.55;B.sparks.push(q)}continue}
  if(!m.w){m.n=0;m.hit=mineHit(m,t,pose);continue}
  if(m.patrol95&&t){t.cap=(t.cap||0)+m.n;m.n=0;continue}
  if(rock&&m.bomb){for(let i=m.n;i;i--)if(B.dice()===6)strip(m,1)}
  else if(rock||exit)m.n=0
  else if(q){
   if(!m.bomb&&!q.bomb)m.n=q.n=0
   else if(m.bomb&&q.bomb){const n=Math.min(m.n,q.n,Math.max(m.f,q.f));strip(m,n);strip(q,n)}
   else{const fighter=m.bomb?m:q;if(fighter.f){strip(fighter,1);(m.bomb?q:m).n=0}}
   if(!q.n)q.hit=true
  }
  else{
   m.met.add(t)
   const point=moving?m:{x:m.x+m.dx*f,z:m.z+m.dz*f}
   attack(m,t,arc(h,pose,point))
  }
  if(!m.n){m.stop=f;m.hit=!exit}
 }
 if(!moving){active.x+=active.dx*active.stop;active.z+=active.dz*active.stop;active.test95=false}
 if(moving)B.mines=B.mines.filter(m=>{if(m.n)return true;m.left=.55;B.sparks.push(m);return false})
 if(waves.some(m=>!m.n))snapshot(B,moving?'Crossing fire':'Flight paths')
 B.waves=waves.filter(m=>{
  if(m.n)return true
  localThings.splice(localThings.indexOf(m.tag),1);destroy(m.tag);m.left=.55;B.sparks.push(m);return false
 })
}
// One direct-fire priority test per unit. Failing redirects that weapon to its own nearest target.
function pick67(h,B,s,targets,w,checks){
 const legal=targets.filter(q=>bears(h,s,q,w)&&!through(B,s,q)&&(!w.nova||dist(s,q)>=3.25&&dist(s,q)<=14.75&&!B.ships.some(a=>a.hp&&a.team===s.team&&dist(a,q)<radius(a)+.25)));if(!legal.length)return null;
 const target=legal[0];if(w.nova||legal.length===1)return target;
 let near=target;for(const q of legal)if(dist(s,q)<dist(s,near)-.000001)near=q;
 if(near.j===target.j)return target;
 const u=B.units[s.team][s.j];
 if(!checks.has(u))checks.set(u,B.dice()+B.dice()<=leadership(u));
 return checks.get(u)?target:near;
}
function column67(B,s,t,facing,d){
 const base=facing==='wave'?4:t.still67?3:Number(!!t.escort)+(facing==='front'?0:facing==='rear'?1:2);
 const dx=t.x-s.x,dz=t.z-s.z;
 const shift=(B.blasts||[]).some(b=>{const k=Math.max(0,Math.min(1,((b.x-s.x)*dx+(b.z-s.z)*dz)/(dx*dx+dz*dz||1)));return Math.hypot(s.x+dx*k-b.x,s.z+dz*k-b.z)<=.07});
 return Math.min(4,Math.max(0,base+(d>30?1:d<=15?-1:0)+Number(shift)));
}
function salvage75(B){
 const present=[0,1].map(i=>B.ships.some(s=>s.team===i&&s.hp>0));if(present[0]===present[1])return 0;
 const n=B.ships.reduce((p,s)=>p+(s.hulk&&!s.hp&&!s.fled?fractionVP(s.points-(s.officerCost79||0),2):0),0);
 B.score[present[0]?0:1]+=n;return n
}
function nova122(B,s,t,hits,rolls){
 if(reduced(s)||s.hp<=s.max/2)return;
 const d=Math.round(dist(s,t)*10),dice=B.dice,roll=dice();let x=t.x,z=t.z;
 if(rolls[s.team].length<7)rolls[s.team].push(roll);
 if(roll<5){let r=dice();if(d>45)r+=dice();if(d>60)r+=dice();const a=((dice()-1)*6+dice()-1)*Math.PI/18;x+=Math.cos(a)*r*.1;z+=Math.sin(a)*r*.1}
 let struck=false;
 for(const m of B.waves||[])if(!m.bomb&&Math.hypot(m.x-x,m.z-z)<.36){m.n=0;m.f=0;m.stop=0}
 for(const q of B.ships)if(q.hp){const edge=Math.hypot(q.x-x,q.z-z)-radius(q);if(edge>=.25)continue;struck=true;
 const n=edge<.06?dice():1,stop=block106(B,q,s,n);q.pending+=n-stop;hits[1-q.team]+=n-stop}
 if(!struck)(B.blasts??=[]).push({x,z,age:0});
 B.shots.push({s,t:{x,z},delay:B.shots.length*.048});
}
// Keep existing wings unless a new launch actually requires a recall.
function space95(B,team,n){
 let free=0
 for(const s of B.ships)if(s.team===team&&s.hp){free-=s.cap||0;for(const w of s.weapons)if(w.bays)free+=deckPower(s,w)}
 for(const m of B.waves)if(m.team===team&&m.bomb)free-=m.n
 for(const m of [...B.waves])if(free<n&&m.team===team&&m.bomb&&m.born!==turn){const count=Math.min(n-free,m.n);strip(m,count);free+=count;if(!m.n){for(const part of [m.body,m.tag]){destroy(part);localThings.splice(localThings.indexOf(part),1)}B.waves.splice(B.waves.indexOf(m),1)}}
 for(const s of B.ships)if(free<n&&s.team===team&&s.cap){const count=Math.min(n-free,s.cap);s.cap-=count;free+=count}
 return Math.max(0,Math.min(n,free))
}
function wave98(h,B,s,w,old,second=false,checks=new Map(),target=null){
 const options=old.filter(q=>q.team!==s.team&&(B.waves.includes(q)&&q.n>0||B.mines.includes(q))&&bears(h,s,q,w)&&!through(B,s,q)).sort((a,b)=>dist(s,a)-dist(s,b));let t=options[0];if(!t)return false;
 if(target&&!options.includes(target))return false;
 if(target&&target!==t||second&&options[1]){const u=B.units[s.team][s.j];if(!checks.has(u))checks.set(u,B.dice()+B.dice()<=leadership(u));if(checks.get(u))t=target||options[1]}
 let n=w.fp||w.lance;if(s.hp<=s.max/2)n=Math.ceil(n/2);if(reduced(s))n=Math.ceil(n/2);
 if(w.fp)n=h.dice(n,column67(B,s,t,'wave',dist(s,t)*10));
 let hit=false;for(let i=0;i<n;i++){const threshold=w.bomb?4:6;let r=B.dice();if(s.lock54&&r<threshold)r=B.dice();if(r>=threshold)hit=true}
 B.shots.push({s,t:{x:t.x,z:t.z},delay:B.shots.length*.048});
 if(hit){const list=B.waves.includes(t)?B.waves:B.mines;list.splice(list.indexOf(t),1);for(const part of [t.body,t.tag])if(part){const i=localThings.indexOf(part);if(i>=0)localThings.splice(i,1);destroy(part)}}return true
}
function block106(B,t,from,n){
 const marks=B.blasts??=[],r=radius(t)+.07;
 let guard=t.hp<=t.max/2?Math.ceil(t.shields/2):t.shields;
 for(const b of marks)if(dist(b,t)<=r+.00001)guard--;
 const stop=Math.max(0,Math.min(n,guard));
 for(let k=0;k<stop;k++){let pick,best=3;for(let j=0;j<48;j++){
 const a=Math.atan2(from.z-t.z,from.x-t.x)+(j%2?1:-1)*Math.ceil(j/2)*Math.PI/24,b={x:t.x+r*Math.cos(a),z:t.z+r*Math.sin(a)};
 const cost=Number(marks.some(m=>dist(m,b)<.14))+2*Number(B.ships.some(s=>s!==t&&s.hp&&dist(s,t)>radius(s)+radius(t)+.001&&dist(s,b)<radius(s)+.07));if(cost<best){pick=b;best=cost;if(!cost)break}}
 marks.push(pick)}return stop
}
function clear106(B){const a=B.dice(),b=B.dice();let left=a+b;B.blasts=(B.blasts||[]).filter(m=>!left||B.ships.some(t=>(t.hp||t.hulk)&&dist(m,t)<=radius(t)+.07001)||!(left--));return ` · Blast ${a}+${b}: ${a+b-left} cleared`}
function resolve(h,B){
 const order=s=>B.books[s.team].online.orders[turn*5+s.j]
 const dice=B.dice;const hits=[0,0],rolls=[[],[]];let launched=0
 for(const s of B.ships){if(s.hp>0&&!(turn%2))s.finish=-1;s.guard=s.hp<=s.max/2?Math.ceil(s.shields/2):s.shields;s.pending=0;s.track=null;s.cap??=0}
 // CAP screens first. Mines and salvos share turret tracking; attacking craft do not.
 let stopped=0,massed=0,passes=0,contacts=0,mineHits=0
 const guns=q=>q.hp<=q.max/2?Math.ceil(q.turrets/2):q.turrets
 function flak(t,kind){
  if(t.track&&t.track!==kind)return 0
  const helpers=B.ships.filter(q=>q!==t&&q.team===t.team&&q.hp>q.max/2&&guns(q)&&(!q.track||q.track===kind)&&dist(q,t)<=radius(q)+radius(t)+.001).slice(0,3)
  t.track=kind;for(const q of helpers)q.track=kind
  massed+=helpers.length
  let kills=0;for(let i=0;i<guns(t)+helpers.length;i++)if(dice()>=4)kills++
  return kills
 }
 function contact(m,t,face){
  if(t.cap){const killed=m.bomb?Math.min(t.cap,m.n):1;t.cap-=killed;stopped+=killed;strip(m,m.bomb?killed:m.n);if(!m.n)return}
  strip(m,flak(t,m.bomb?'craft':'salvo'))
  if(m.raid){t.raids70=(t.raids70||0)+m.n;m.n=0;return}
  const armor=m.bomb?Math.min(t.armor,t.armorRear??6,t.armorFront??6):face==='front'?(t.armorFront??t.armor):face==='rear'?(t.armorRear??t.armor):t.armor
  let n=m.n
  if(m.bomb){n=0;for(let i=0;i<m.n-m.f;i++)n+=i<m.f&&guns(t)?3:Math.max(0,dice()-guns(t));passes+=n;m.n=m.f=0}
  for(let i=0;i<n;i++)if(dice()>=armor){if(!m.bomb&&t.team===m.team&&m.team===B.side&&m.source!==t)medal('woops');tagLoss(t,m.team===t.team?-1:m.bomb?3:1,1);t.pending++;hits[1-t.team]++;if(!m.bomb)m.n--}
 }
 let detonations=0
 function mineHit(m,t,pose=t){
  contacts++
  if(t.cap){t.cap--;stopped++;return false}
  const facing=arc(h,pose,m),armor=facing==='front'?(t.armorFront??t.armor):facing==='rear'?(t.armorRear??t.armor):t.armor
  detonations++;const n=flak(t,'salvo')?4:8
  for(let i=0;i<n;i++)if(dice()>=armor){tagLoss(t,4,1);t.pending++;hits[m.team]++;mineHits++}
  return true
 }
 if(!(turn%2)){
  drift66(B)
  const checks=B.units.map(fleet=>reload(B,fleet,order))
  sweep(h,B,true,contact,null,mineHit)
  moveDuel(B,order,checks)
  // Both movement books are locked. No crossing or asteroid hit carries into the fire orders.
  const old=B.ships.map(s=>s.hp),fallen=[]
  for(const s of B.ships){
   if(!s.hp){s.pending=0;continue}
   const n=s.impact||0;s.impact=0
   let loss=s.pending+n-(n?block106(B,s,s,n):0);s.pending=0
   if(s.brace54){let saves=0;for(let i=0;i<loss;i++)if(dice()>=4)saves++;loss-=saves}
   let extra=0;if(!s.escort)for(let i=0;i<loss;i++)if(dice()===6)extra+=critical63(s,dice()+dice(),dice)
   s.hp=Math.max(0,s.hp-loss-extra);if(s.hp)s.finish=-1;else fallen.push(s)
  }
  if(fallen.length&&wrecks66(B,fallen))h.play('boom',.65)
  const lost=[0,0];let hurt=false
  B.ships.forEach((s,i)=>{if(!s.fled){lost[s.team]+=old[i]-s.hp;if(!s.escort&&s.hp&&s.hp<=s.max/2&&old[i]>s.max/2)hurt=true}})
  if(lost[0]+lost[1]){B.log+=` · hull lost ${lost.join(' : ')}`;if(seat.online.count===turn+1)h.play(hurt?'klaxon':'hit',.65)}
  if([0,1].some(team=>!B.ships.some(s=>s.team===team&&s.hp))){scoreDuel1003(B);salvage75(B);verdict1003(B)}
  return
 }
 const old98=[...B.waves,...B.mines],priority67=new Map(),before=B.waves.length,volleys=[]
 for(const s of B.ships)if(s.hp){
 const code=order(s)&255,aim107id=order(s)>>>8,pick=(code&7)-1,cover=(code>>3)&7
 const targets=B.ships.filter(t=>t.hp&&t.team!==s.team).sort((a,b)=>Number(b.j===pick)-Number(a.j===pick)||dist(s,a)-dist(s,b))
 for(const w of s.weapons){
 if(offline63(s,w))continue
 if(w.mine||w.bays){
  const n=reduced(s)?Math.ceil(deckPower(s,w)/2):deckPower(s,w)
  if(!n||!w.loaded||(code&64))continue
  if(w.mine){launch(B,s,n);launched+=n;w.loaded=false;continue}
  if(cover&&cover<=5){
   const ally=B.units[s.team][cover-1]?.find(q=>q.hp&&dist(s,q)<=4)??s
   const k=space95(B,s.team,n);if(!k)continue
   if(dist(s,ally)<=radius(ally)+.1)ally.cap+=k
   else{launchWave(B,s,ally,w,k,false);const m=B.waves.at(-1);m.f=k;m.patrol95=true}
   w.loaded=false;continue
  }
 }
 if(w.torp&&(!w.loaded||(code&128)))continue
 if(w.torp||w.bays){
  const t=targets.find(q=>w.bays||dist(s,q)>.00001&&h.arcs(w).includes(arc(h,s,q)))
  if(!t)continue
  const raw=w.bays?deckPower(s,w):s.hp<=s.max/2?Math.ceil(w.torp/2):w.torp,n=reduced(s)?Math.ceil(raw/2):raw
  if(w.torp){volleys.push({s,t,w,n});w.loaded=false;continue}
  const slots=space95(B,s.team,n);if(!slots)continue
  launchWave(B,s,t,w,slots,w.bays&&cover===6,!!w.bays&&cover===7);w.loaded=false;continue
 }
 if((pick===5||pick===6)&&!w.nova&&(w.fp||w.lance)&&wave98(h,B,s,w,old98,pick===6,priority67,aim107id?old98[aim107id-1]:null))continue
 const t=pick67(h,B,s,targets,w,priority67);if(!t)continue
 const facing=arc(h,t,s),armor=facing==='front'?(t.armorFront??t.armor):facing==='rear'?(t.armorRear??t.armor):t.armor,d=dist(s,t)*10
 let n=w.lance||w.torp||w.bays||1,threshold=w.lance||w.bomb?4:armor
 const fp=s.hp<=s.max/2?Math.ceil(w.fp/2):w.fp
 if(w.fp)n=h.dice(reduced(s)?Math.ceil(fp/2):fp,column67(B,s,t,facing,d))
 if(!w.fp&&s.hp<=s.max/2)n=Math.ceil(n/2)
 if(reduced(s)&&!w.fp)n=Math.ceil(n/2)
 if(w.nova){nova122(B,s,t,hits,rolls);continue}
 let damage=0;for(let i=0;i<n;i++){let r=dice();if(s.lock54&&!w.nova&&r<threshold)r=dice();if(rolls[s.team].length<7)rolls[s.team].push(r);if(r>=threshold)damage+=w.nova?dice():1}
 if(!w.torp&&!w.bays){const stopped=block106(B,t,s,damage);damage-=stopped}
 tagLoss(t,w.torp?1:w.bays?3:0,damage);t.pending+=damage;hits[s.team]+=damage
 B.shots.push({s,t,delay:B.shots.length*.048})
 }}
 // Locked orders: same squadron, same target, compatible initial run.
 for(const a of volleys){
  if(a.sent)continue
  const group=[a.s];let power=a.n,origin=a.s;a.sent=true
  for(let j=0;j<group.length;j++)for(const b of volleys){
   if(b.sent||a.t!==b.t||b.s.team!==a.s.team||b.s.j!==a.s.j||group.includes(b.s)||b.w.arc!==a.w.arc||b.w.speed!==a.w.speed)continue
   if(dist(group[j],b.s)>radius(group[j])+radius(b.s)+.001)continue
   const o=dist(b.s,a.t)>dist(origin,a.t)?b.s:origin,k=(a.w.speed||30)/10/dist(o,a.t),end={x:o.x+(a.t.x-o.x)*k,z:o.z+(a.t.z-o.z)*k}
   if([...group,b.s].some(s=>!h.arcs(a.w).includes(arc(h,s,end))))continue
   group.push(b.s);b.sent=true;power+=b.n;origin=o
  }
  launchWave(B,origin,a.t,a.w,power,false,false,group)
 }
 if(launched||before<B.waves.length){
  B.log=`Launch · ${B.waves.length-before} flights · ${launched} mines`
  snapshot(B,'Ordnance')
 }
 // Locked rounds have no active player. Rotate initiative by round, not local seat.
 const first=(turn>>1)&1
 for(const side of [first,1-first]){
  hunt(B,mineHit,side)
  for(const m of [...B.waves])if(m.n&&m.team===side)sweep(h,B,false,contact,m,mineHit)
  snapshot(B,'Flight · '+B.names[side])
 }
 // End phase: commit only once both fleets have fired, including fatally hit ships.
 let critical=0,saved=0
 for(const s of B.ships)if(s.brace54){let stop=0;for(let i=0;i<s.pending;i++)if(dice()>=4)stop++;saved+=stop;s.pending-=stop;if(s.pending<s.hp)s.finish=-1;hits[1-s.team]=Math.max(0,hits[1-s.team]-stop)}
 let raids70=0
 for(const s of B.ships)if(s.raids70){
  for(let j=0;j<s.raids70;j++){
   const v=dice();if(v<(s.escort?4:2))continue
   if(s.brace54&&dice()>=4){saved++;continue}
   raids70++;const before80=repairs63.map(k=>s[k]||0),harm=s.escort?1:critical63(s,v,dice);
   for(let i=0;i<repairs63.length;i++){const k=repairs63[i],delta=(s[k]||0)-before80[i];if(delta){s.newRaid80??={};s.newRaid80[k]=(s.newRaid80[k]||0)+delta}}
   tagLoss(s,2,harm);s.pending+=harm;s.raidLoss73=(s.raidLoss73||0)+harm;hits[1-s.team]+=harm
  }
  s.raids70=0
 }
 const healthy105=B.ships.filter(s=>!s.escort&&s.hp>s.max/2);B.score=[0,0];const fallen=[];for(const s of B.ships)if(s.hp){critical+=deckCriticals(B,s);s.hp=Math.max(0,s.hp-s.pending);s.pending=0;if(!s.hp)fallen.push(s)}
 const detonated=wrecks66(B,fallen);if(healthy105.some(s=>s.hp>0&&s.hp<=s.max/2)&&seat.online.count===turn+1)h.play("klaxon")
 scoreDuel1003(B)
 B.log=`End ${1+(turn>>1)} · hull ${hits.join(' : ')} · CAP ${stopped}${saved?` · saved ${saved}`:''}`+(launched||contacts||B.mines.length?` · mines +${launched} / ${contacts} close / ${mineHits} hits`:` · ${B.waves.length} flying · bombs ${passes}`)+(critical?` · critical +${critical}`:'')
 B.log+=clear106(B);const salvage=salvage75(B);if(salvage)B.log+=` · salvage +${salvage} VP`
 if(raids70)B.log+=' · raids '+raids70
 if(priority67.size)B.log+=' · Priority '+[...priority67.values()].filter(Boolean).length+'/'+priority67.size+' passed';
 if(detonated){B.log+=' · '+detonated+' drive blast'+(detonated===1?'':'s');h.play('boom',.65)}else if(detonations)h.play('hit',.6)
 if(turn===15||[0,1].some(i=>!B.ships.some(s=>s.team===i&&s.hp)))verdict1003(B)
 h.play('gun',.7)
}
function verdict1003(B){B.end=B.score[0]===B.score[1]?'Draw':B.score[B.side]>B.score[1-B.side]?'Victory':'Defeat'}
function scoreDuel1003(B){
 B.score=[0,0]
 for(const fleet of B.units)for(const group of fleet){
 const lead=group[0],enemy=1-lead.team
 const loss79=s=>s.bridge||(!s.hp&&!s.fled)?s.officerCost79||0:0
 for(const s of group)if(loss79(s))s.flagRolls=0
 if(lead.escort){const lost=group.filter(s=>!s.hp&&!s.fled).length,pts=group.reduce((a,s)=>a+s.points,0)
 B.score[enemy]+=squad79(pts,group.reduce((n,s)=>n+loss79(s),0),group.length,lost,group.every(s=>!s.hp))}
 else for(const s of group){const hp=s.hp||s.fled;B.score[enemy]+=officer79(s.points,loss79(s),!hp,hp<=s.max/2,s.fled)}
 }
}
let held=[]
const courses=['Ahead','Port','Starboard','Half','Hold']
function table(h,B,dt){
 B.waves??=[];B.mines??=[];B.sparks??=[];B.mineId??=0
 const {side,books,ships,units}=B,other=books[1-side],small=canvas.width<650
 if(!other.online||other.online.quit||!other.player){
 if(!B.end&&!other.online?.quit)for(const q of having('online'))if(q!==seat&&q.player&&!q.online.quit&&q.online.salt===seat.online.foe&&q.online.foe===seat.online.salt){books[1-side]=q;seat.online.peer=q;return}
 grace+=dt;if((grace>60||other.online?.quit)&&!B.end){B.end='Opponent left';seat.online.quit=true;const r=logbook();if(r)r.foe=0}
 }else grace=0
 if(!B.end&&!grace&&books.every(q=>q.online?.count>turn)){
 if(!turn)snapshot(B,'Deployment');resolve(h,B);if(seat.online.count>turn+1)B.shots=[];snapshot(B,turn%2?'Fire · End phase':'Movement');turn++;held=[];retreat=false;patrol=false;coverPick=[];aim107=[];draft=[];chosen=0;confirm=false;h.play('clank',.6)
 }
 const firing=turn%2,locked=seat.online.count>turn||!!B.end
 const own=units[side],enemy=units[1-side],live=u=>u.some(q=>q.hp)
 if(!live(own[chosen]))chosen=Math.max(0,own.findIndex(live))
 if(!firing)for(const s of ships){s.lock54=false;s.boost=0;s.retros=true}
 const m=h.marks;m.fill(0);m.set([6,4,.17,time.now],16);for(let i=0;i<40;i++)m[34+i*4]=-1;for(let i=50;i<56;i++)m[i*4+3]=-1
 const mark=own[chosen].find(s=>s.hp)
 if(mark&&!locked){if(!firing){const p=course(mark,draft[chosen]||0,(held[chosen]&56)===40?14:0,true);m.set([p.x,p.z,.22,1],200)}else{const r={front:0,left:0,right:0,rear:0};for(const w of mark.weapons)if(!w.mine&&!w.bays&&!offline63(mark,w))for(const a of h.arcs(w))r[a]=Math.max(r[a],(w.range||w.speed||30)*.1);m.set([mark.x,mark.z,mark.yaw,2]);m.set([r.front,r.left,r.right,r.rear],8)}}
 ships.forEach((s,i)=>{
 if(!s.hp){if(s.hulk){s.t.at.x=s.tag.at.x=s.x;s.t.at.z=s.tag.at.z=s.z;s.t.at.y=.13;s.t.rotation.z=.55;s.tag.at.y=.4;s.tag.text=s.hulk===2?'BURNING HULK':'HULK'}else s.t.at.y=s.tag.at.y=-30;return}
 const k=Math.min(1,dt*6);s.tag.at.x=s.t.at.x+=(s.x-s.t.at.x)*k;s.tag.at.z=s.t.at.z+=(s.z-s.t.at.z)*k;s.t.rotation.y+=(s.yaw-s.t.rotation.y)*k
 const tag=`${s.j+1} · ${s.hp}/${s.max}${s.weapons.some(w=>w.mine)?' ✦':''}${flags63(s)?' !':''}`;if(s.tag.text!==tag)s.tag.text=tag
 m.set([s.x,s.z,s.team+radius(s),s.team===side?s.j===chosen?1:0:draft[chosen]===s.j+1&&firing?2:0],32+i*4)
 })
 const dust=B.dust66??=[];while(dust.length<(B.blasts?.length||0)){
  const q=spawn({label:true,glowball:2.1,at:[1,0,-30,0],size:[.14,.04,.14],color:[.75,.19,45]});dust.push(q);localThings.push(q)
 }
 for(let i=0;i<dust.length;i++){const b=B.blasts[i],p=dust[i].at;p.y=b?.055:-30;if(b){p.x=b.x;p.z=b.z}}
 drawMines(B,dt)
 B.shots=B.shots.filter(q=>{q.delay-=dt;if(q.delay>0)return true;h.beam(q.s,q.t,0);return false})
 gpu.writeBuffer(m)
 if(!locked&&!grace&&pointer.down&&!B.down){const p=h.pick();if(p){const near=ships.filter(s=>s.hp).sort((a,b)=>dist(a,{x:p[0],z:p[1]})-dist(b,{x:p[0],z:p[1]}))[0];if(near&&Math.hypot(p[0]-near.x,p[1]-near.z)<.5){if(patrol&&near.team===side){if(dist(near,mark)<=4)coverPick[chosen]=near.j+1;}else if(near.team===side)chosen=near.j;else if(firing)draft[chosen]=near.j+1}}}B.down=pointer.down
 const top='top:calc(env(safe-area-inset-top) + 8px);',mid='left:50%;transform:translateX(-50%);',bot=n=>`bottom:calc(env(safe-area-inset-bottom) + ${n}px);`
 const rival=small?B.names[1-side]:other.player?.name||'Rival',ownName=B.names[side].toUpperCase()+' • YOU'
 box('status',`${side?rival:ownName} / ${side?ownName:rival} · ${B.score.join(' : ')} VP\n${B.rating?B.end+" · Elo "+B.rating:B.end||grace>0&&'Waiting for signal · '+Math.ceil(60-grace)+'s'||`Round ${1+(turn>>1)} / 8  ·  ${firing?'FIRE':'MOVE'}  ·  ${locked?'Awaiting rival':other.online?.count>turn?'Rival ready':'Your orders'}`}\n${B.log||B.price+' : '+B.price+'   •   simultaneous orders'}`,top+mid+'width:min(70%,470px)')
 if(box('leave',B.end&&B.rec?.film?'Replay / exit':B.end?'Exit':confirm?'Confirm':'Leave',top+'left:6px;width:15%;max-width:84px',true,'#ffad97')){if(B.end||confirm){if(B.rec?.film)duelResult(B.rec.film,true);seat.online.quit=true;seat.ends=time.now+2;seat=null;exit();return}confirm=true}
 if(B.end){box('result',`${B.end.toUpperCase()}\n${B.names[0]} ${B.score[0]}  :  ${B.score[1]} ${B.names[1]}`,mid+'top:45%;width:270px;font-size:18px');return}
 if(locked||grace)return
 if(!mark){for(let j=0;j<5;j++)seat.online.orders[turn*5+j]=0;seat.online.count=turn+1;record(B);return}
 const label=u=>small?u[0].cls.slice(0,4).toUpperCase():u[0].cls.toUpperCase(),gap=small?43:48
 const group=own[chosen],eligible=j=>(patrol?own:enemy)[j].some(q=>q.hp&&(!patrol||dist(mark,q)<=4))
 const bay=mark.weapons.find(w=>w.bays||w.mine),power=bay&&(reduced(mark)?Math.ceil(deckPower(mark,bay)/2):deckPower(mark,bay))
 const torps=group.some(q=>q.hp&&q.weapons.some(w=>w.torp)),loaded=group.some(q=>q.hp&&q.weapons.some(w=>w.torp&&w.loaded))
 const chip=(id,text,ready,half,second=false)=>box(id,text,bot(62+gap*2)+(half?`left:${second?46:3}%;width:42%;`:mid+'width:min(74%,340px);')+'padding:9px 1px',true,ready?ice:'#ffb58f')&&ready
 const request=j=>(held[j]||0)&56,straight=j=>[16,40].includes(request(j))
 const heldBit=bit=>!!(held[chosen]&bit)
 if(!firing){
  const key=request(chosen),seq=empty(group)?[0,8,16,32,40,48]:[0,16,32,40,48]
  const text=({8:'Skip',16:'Lock On',32:'Brace',40:'All Ahead Full',48:'Burn Retros'})[key]||(empty(group)?'Reload':'No order')
  const flag=key!==8&&(key||empty(group))&&flagship(own)
  if(chip('reload',text+' · Ld '+leadership(group)+' ↻',true,!!flag)){
    const next=seq[(seq.indexOf(key)+1)%seq.length];held[chosen]=next
    if(next===40||next===48||draft[chosen]===4||next===16&&![0,3].includes(draft[chosen]))draft[chosen]=next===48?4:0
  }
  if(flag&&chip('retry',heldBit(64)?'★ Retry on fail':'☆ Save reroll',true,true,true))held[chosen]^=64
 }else if(firing){
  if(bay){
   const name=bay.mine?'Mines':'360° Bays',ready=bay.loaded&&power>0
   const mode=!power?'Damaged':!bay.loaded?'Empty':heldBit(64)?'Hold':bay.mine?'Launch':coverPick[chosen]===7?'A 30cm':coverPick[chosen]===6?'F+B':coverPick[chosen]?'CAP '+coverPick[chosen]:'B 20cm'
   if(chip('cap',`${name} ${power} · ${mode}${ready?' ↻':''}`,ready,torps)){
    if(!bay.mine&&!heldBit(64)&&!coverPick[chosen])coverPick[chosen]=power>=2?6:7
    else if(coverPick[chosen]===6)coverPick[chosen]=7
    else if(coverPick[chosen]===7)coverPick[chosen]=chosen+1
    else{held[chosen]^=64;coverPick[chosen]=0}
   }
  }
  if(torps&&chip('fish',`T 30cm · ${!loaded?'Empty':heldBit(128)?'Hold ↻':'Launch ↻'}`,loaded,!!bay,true))held[chosen]^=128
 }
 patrol=firing&&!!bay?.bays&&coverPick[chosen]>0&&coverPick[chosen]<=5&&!heldBit(64)
 const all107=[...B.waves,...B.mines],marks107=all107.filter(q=>q.team!==B.side&&all107.indexOf(q)<255&&group.some(s=>s.hp&&s.weapons.some(w=>(w.fp||w.lance)&&!w.nova&&!offline63(s,w)&&bears(h,s,q,w)&&!through(B,s,q))));
 const focus107=draft[chosen]===6?aim107[chosen]:null;
 if(firing&&marks107.length&&box('screen98',focus107?`${B.mines.includes(focus107)?'MINE':focus107.bomb?'CRAFT':'TORPS'} ${marks107.indexOf(focus107)+1}/${marks107.length} · ${Math.round(dist(mark,focus107)*10)}cm ↻`:draft[chosen]===6?'WAVES · NEAREST ↻':'WAVES',bot(111+gap*2)+'left:12px;padding:7px 11px;',true,draft[chosen]===6?gold:ice)){
 const next=draft[chosen]!==6?-1:marks107.indexOf(focus107)+1;draft[chosen]=next>=marks107.length?0:6;aim107[chosen]=marks107[next]}
 const hint=focus107?'Ld or nearest · spare guns at ships':firing&&draft[chosen]===7?'2nd in arc · Ld or nearest':firing&&draft[chosen]===6?'Nearest wave · spare guns at ships':!firing&&request(chosen)===40?'Straight +4D6 · ghost +14 · half guns':!firing&&request(chosen)===48?'Hold · fail → Half · half guns':!firing&&request(chosen)===32?'4+ save · half guns & launch':!firing&&request(chosen)===16?'Straight · reroll misses':coverPick[chosen]===7?'Assault boats · raids at End':coverPick[chosen]===6?'Fighters lead · paired bombs 3':patrol?'CAP ≤ 40cm · guns: '+(draft[chosen]||'nearest'):firing?group.reload?group.reload+' · pick target':bay?.mine&&bay.loaded?'Mines hunt 10cm · pick gun target':torps?'T straight · rocks stop salvos':bay?.bays?'B pursues · hits first enemy':'Priority · other guns fire nearest':warning(group,draft[chosen]||0)?'Risk of exit • concedes VP':group.some(s=>s.hp&&crosses(B,s,course(s,draft[chosen]||0)))?'Rocks • test Ld or D6 hits':'Orders 1–5 · failure stops checks'
 box('help',`${chosen+1} · ${mark.name}${mark.cap?' · CAP '+mark.cap:''}${flags63(mark)?' · '+flags63(mark):''}   /   ${hint}`,mid+bot(20+gap*2)+'width:min(96%,670px);padding:5px 2px',false,ice)
 own.forEach((u,j)=>{
  const mine=u[0].weapons.some(w=>w.mine)
  const state=!live(u)?u.some(s=>s.fled)?'Out':'Lost':firing&&draft[j]===7?'Wave 2':firing&&draft[j]===6?'Waves':firing?coverPick[j]===7?'Raid':coverPick[j]===6?'F+B':coverPick[j]?`CAP ${coverPick[j]}`:draft[j]?`→ ${draft[j]}`:'Nearest':warning(u,draft[j]||0)?'EXIT !':courses[draft[j]||0]+(request(j)===40?' +':request(j)===48?' R':request(j)===16?' L':request(j)===32?' B':empty(u)?held[j]&8?' –':' ↻':'')
  if(box('g'+j,`${j+1} ${label(u)}${mine?' ✦':''}\n${state}`,bot(10+gap)+`left:calc(${j*20+.25}% - env(safe-area-inset-right) * ${j*.2});width:calc(19.5% - env(safe-area-inset-right) * .2);padding:3px 0`,true,!live(u)?'#807984':j===chosen?gold:ice)&&live(u))chosen=j
 })
 const legal=j=>request(chosen)===40?j===0:mark.engine&&[1,2].includes(j)?false:!straight(chosen)||[0,3].includes(j)
 for(let j=0;j<5;j++){if(box('o'+j,firing?eligible(j)?`${j+1} ${label((patrol?own:enemy)[j])}`:`${j+1} —`:!legal(j)?'—':small&&j===2?'Stbd':courses[j],bot(6)+`left:${j*16+.3}%;width:15.5%;overflow:hidden`,true,firing&&!eligible(j)?'#796e83':(patrol?coverPick[chosen]:draft[chosen]||0)===j+firing?gold:'#ccbfcf'))if(firing?eligible(j):legal(j)){if(patrol)coverPick[chosen]=j+1;else {draft[chosen]=j+firing;if(!firing&&(j===4)!==(request(chosen)===48))held[chosen]=j===4?48:0}}}
 const leaving=!firing&&own.some((u,j)=>warning(u,draft[j]||0));if(!leaving)retreat=false
 if(box('lock',retreat?'EXIT ✓':'LOCK ✓',bot(6)+(canvas.width<600?'right:.4%;width:19%;':'right:env(safe-area-inset-right);width:calc(19% - env(safe-area-inset-right));')+'padding-left:0;padding-right:0',true,ice)){
 if(leaving&&!retreat){retreat=true;return}
 for(let j=0;j<5;j++)seat.online.orders[turn*5+j]=(draft[j]||0)+(firing?8*(coverPick[j]||0):0)+(held[j]||0)+(firing&&draft[j]===6?256*(all107.indexOf(aim107[j])+1):0)
 seat.online.count=turn+1;record(B);h.play('clank',.7)
 }
}
import {cabinet,showCabinet} from './cabinet.js'
let inCase=false
function medalsMenu84(h){
 if(!box('medals','MEDALS',canvas.height<540&&canvas.width>=600?'bottom:14px;left:14px;width:92px;':`bottom:calc(env(safe-area-inset-bottom) + 15px);left:${canvas.width<550?94:292}px;width:${canvas.width<550?76:105}px;`,true))return false
 h.clear();showCabinet(1);inCase=true;return true
}
let shelf109={maps:[],fleets:[],duels:[]},loaded109=false,writing109=false,page109='',notice109='',mask109=0,role109=0,proposal109=0,at109=0,custom109=true,defaults109=true,tab109=0
const clone109=x=>JSON.parse(JSON.stringify(x)),key109='tactica-workshop-109'
async function read109(){try{const data=await storage.read(key109);if(data)shelf109=JSON.parse(new TextDecoder().decode(data));loaded109=true}catch{notice109='Cannot read device library'}}
if(typeof storage!=='undefined')read109()
async function save109(k,v){if(!loaded109||writing109)return;writing109=true;const next=clone109(shelf109);next[k].unshift(clone109(v));try{await storage.write(key109,JSON.stringify(next));shelf109=next;notice109='Saved on this device';at109=0}catch{notice109='Save failed'}writing109=false}
function agreed109(a,b){return a.online.vote109===1&&b.online.vote109===1?(a.online.map109||b.online.map109):0}
function grid109(mask,pos,edit){for(let i=0;i<24;i++)if(box('cell'+i,mask&(1<<i)?'◆':'·',pos(2+Math.floor(i/8))+`left:${8+i%8*10}%;width:9%;padding:6px 0;`,edit,mask&(1<<i)?gold:ice)&&edit)mask109^=1<<i}
function library109(h){const g=h.g,bb=g.build,short=canvas.height<490,gap=Math.min(54,(canvas.height-14)/9),y=(canvas.height-9*gap)/2,w=Math.min(canvas.width-66,510),x=Math.max(9,(canvas.width-w-46)/2)
 const pos=(i,t=0)=>`top:${y+i*gap}px;left:${x+(t===2?w*.51:0)}px;width:${t?w*.49:w}px;max-height:${gap-2}px;overflow:hidden;padding:${short?4:9}px 1px;`,tap=(k,l,i,t=0,c=ice)=>box('lib'+k,l,pos(i,t),true,c)
 h.clear();h.refresh109();box('libbg','','inset:0;background:#080713ee;')
 if(page109==='editor'){
 box('libhead','✦   EDITOR   /   DEVICE LIBRARY',pos(0));if(tap('fleet','EDIT FLEETS   ·   FLEET LIBRARY',2)){page109='';g.library109=true;h.editor()}
 if(tap('maps','CREATE MAP   ·   ASTEROID FIELDS',3)){mask109=0;page109='map'}
 if(tap('duels','EDIT DUEL FLEETS   ·   1,000 PTS',4)){page109='';selecting=true;logbook().route=4}
 if(tap('load','FLEET BATTLE MAP   ·   '+(g.map109?'CUSTOM':'RANDOM'),6))page109='maps'
 if(tap('back','◂ TITLE',8)){page109='';home110=true};return true}
 if(page109==='map'||page109==='maps'){
 const editing=page109==='map',maps=shelf109.maps;box('libhead',editing?'TAP TO PLACE OR REMOVE ASTEROIDS':'FLEET BATTLE   /   '+(mask109?'MAP '+(maps.length-maps.indexOf(mask109)):'RANDOM'),pos(0));grid109(mask109,pos,editing)
 if(editing){if(tap('save','SAVE AS NEW',6,1,gold)&&mask109&&!maps.includes(mask109))save109('maps',mask109);if(tap('clear','CLEAR',6,2))mask109=0}
 else{if(tap('next','NEXT MAP ↻',5,1))mask109=maps[maps.indexOf(mask109)+1]||0;if(tap('use','USE IN SOLO',5,2,gold)){g.map109=mask109;page109=''}if(tap('revise','EDIT COPY',6))page109='map'}
 box('notice',notice109||maps.length+' saved maps',pos(7));if(tap('back','◂ EDITOR',8))page109='editor';return true}
 const b=bb.lists[bb.side],label=id=>fleetNames1002[id]?.[1]||h.lists[id]?.name||'Fleet'
 const toggle=(k,name,on,t)=>tap(k,(on?'☑  ':'☐  ')+name,0,t,on?gold:ice)
 if(toggle('c','Custom',custom109,1)){custom109=!custom109;at109=0;notice109=''}
 if(toggle('d','Defaults',defaults109,2)){defaults109=!defaults109;at109=0;notice109=''}
 const rows=[]
 if(custom109)shelf109.fleets.forEach((f,i)=>rows.push([f.fleetTitle1002||fleetNames1002[f.list]?.[0]||label(f.list),f.list,()=>clone109(f),'Copy '+(shelf109.fleets.length-i)]))
 if(defaults109){
  const groups=new Map();
  for(const id in h.lists){const branch=h.treeOf(id).join('/');if(!groups.has(branch))groups.set(branch,[]);groups.get(branch).push(id)}
  for(const lists of groups.values())for(const id of lists){
   rows.push([fleetNames1002[id]?.[0]||label(id),id,()=>h.defaults(id),''])
   for(const [k,name,n=1] of h.owners)if(k===id)rows.push([name,id,()=>h.ownerFleet(bb.side,id,n),'★'])
  }
 }
 const pages=Math.ceil(rows.length/4);if(!pages||!Number.isFinite(at109))at109=0;else at109%=pages
 for(let i=0;i<4;i++){
  const r=rows[at109*4+i];if(!r)continue
  const [name,id,get,origin]=r,f=get();f.team=bb.side
  const sub=label(id)+'   ·   '+h.buildPts(f)+' pts'+(origin&&origin!=='★'?'   ·   '+origin:'')
  const look=`height:${gap-4}px;padding:0 4px;display:flex;align-items:center;justify-content:center;line-height:1.32;font-size:${Math.min(15,Math.floor((gap-5)/2.8),Math.max(11,Math.floor(w/23)))}px;background:linear-gradient(105deg,#211927,#312334,#191622);color:#ffe4ad;`
  if(box('libfleetrow'+i,(origin==='★'?'★  ':'')+name+'\n'+sub,pos(i+1),true,gold,look)){
   f.fleetTitle1002=name;bb.lists[bb.side]=f;g.library109=false;bb.pick=null;bb.inspect1002=null;bb.resetScroll1002=true;notice109='';h.play('clank',.55);return true
  }
 }
 if(!pages)box('none109',custom109?'No custom fleets saved yet.\nTick Defaults to start from a fleet.':'Tick Custom or Defaults to show fleets.',pos(2)+'max-height:none;')
 if(pages>1){if(tap('pr','◂   '+(at109+1)+' / '+pages,5,1))at109=(at109+pages-1)%pages;if(tap('ne','NEXT ▸',5,2))at109=(at109+1)%pages}
 if(tap('save','SAVE NEW   ·   '+label(b.list)+'   /   '+h.buildPts(b),6,0,gold)){if(b.service)notice109='Select a non-campaign fleet';else{custom109=true;save109('fleets',b)}}
 if(tap('back','◂ KEEP EDITING',8,1))g.library109=false;if(tap('out',g.edit109?'EDITOR':'LIST RULES',8,2)){g.library109=false;if(g.edit109){g.edit109=false;g.phase='scenario';g.scen=g.old109;g.build=null;page109='editor'}else bb.pick={exp:'IMPERIUM'}}
 box('notice',notice109||((defaults109?'★  '+h.owners.length+' by @thepangaean    ·    ':'')+shelf109.fleets.length+' saved'),pos(7));return true}
// Display names only: old device copies still use their original list keys.
const fleetNames1002={
 gothic:['Battlefleet Gothic','Gothic Sector'],armageddon:['The Steel Vigil','Armageddon Sector'],bastion:['Wardens of the Gate','Bastion Fleets'],bakka:['The Bakka Shield','Bakka Sector'],
 explorator:['Quest for the Omnissiah','Mechanicus'],crusade:['Sons of the Void','Space Marines'],expedition:['The Gilded Warrant','Rogue Traders'],banisher:['The Final Sanction','Ordo Malleus'],banishergk:['The Silver Host','Grey Knights'],greentide:['The Green Tide','Orks'],harvest:['The Silent Harvest','Necrons'],corsair:['The Star Reavers','Eldar Corsairs'],hivefleet:['Hunger Beyond Stars','Tyranid Hive Fleet'],crusade13:['The Despoiler’s Host','13th Black Crusade'],kororvesh:['Guardians of the Sphere','Tau · Protector'],renegades:['The Oathbreakers','Chaos Renegades'],incursion:['Scourge of the Warp','Chaos Incursion'],kabal5:['The Black Thorn','Dark Eldar Raiders'],dynasty:['The Undying Court','Necron Dynasty'],merchantfleet:['The Jade Caravan','Tau · Merchant'],craftworld:['The Wraith Host','Craftworld Eldar'],vanguard4:['Before the Swarm','Tyranid Vanguard'],gestating:['The Brood Awakens','Gestating Fleet']
}
let home110=true
function front110(h){
 h.clear();h.refresh109()
 const W=canvas.width,H=canvas.height,tall=W/H<.94,w=Math.min(tall?W-70:W*.45,640,tall?H*.52:H*1.06),x=tall?(W-w-40)/2:Math.max(22,W*.055),y=tall?Math.min(H*.47,H-w*.36-3*Math.max(46,w*.161)-22):(H-w*.81)/2
 function element(key,txt,st,btn=false){
  drawn.add(key);let el=ui[key];if(!el)el=ui[key]=spawn(btn?{style:hide,press:{}}:{style:hide})
  const css='position:absolute;z-index:42;text-align:center;white-space:nowrap;font-family:Georgia,serif;'+st
  if(el.style!==css)el.style=css;if(el.text!==txt)el.text=txt;return btn&&globalThis.deckPress1046(el)
 }
 element('void110','','inset:0;background:#060510 url("cdn/value.1e5c52e12acaaa6e09188671d899c28fb03c7d6837d895f205e6c51742d4eb26.png") '+(tall?'84% top / auto 60%':'center / cover')+' no-repeat;pointer-events:none;')
 element('shade110','','inset:0;pointer-events:none;background:linear-gradient('+(tall?'transparent 26%, #060510dd 48%, #060510 63%':'90deg,#05040cdb,#06051088 39%,transparent 70%')+');')
 const row=(off,size)=>`left:${x}px;top:${y+w*off}px;width:${w}px;font-size:${size*w}px;line-height:1.15;color:#f8d693;text-shadow:0 2px 7px black;`
 element('bf110','BATTLEFLEET',row(0,.118)+'font-weight:bold;letter-spacing:.018em;color:#fff0cb;')
 element('ht110','HERETEK’S TACTICA',row(.152,.052)+'letter-spacing:.17em;')
 element('tag110','Void warfare in the grimdark future',row(.245,.04)+'color:#ebddd1;font-style:italic;')
 const step=Math.min(78,H*.16,(H-(y+w*.36)-6)/4,Math.max(46,w*.161)),base=y+w*.36
 for(let i=0;i<3;i++){
  const bw=w*.74,bh=step*.83
  if(element('gate110'+i,['SINGLE PLAYER','MULTIPLAYER','EDITOR'][i],`left:${x+(w-bw)/2}px;top:${base+i*step}px;width:${bw}px;height:${bh}px;font-size:${Math.max(13,bh*.32)}px;line-height:${bh-2}px;letter-spacing:.12em;font-weight:bold;color:#ffebbe;border:1px solid #c49551;background:linear-gradient(90deg,#15121c,#392632,#15121c);box-shadow:0 3px 14px #000a,inset 0 0 0 3px #100c17,inset 0 0 0 4px #896437;text-shadow:0 2px 4px black;&:hover{filter:brightness(1.45);}&:active{transform:scale(.97);}`,true)){
   h.play('click',.6);home110=false
   if(i===1){selecting=true;mineTab=false;const r=logbook();if(r)r.route=0}
   if(i===2){page109='editor';notice109=''}
  }
 }
 for(let i=0;i<2;i++)if(element('honour'+i,i?'MEDALS':'TROPHIES',`left:${x+w*(.13+.38*i)}px;top:${base+3*step}px;width:${w*.36}px;height:${step*.86}px;line-height:${step*.86}px;font-size:13px;font-weight:bold;color:${i?'#9ae4ff':'#ffdb90'};border:1px solid #866848;background:#181420eb;`,true)){showCabinet(i);inCase=true}
 return true
}
export function duel(h,dt){
 drawn.clear();if(inCase){if(cabinet(box))inCase=false}
 const playing=drawn.size?true:home110&&h.menu&&!seat&&!selecting&&!page109&&!globalThis.bfgBench?front110(h):(page109||h.g.library109)?library109(h):connect(h,dt)
 for(const id in ui)if(!drawn.has(id)&&ui[id].style!==hide)ui[id].style=hide
 return playing
}
function connect(h,dt){
 if(!me)return false
 if(seat&&!seat.online)exit(true)
 if(!seat){if(!h.menu){if(ui.open)ui.open.style=hide;return false}
 if(!selecting&&medalsMenu84(h))return true
 if(!selecting&&box('editor109','◂ TITLE',`top:calc(env(safe-area-inset-top) + 6px);right:calc(env(safe-area-inset-right) + 8px);width:78px;padding:6px;`,true)){home110=true;h.clear();return true}
 const r=logbook(),rival=r?.foe&&[...having('online')].find(q=>q.player&&q.player!==me&&!q.online.quit&&q.online.salt===r.foe&&q.online.foe===r.salt)
 // Both clients may have disconnected: each player's own order log survives the live seat.
 const otherLog=!rival&&r?.foe&&[...having('signal')].find(q=>q.player&&q.player!==me&&q.signal.salt===r.foe&&q.signal.foe===r.salt&&q.signal.side!==r.side);
 if(!selecting&&!box('open',rival||otherLog?'RESUME':canvas.height<540||canvas.width<550?'MULTI':'MULTIPLAYER',canvas.height<540&&canvas.width>=600?'top:49px;right:calc(env(safe-area-inset-right) + 122px);padding:7px;width:78px;font-size:11px;':`bottom:calc(env(safe-area-inset-bottom) + 15px);left:calc(env(safe-area-inset-left) + ${canvas.width<550?12:110}px);width:${canvas.width<550?78:176}px;padding:13px 1px`,true,ice))return false
 if(otherLog&&options[r.list-1]&&unpack(h,r,0,true)&&options[otherLog.signal.list-1]&&unpack(h,otherLog.signal,1,true)){
  seat=spawn({player:me,online:{map109:r.map109,vote109:r.vote109,startElo:r.startElo,infected:r.infected,privateMatch:r.privateMatch,list:r.list,fit:readFit(r),since:r.since,salt:r.salt,foe:r.foe,count:r.count,orders:Array.from({length:80},(_,i)=>r.orders[i])}});selecting=false;edit=null;wing=false;h.clear();return true
 }
 if(rival&&(!r.list||options[r.list-1]&&unpack(h,r,0,true))&&(!rival.online.list||options[rival.online.list-1]&&unpack(h,rival.online,1,true))){selecting=false;edit=null;wing=false;
 seat=spawn({player:me,online:{map109:r.map109,vote109:r.vote109,startElo:r.startElo,infected:r.infected,privateMatch:r.privateMatch,list:r.list,fit:readFit(r),since:r.since,salt:r.salt,foe:r.foe,peer:rival,count:r.count,orders:Array.from({length:80},(_,i)=>r.orders[i])}})
 h.clear();battle=r.side?make(rival,seat,h):make(seat,rival,h);return true
 }
 if(!selecting){selecting=true;mineTab=false;h.clear()}
 const short=canvas.height<490,gap=Math.min(short?42:55,(canvas.height-12)/8),y=Math.max(6,(canvas.height-8*gap)/2)
 const pos=(i,tab=0)=>`top:${y+i*gap}px;left:${tab===2?48:8}%;width:${tab?39:79}%;padding:${short?6:10}px 2px;`
 let choice=null
 if(logbook().route===3){
 const names=['Chaos','Imperial Navy','Mechanicus','Necrons','Eldar','Dark Eldar','Tau','Tyranids','Orks','Marines','Rogue Traders','Inquisition'],i=Math.floor(leaf/3),r=recordOf(me)
 box('title',`CAMPAIGN HONOURS   ·   ${leaf+1}/36\nCommanding ${names[i]}`,pos(0))
 for(let j=0;j<4;j++){const n=leaf*4+j,k=Object.keys(campaigns)[n],won=r?.flags[citations.indexOf(k)];box('hon'+j,`${won?'★':'◇'}  ${campaigns[k]}  ·  vs ${names[n%12]}`,pos(j+2),false,won?gold:ice)}
 if(box('prev','◂ Previous',pos(6,1),true))leaf=(leaf+35)%36
 if(box('next','Next ▸',pos(6,2),true))leaf=(leaf+1)%36
 if(box('cancel','◂ BACK',pos(7),true))logbook().route=0
 return true
 }
 if(!logbook().route){
 const party=me.party?.id, stats=recordOf(me)
 box('title',`FLEET DUEL   /   ELO ${rating()}\n${winLine(stats)}`,pos(0),false,gold,"padding:2px;line-height:1.15;")
 for(let i=0;i<4;i++)if(box('role'+i,['Host public','Join public','Host private','Join private'][i],pos(1+Math.floor(i/2),1+i%2),true,ice)){if(i>=2&&!party)open('spawn:invite');else{role109=1+i%2;logbook().route=i>=2?2:1}}
 if(box('quick','QUICK PLAY   ·   Gothic',pos(3),true,gold)){role109=0;proposal109=0;logbook().route=1;choice={list:1,fit:Array(11).fill(0)}}
 if(box('proposal',proposal109?'Propose map '+(shelf109.maps.length-shelf109.maps.indexOf(proposal109))+' ↻':'Map · Random ↻',pos(4),true))proposal109=shelf109.maps[shelf109.maps.indexOf(proposal109)+1]||0
 box('how',(carrier()?'Heretek’s Virus':'No infection')+' · Private needs a party',pos(5))
 if(box('book','CAMPAIGN HONOURS',pos(6),true))logbook().route=3
 if(box('cancel','◂ TITLE',pos(7),true)){selecting=false;home110=true}
 }else if(edit)choice=dockyard(h,pos)
 else{
 if(box('saved109',shelf109.duels.length?'SAVED ▸ '+(tab109+1)+' / '+shelf109.duels.length:'NO SAVES',pos(0,2),true)&&shelf109.duels.length){edit=clone109(shelf109.duels[tab109]);tab109=(tab109+1)%shelf109.duels.length}box('title',mineTab?'MINELAYERS':'DUEL · 1,000',pos(0,1))
 if(box('std','STANDARD',pos(1,1),true,mineTab?ice:gold))mineTab=false
 if(box('mine','✦ MINELAYERS',pos(1,2),true,mineTab?gold:ice))mineTab=true
 let list=0
 for(let i=0;i<5;i++){
  const id=i+(mineTab?5:0),row=options[id]
  if(box('list'+i,row[0].toUpperCase()+'   ·   '+row[4],pos(i+2),true,ice))list=id+1
 }
 if(box('cancel','◂ BACK',pos(7),true)){if(logbook().route===4){page109='editor';selecting=false}logbook().route=0;return true}
 if(list)edit={id:list,B:roster(0,list)}
 }
 if(!choice)return true
 selecting=false
 seat=spawn({player:me,online:{...choice,role109,map109:proposal109,startElo:rating(),infected:carrier(),privateMatch:logbook().route===2,since:time.now,salt:1+Math.floor(Math.random()*1000000000)}});h.clear();if(ui.open)ui.open.style=hide
 }

 if(battle){table(h,battle,dt);return true}
 if(seat.online.foe){
  const q=[...having('online')].find(o=>o!==seat&&o.player&&o.online.salt===seat.online.foe&&o.online.foe===seat.online.salt&&!o.online.quit);
  if(q){seat.online.peer=q;battle=logbook()?.side?make(q,seat,h):make(seat,q,h);return true}
  box('wait','Restoring locked orders · waiting for rival', 'top:38%;left:8%;width:80%');if(box('back','◂ BACK','left:8%;width:40%;bottom:12%',true))exit();return true
 }
 const active=[...having('online')].filter(t=>t.player&&t.online.privateMatch===seat.online.privateMatch&&(!seat.online.privateMatch||me.party?.id&&t.player.party?.id===me.party.id)&&!t.online.quit&&(!t.online.foe||t.online.peer===seat)&&options[t.online.list-1]&&unpack(h,t.online,0)).sort((a,b)=>a.online.since-b.online.since||a.online.salt-b.online.salt||String(a.player.name).localeCompare(String(b.player.name)))
 const pair=seat.online.role109?[active.find(t=>t.online.role109===1),active.find(t=>t.online.role109===2)].filter(Boolean):active.filter(t=>!t.online.role109).slice(0,2),at=pair.indexOf(seat)
 if(at>=0&&pair.length===2&&time.now-pair[1].online.since>.6){const foe=pair[1-at];if(foe.online.foe&&foe.online.foe!==seat.online.salt){}else if(seat.online.peer!==foe)seat.online.peer=foe;else if(foe.online.peer===seat){const offer=pair[0].online.map109||pair[1].online.map109;if(offer){const pos=i=>`top:${10+i*10}%;left:8%;width:80%;`;box('votehead','CUSTOM MAP   /   BOTH MUST AGREE',pos(0));grid109(offer,pos,false);if(box('voteout','◂ LEAVE',pos(8),true)){exit();return true}if(!seat.online.vote109){if(box('accept','ACCEPT MAP',pos(6),true))seat.online.vote109=1;if(box('reject','ROLL RANDOM',pos(7),true))seat.online.vote109=2;return true}if(!foe.online.vote109){box('await','Waiting for rival',pos(6));return true}}seat.online.foe=foe.online.salt;battle=make(pair[0],pair[1],h);record(battle);table(h,battle,dt);return true}}
 const center='left:50%;transform:translateX(-50%);'
 box('wait',`${seat.online.privateMatch?"PARTY ONLY":"PUBLIC"}   /   ELO ${rating()}\n\n${active.indexOf(seat)>1?'Table in use':pair.length===2?'Linking fleets…':'Waiting for a rival • choose Online in this room'}\n\n${fleetName(seat.online.list)}  •  1,000 pts\nChoose courses, then target priorities. Both lock each phase.\n↻ Orders 1–5 until a failure • ✦ mines replace bays\nDamage resolves together at round end.`,center+'top:20%;width:min(88%,406px);padding:15px')
 if(box('back','◂ BACK','left:8%;width:40%;bottom:12%',true))exit()
 else if(box('invite','INVITE','right:8%;width:40%;bottom:12%',true,ice))open('spawn:invite')
 return true
}

function tagLoss(t,k,n){if(t.pending<t.hp&&t.pending+n>=t.hp)t.finish=k}
