import {hulkLoot,hulkSpot} from './hulkLoot.js'
import {booty} from './booty.js'
import {abhor,adrift,towRate,towers} from './abhorrence.js'
// Held scenario actions. Only in draft trials. Values in table metres.
export function trail(p,t,r){const a=p.pts||[[p.x,p.z]];for(let i=0;i<a.length;i++){
 const [x,z]=a[i],[b,c]=a[i+1]||a[i],dx=b-x,dz=c-z,f=Math.max(0,Math.min(1,((t.x-x)*dx+(t.z-z)*dz)/(dx*dx+dz*dz||1)))
 if(Math.hypot(x+dx*f-t.x,z+dz*f-t.z)<=r+1e-6)return true
 }return false}
export function setupDraft(g,map){
 const k=g.scen
 if(k==='fan90403')g.abhor={x:0,z:abhor.z,yaw:0,hp:abhor.hits,end:null,by:null,joins:0}
 if(k==='fan90011')g.booty={x:0,z:0,hp:booty.hits,yaw:0,found:false}
 if(k==='fan90006'||k==='fan90001')g.perimeter33={...hulkSpot(k==='fan90001'),race:k==='fan90001',hp:hulkLoot.hits,yaw:0,off:false,destroyed:false,exhausted:false,found:0}
 if(k==='fan90169')g.contacts38=map.filter(l=>l.startsWith('o ')).map(l=>{const [,x,z]=l.split(' ');return {x:x/10-9,z:z/10-6}})
 if(k==='fan90402'){g.pods49=[];g.corpse={hp:15}}
 if(k==='fan50041')g.loot=[]
}
export function claim38(g,s,n=1){(g.points38??=[0,0])[s.team]+=n}
export function task38(g,s,n){if(!s?.jobs38)return;for(const j of s.jobs38)if(!j.done&&j.n===n){claim38(g,s);j.done=true}}
export function hurtDraft(g,s,t,dmg,atk){if(!dmg||!s||s.team===t.team)return
 if(g.scen==='fan60026'&&s.team!==atk&&s.low&&s.last37!==g.turn){s.last37=g.turn;s.hits37=(s.hits37||0)+1}
 if(g.scen==='fan90169'&&(t.hp<=0||!t.escort&&t.hp<=t.maxHp/2))task38(g,s,3)
}
/* Ships in contact take the wreck in tow; the first of them steers and the rest move with her. */
async function towStep(g,phase,team,api,single){
 const w=g.abhor,{choose,msg,alive}=api,near=s=>Math.hypot(s.x-w.x,s.z-w.z)<=s.base+abhor.base+.03
 if(!adrift(w))return
 if(phase==='move'&&single&&!single.off&&!single.dead){
  const crew=towers(g.ships),lead=crew[0]
  if(lead===single&&towRate(crew)){
   const dx=single.x-w.tx,dz=single.z-w.tz
   w.x+=dx;w.z+=dz;w.yaw=single.yaw;w.tx=single.x;w.tz=single.z
   for(const q of crew)if(q!==single){q.x+=dx;q.z+=dz;q.yaw=single.yaw;q.moved=true}
   if(dx||dz)g.undo=null
  }
  for(const q of g.ships)if(q.tow40&&(!alive(q)||!near(q)))q.tow40=0
  const now=towers(g.ships)
  if(!single.tow40&&!single.fixed&&!single.hulk&&near(single)&&!now.some(q=>q.team!==team)){
   const rate=towRate([...now,single])
   if(await choose(single,'Tow the Abhorrence?',rate?'She moves at '+rate*100+'% of your speed from your next move':'One escort is not enough: she needs two of a type, or four',rate>0||g.ships.filter(q=>q.unit===single.unit&&alive(q)).length>1)){
    single.tow40=++w.joins;g.undo=null;msg(single,rate?'In tow · '+rate*100+'% speed':'Alongside')
   }
  }
 }
 for(const q of g.ships)if(q.tow40&&!alive(q))q.tow40=0
 const lead=towers(g.ships)[0];if(lead){w.tx=lead.x;w.tz=lead.z}
 if(phase==='shoot'){
  const held=lead&&lead.team!==team,close=held&&Math.abs(w.x)>6
  const ready=g.ships.filter(s=>s.team===team&&alive(s)&&!s.fixed&&!s.hulk&&api.hulkGuns(s)>0)
  if(ready.length&&await choose(ready[0],'Fire on the Abhorrence?',w.hp+' hits left, armour 5+ · destroying her loses the 500 VP for both sides',close))for(const s of ready){
   if(w.end||!await choose(s,'Fire at the Abhorrence?',api.hulkGuns(s)+' dice',true))continue
   const hits=api.hulkFire(s);w.hp=Math.max(0,w.hp-hits);g.undo=null;msg(s,w.hp?hits+' hits · Abhorrence '+w.hp+' left':'Abhorrence destroyed')
   if(!w.hp){w.end='destroyed';for(const q of g.ships)q.tow40=0;await api.abhorBlast(s)}
  }
 }
}
export async function draftStep(g,phase,team,api,single,p){
 const {roll,choose,msg,atk,ld,alive,kill,crew}=api,k=g.scen,h=g.perimeter33
 if(g.abhor)return towStep(g,phase,team,api,single)
 /* Scavengers Assemble, Warp Rift 50 p.38: the wreck's blast markers, then five tokens a side on the enemy half */
 if(g.loot&&phase==='setup'&&team===0)api.debris(roll()+roll()+roll()+roll())
 if(g.loot&&phase==='deployed'){for(let i=0;i<10;i++){const by=i%2?1-atk:atk,p=await api.token(by,i>>1,g.loot);if(p)g.loot.push({...p,value:10*roll()})}return}
 const fleet=g.ships.filter(s=>s.team===team&&(phase==='setup'?!s.dead:alive(s))&&!s.fixed&&!s.hulk&&!s.low)
 if(k==='fan50406'&&phase==='setup'){
 const candidates=fleet.filter(s=>!s.escort)
 for(const s of candidates)if(s===candidates.at(-1)||await choose(s,'Egg carrier?','Cannot collect eggs. Stores any number.',true)){s.carrier35=true;msg(s,'Egg carrier');break}
 }
 const aboard=()=>g.ships.filter(q=>q.search33&&alive(q)),seeks=h&&(h.race||team===atk),live=h&&!h.off&&!h.destroyed
 const tow=async(s,auto)=>{
  if(!seeks||s.escort||h.tug||aboard().length||!await choose(s,'Tow the hulk?','10 cm per move · '+(h.race?'D6 × 75 VP':'4 points')+' if it leaves the table with you',auto))return false
  h.tug=s;h.towTeam=team;h.drift=null;h.tx=s.x;h.tz=s.z;h.yaw=s.yaw;s.towing33=true;g.undo=null;msg(s,'Towing the hulk');return true}
 if(h?.towedOff&&h.race&&h.prize==null){h.prize=roll();msg(g.ships.find(q=>q.edge33&&q.team===h.towTeam),'Hulk recovered · '+h.prize+' × 75 VP')}
 if(h&&phase==='end'&&h.tug?.dead){h.drift=h.tug.team;h.tug.towing33=false;h.tug=null}
 if(live&&phase==='shoot'&&h.tug?.dead){h.drift=h.tug.team;h.tug.towing33=false;h.tug=null}
 if(live&&phase==='shoot'&&h.drift===team){h.x-=Math.sin(h.yaw);h.z-=Math.cos(h.yaw);h.off=Math.abs(h.x)>9||Math.abs(h.z)>6}
 /* The defenders of option B hold their fire until the guard is gone. */
 if(live&&!h.off&&phase==='shoot'&&api.hulkGuns&&(seeks||!g.ships.some(q=>q.guard33&&alive(q)))){
  const ready=fleet.filter(q=>api.hulkGuns(q)>0)
  if(ready.length&&await choose(ready[0],'Fire on the hulk?',h.hp+' hits left, armour 5+ · you choose which ships fire',!!h.tug&&h.tug.team!==team))for(const q of ready){
   if(h.destroyed||!await choose(q,'Fire at the hulk?',api.hulkGuns(q)+' dice',true))continue
   const hits=api.hulkFire(q);h.hp=Math.max(0,h.hp-hits);g.undo=null;msg(q,h.hp?hits+' hits · hulk '+h.hp+' left':'Hulk destroyed')
   if(!h.hp){h.destroyed=true;for(const t of g.ships)t.search33=t.towing33=false;h.tug=null}
  }
 }
 /* Two crews aboard fight in every End Phase, on race modifiers alone, and neither searches that turn. */
 if(live&&phase==='end'){
  const a=aboard().find(q=>q.team===team),b=aboard().find(q=>q.team!==team)
  if(a&&b){const diff=roll()+crew(a)-roll()-crew(b),win=diff>0?a:b,lose=diff>0?b:a;h.fight=g.turn;g.undo=null
   if(!diff)msg(a,'Fight aboard the hulk drawn')
   else{win.tech33=(win.tech33||0)+(lose.tech33||0);lose.tech33=0;lose.search33=false;kill(lose);msg(win,'Won the fight aboard the hulk')}}
 }
 for(const s of single?[single]:fleet){
 const near=(q,r)=>Math.hypot(q.x-s.x,q.z-s.z)<=r+.00001
 if(phase==='move'&&g.contacts38){
 if(s.edge33&&s.parts38){claim38(g,s,s.parts38);s.parts38=0}
 for(const q of g.contacts38){if(q.used||!trail(p,q,s.base))continue;q.used=true;g.undo=null
 const n=roll()+roll();let text=''
 if(n===7||n===12){const v=n===7?1:Math.ceil(roll()/2);claim38(g,s,v);text='+'+v}
 else if(n===4||n===10||n===2){const pass=n===2?roll()+roll()+roll()<=ld(s):roll()+roll()>ld(s);if(pass)claim38(g,s);text=pass?'+1':'Test failed'}
 else if(n===5||n===9){s.parts38=(s.parts38||0)+1;text='Carry wreckage off table'}
 else if(n===6||n===8){const j=Math.ceil(roll()/2);(s.jobs38??=[]).push({n:j});text=['','Board','Ram','Cripple or destroy'][j]}
 else text='Draft · encounter pending'
 msg(s,`Contact ${n} · ${text}`)
 }
 for(const t of g.ships)if(t.dead&&t.parts38&&trail(p,t,s.base)){s.parts38=(s.parts38||0)+t.parts38;t.parts38=0}
 if(s.edge33&&s.parts38){claim38(g,s,s.parts38);s.parts38=0}
 }
 if(!alive(s)||s.low)continue
 if(g.loot&&phase==='move'&&s.order!=='aaf')for(const q of g.loot)if(!q.owner&&trail(p,q,s.base)&&await choose(s,'Take the loot?','D6 × 10 VP if this ship survives',true)){q.owner=s;g.undo=null;msg(s,'Loot aboard · '+g.loot.filter(t=>t.owner===s).length)}
 /* Capture the Hulk: one capital ship at a time, settled in its own End Phase. A failure changes nothing; a draw keeps it aboard. */
 if(g.booty&&!g.booty.found&&!s.escort){
 if(phase==='move'&&!s.search33&&near(g.booty,s.base+booty.base)&&!g.ships.some(q=>q.search33&&alive(q))&&await choose(s,'Board the hulk?','No firing this turn · settled in the End Phase',true)){s.search33=true;g.undo=null;msg(s,'Boarding the hulk')}
 else if(phase==='end'&&s.search33){const diff=api.boardHulk(s);g.undo=null;s.search33=!diff
 if(diff>0){g.booty.found=true;s.booty=true}
 msg(s,diff>0?'Booty aboard · get it off the table':diff?'Booty not found this time':'Drawn · the crews search on')}
 }
 if(h&&!h.off&&!h.destroyed){
 if(phase==='move'&&s.towing33){h.x+=s.x-h.tx;h.z+=s.z-h.tz;h.tx=s.x;h.tz=s.z;h.yaw=s.yaw;g.undo=null}
 if(phase==='move'&&!s.towing33&&!s.search33&&near(h,s.base+hulkLoot.base)){
 const crews=aboard(),rival=crews.find(q=>q.team!==team),theirs=h.tug&&h.tug.team!==team
 if(crews.some(q=>q.team===team))continue
 if(await tow(s,h.exhausted||h.race&&h.found>0))continue
 if((rival||theirs||h.drift!=null||seeks&&!h.exhausted&&!h.tug)&&await choose(s,'Board the hulk?',rival?'Fight the crew already aboard':theirs?'Stops the tow':'No moving or firing while aboard',!rival||crew(s)>=crew(rival))){
 g.undo=null;h.drift=null;if(h.tug){h.tug.towing33=false;h.tug=null}
 s.search33=true;msg(s,'Boarded the hulk')
 }}
 if(phase==='end'&&s.search33){if(seeks&&!h.exhausted&&h.fight!==g.turn){const n=roll(),need=s.need33||5
 if(n>=need){s.tech33=(s.tech33||0)+1;s.need33=5;if(++h.found>=2&&roll()<h.found)h.exhausted=true;msg(s,'Tech aboard · '+s.tech33+(h.exhausted?' · no more to find':''))}else{s.need33=Math.max(2,need-1);msg(s,'Nothing found · next search '+s.need33+'+') }}
 if(h.exhausted&&seeks||!await choose(s,'Stay aboard?',`Tech ${s.tech33||0} · no movement or fire`,!s.tech33)){s.search33=false;s.need33=5;await tow(s,h.exhausted||!!h.race)}}
 }
 if(k==='fan50406'&&!s.carrier35){
 if(phase==='shoot'&&s.eggs35){for(const t of fleet.filter(t=>t!==s&&(t.carrier35||!t.eggs35)&&near(t,1)).sort((a,b)=>Number(!!b.carrier35)-Number(!!a.carrier35))){if(await choose(s,'Pass egg?',t.name,!!t.carrier35)){s.eggs35--;t.eggs35=(t.eggs35||0)+1;msg(t,'Eggs · '+t.eggs35);break}}}
 if(phase==='end'&&!s.eggs35&&near({x:0,z:0},.75+s.base)&&await choose(s,'Harvest egg?','Leadership test',true)){const dice=[roll(),roll()];if(s.faction==='orks')dice.push(roll());dice.sort();s.eggs35=+(dice[0]+dice[1]<=ld(s));msg(s,s.eggs35?'Egg collected':'Harvest failed')}
 }
 if(g.corpse?.hp>0&&phase==='shoot'&&g.pods49.some(q=>!q.dead&&!q.banked)){
 const aboard=g.pods49.filter(q=>!q.dead&&!q.banked),foes=aboard.filter(q=>q.team!==team).length
 const ready=api.corpseDice(s)
 if(ready&&await choose(s,'Fire on the corpse?',ready+' dice at 4+ · each hit may kill squads',foes>2*(aboard.length-foes)&&ready>2)){
 const hits=api.corpseFire(s);g.corpse.hp-=hits;let kills=0
 for(let i=0;i<hits;i++){const v=roll();kills+=v===5?Math.ceil(roll()/2):v===6?roll():0}
 const order=aboard.sort((a,b)=>Number(a.team===team)-Number(b.team===team)||(a.team===team?a.value-b.value:b.value-a.value))
 const lost=g.corpse.hp<=0?order:order.slice(0,kills);for(const q of lost)q.dead=true
 g.undo=null;msg(s,g.corpse.hp<=0?'Corpse destroyed':hits+' hits · '+lost.length+' squads lost');continue}
 }
 if(k==='fan90402'&&g.corpse.hp>0&&phase==='shoot'&&Math.hypot(s.x,s.z)<=1){
 const active=g.pods49.filter(q=>!q.dead&&!q.banked&&q.team===team).sort((a,b)=>b.value-a.value)
 if(s.order==='retros'&&active.length&&await choose(s,'Extract squads?','Bank oldest first',true)){const saved=active.slice(0,roll()+(s.faction==='orks'?2:0));for(const q of saved)q.banked=true;msg(s,'Extracted '+saved.length)}
 if(!s.braced&&!s.lockWith&&await choose(s,'Launch harvest pods?','Instead of shooting · D6 squads',true)){const n=roll();for(let i=0;i<n;i++)g.pods49.push({team,value:20,born:g.turn});s.pods49=g.turn;for(const w of s.weapons)w.fired=true;msg(s,'Landed '+n)}
 }
 }
 if(phase==='shoot'&&g.pods49)for(const q of g.pods49)if(q.team===team&&!q.dead&&!q.banked&&q.born<g.turn){q.value+=20;q.born=g.turn}
}
export const invasionGame=k=>k==='snake'||k==='conquest'
