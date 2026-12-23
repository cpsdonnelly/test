import {mapView,hideMap} from './warMap.js'
import {plateFor} from './atlasWar.js'
import {nextChapter,orderBand} from './warOrders.js'
import {dispatch465,trialOrder} from './orders465.js'
import {findBase277} from './sectorAssets267.js'
import {linked} from './warRecord.js'
import {budgets} from './agreedPoints.js'
export function missionPoints(q){
 const [lo,hi]=orderBand(q)
 return budgets(q.key).filter(n=>n>=lo&&n<=hi).sort((a,b)=>a-b)
}
export function issueOrders(r,kind,api){
 const w=r.war91,c=r.contest,next=nextChapter(r)
 if(w.verdict||r.order||r.pending33)return false
 let q
 if(kind==='chapter'&&next){
  const raid=['gauntlet','parol132','rear','docks','daemon131','navigate'].includes(next.key)
  q={...next,raid,scripted:true,major:false,id:null}
 }else if(c){
  if(kind==='assault'||kind==='purge'){
   if(!c.found)return false
   q={...c,key:kind,hunt:true,raid:false}
  }else{
   const roll=dispatch465(w.player,c.other,c.id,kind,api.d6,api.expanded,r.scenarioPrefs)
   q={...c,...roll}
  }
 }else return false
 const caps=missionPoints(q)
 q.points=caps.includes(1000)?1000:caps.at(-1)??null
 q.focus=r.target
 r.order=q;delete r.contest;return true
}
export function bookPanel(bb,r,card,T,W,scale,api){
 const p=plateFor(r),w=r.war91,c=r.contest,q=r.order,chap=nextChapter(r),list=r.listId
 const press=(i,y,h,text,active=true,x=5,width=W-10)=>card(i,x,T+y,width,h,text,active)
 const half=(i,y,text,right=false,active=true)=>press(i,y,45,text,active,5+Number(right)*(W-4)/2,W/2-8)
 const back=()=>{bb.chart=1;bb.error='';bb.viewPage=0;hideMap()}
 const run=()=>{api.play('clank',.55);api.save();back()}
 const slots=[null,...w.picks]
 const id=slots[bb.adversary||0]||null
 const focus=id?w.raiderLists[id]:w.enemy
 const button=(i,y,text,fn)=>{if(press(i,y,46,text)){fn();return true}}
 if(bb.chart!=='book'&&bb.chart!=='forces'&&bb.chart!=='roster')bb.chart=1
 if(bb.chart===1){
  press(4,44,38,`${p.name}   ·   ${r.renown} renown   ·   ${w.games} fought`,false)
  const own=r.own,rival=r.rivals66,legal=w.verdict||q?.atk||q?.hunt?[]:linked(r,own)
  const site=q?api.preview().dest:legal.includes(r.target)?r.target:legal[0]
  if(!Number.isInteger(bb.inspect))bb.inspect=site??legal[0]??own[0]
  const pick=mapView({plate:p,own,rival,legal,selected:bb.inspect,x:15,y:T+85*scale,w:W-10,h:Math.max(170,230*scale),title:w.verdict||((q?.atk?'Defend':'Target')+' · '+(site!=null?'#'+(site+1):'choose')),grade:i=>api.grade(r,i)})
  if(pick!=null){bb.inspect=pick;api.play('click',.5);if(legal.includes(pick)){r.target=pick;bb.lists[0].goal=pick;api.save()}}
  if(half(5,320,'REGISTER')){bb.chart='roster';bb.viewPage=0;bb.enemyView=0;hideMap();return}
  if(half(6,320,'DOCKS',true)){bb.chart=4;bb.page24=0;hideMap();return}
  const label=q?(q.atk?'DEFEND':'ATTACK')+'  ·  '+api.name(q.key)+'\n'+(p.systems[site]||'')+'    /    Review orders  ▸':chap?'NEXT  ·  '+chap.name+'\nCampaign orders  ▸':'CAMPAIGN ORDERS   ▸'
  if(press(7,371,51,w.verdict?'CAMPAIGN '+w.verdict+'   ·   RETURN TO TITLE':label)){hideMap();if(w.verdict)api.home();else bb.chart='book'}
  return
 }
 if(bb.chart==='roster'||bb.chart==='forces'){
  const field=bb.chart==='forces',enemy=bb.enemyView||0
  const reg=enemy?r.opponents[slots[enemy]?w.raiderLists[slots[enemy]]:w.enemy]:r
  const full=reg.origin31,active=field?bb.lists[enemy]:full,cap=field?bb.caps[enemy]:enemy>1?1500:2000
  const rows=field&&!q.cadia&&!enemy?api.options():active.units
  const page=bb.viewPage||0,pages=Math.max(1,Math.ceil(rows.length/5))
  const line=field?(bb.error||api.reason()||(!enemy&&!q.cadia?'Tap a group to include or remove':'Review deployment')):'Permanent register · '+reg.renown+' renown'
  press(4,45,58,api.list(active.list)+'  ·  '+api.points(active)+' / '+cap+'\n'+line,false)
  rows.slice(page*5,page*5+5).forEach((u,j)=>{
   const on=!field||q.cadia||enemy||api.inForce(u),id=u.sq27||u.ids27?.[0],h=reg.hulls[id]
   const desc=(on&&field?'✓  ':'')+u.ships.length+' × '+api.ship(u.ships[0])+(u.ships.some(v=>v!==u.ships[0])?' + mixed':'')+(h?.damage?' · −'+h.damage+' HP':'')+(h?.back24?' · dock':'')+(!field&&h?'\nLd '+h.ld+'   ·   '+(h.missions||0)+' missions   ·   '+(h.earned?.length?api.skill(h.earned.at(-1))||'Veteran':'commissioned turn '+(h.commissioned||0)):'')
   if(press(5+j,107+j*41,38,desc,on)&&field&&!q.cadia&&!enemy)api.toggle(u)
  })
  if(!rows.length)press(5,112,100,'Ork waves arrive during battle',false)
  if(half(11,316,(page+1)+' / '+pages+'  ▸',false,pages>1))bb.viewPage=(page+1)%pages
  if(half(12,316,'SWITCH FLEET',true)){bb.enemyView=(enemy+1)%(field?2:slots.length);bb.viewPage=0}
  if(field){
   if(half(13,372,'AUTO PICK'))api.prepare()
   if(half(14,372,'DEPLOY  ▸',true,!api.reason())){bb.error=api.reason();if(!bb.error)api.deploy()}
  }else{
   if(half(13,372,'REINFORCE')){bb.chart=5;bb.pg25=0;bb.register25=false}
   if(half(14,372,'STATIONS',true))bb.chart=301
  }
  return
 }
 if(q){
  const m=api.preview(),caps=missionPoints(q),where=p.systems[m.dest]
  press(4,48,71,(q.scripted?'CHAPTER  '+(w.chapter+1):q.hunt?'HIDDEN BASE':(q.major?'MAJOR RAID':q.raid?'RAID':'BATTLE')+(q.pool?' · '+q.pool+(q.variant?' VARIANT':trialOrder(q,q.key)?' TRIAL':q.extra?' EXTRA':' XR'):'')+' · D6 '+q.face)+'\n'+api.name(q.key),false)
  press(5,123,80,(q.atk?'Defend ':'Attack ')+where+'\n'+api.list(q.id?w.raiderLists[q.id]:w.enemy)+(m.supply?'  ·  supply −100':''),false)
  if(q.key==='gauntlet'){
   if(button(6,210,'CONVOY CAPACITY   '+(q.holds||6)+'   ▸',()=>{q.holds=(q.holds||6)===10?3:(q.holds||6)+1;api.save()}))return
  }else if(q.points){
   if(half(6,210,'−   '+q.points+'  PTS',false)){q.points=caps[Math.max(0,caps.indexOf(q.points)-1)];api.save()}
   if(half(7,210,'+   50  PTS',true)){q.points=caps[Math.min(caps.length-1,caps.indexOf(q.points)+1)];api.save()}
  }else press(6,210,45,'Printed scenario allowances',false)
  press(8,263,88,bb.error||((trialOrder(q,q.key)?'Dev trial · losses count':q.raid?'No permanent claim':'Only the winning attacker may claim')+'\nFleet deductions  ·  you '+m.cuts[0]+'   /   rival '+m.cuts[1]+(q.key==='chance'?'\nCadia historical forces · XR 14':'')),false)
  if(button(9,370,'REVIEW FLEETS  ▸',()=>{bb.enemyView=0;bb.viewPage=0;bb.error='';api.prepare();api.save()}))return
  return
 }
 if(!c){
  const offset=chap?90:0
  if(chap&&press(4,52,80,'REQUIRED   /   '+(w.chapter+1)+'\n'+chap.name+'   ▸')){issueOrders(r,'chapter',api);run();return}
  press(5,62+offset,62,'INCOMING ORDERS\n'+(chap?'Optional battle before the next chapter':'Challenge a fleet · roll initiative'),false)
  if(press(6,133+offset,61,api.list(focus)+(id?' · raider':' · rival')+(slots.length>1?'   ▸':''),slots.length>1))bb.adversary=((bb.adversary||0)+1)%slots.length
  if(press(7,213+offset,60,'ROLL INITIATIVE  ▸')){
   const d=api.contest(focus,id),other=id?w.raiderRenown277?.[id]||1:w.rival
   r.contest={atk:d.won?0:1,id,other,line:d.line};api.play('dice',.6);api.save()
  }
  return
 }
 const choose=w.player>=21&&c.other<21
 press(4,50,84,'INITIATIVE   ·   '+c.line+'\nYou '+(c.atk?'defend':'attack')+'   /   '+w.player+' vs '+c.other+' renown',false)
 const order=kind=>api.practice(()=>{issueOrders(r,kind,api);api.play('dice',.6);api.save();bb.inspect=api.preview().dest})
 if(c.found){
  press(5,145,75,'Located  ·  '+p.systems[w.bases[c.id]],false)
  if(button(6,234,'PLANETARY ASSAULT',()=>order('assault')))return
  button(7,291,'EXTERMINATUS!',()=>order('purge'));return
 }
 if(c.id&&!c.atk&&w.player>=21&&!w.outposts?.[c.id]?.lost&&!c.searched){
  if(button(8,149,'SEARCH FOR BASE',()=>{
   const system=w.bases[c.id],post=(w.outposts??={})[c.id]??={owner:c.id,system};post.renown=c.other
   c.found=!!findBase277(w,c.id,'player',w.player,w.games,r.rivals66.includes(system)?'rival':null,api.d6)?.length
   c.searched=true;api.save()
  }))return
 }else if(c.searched)press(8,149,46,'No accessible base · normal orders',false)
 if(button(5,232,choose?'CHOOSE RAID':'ROLL ORDERS  ▸',()=>order(choose?'raid':c.other>=21&&w.player<21?(c.id?'raid':'battle'):null)))return
 if(choose)button(6,291,'CHOOSE BATTLE',()=>order('battle'))
}
