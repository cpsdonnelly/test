import {plates,plateGrade} from './atlasWar.js'
import {mapView,hideMap} from './warMap.js'
import {mainLists,warRaiders} from './warOrders.js'
export const campaigns={gothic:'The Gothic War',armageddon:'Third Armageddon War',crusade:'13th Black Crusade'}
export function rollHomes(p,roll){
 let you,rival
 do{you=roll();rival=roll()}while(you===rival)
 return {you,rival,enemy:rival>you?Math.floor(Math.random()*p.nodes.length):null}
}
export function bookDesk(d,b,el,sound,back){
 const [l,t,width,height]=canvas.safeArea,w=Math.min(500,width-26),h=Math.min(632,height-16),x=l+(width-w)/2,y=t+(height-h)/2
 const compact=h<459,head=compact?40:72,foot=compact?38:55,base=h-foot,area=base-head
 const draw=(k,label,xx,yy,ww,hh,on,hot=false,size=14,extra='')=>el('bookWar_'+k,label,`left:${x+xx}px;top:${y+yy}px;width:${ww}px;height:${hh}px;display:flex;justify-content:center;align-items:center;white-space:pre-line;font-size:${compact?Math.min(12,size):size}px;line-height:1.24;color:${hot?'#ffe2a1':'#d3e2ef'};${on?'border:1px solid '+(hot?'#d3a561':'#766143')+';font-weight:bold;background:linear-gradient(100deg,'+(hot?'#51301b,#2d2027':'#171c2b,#151320')+');&:hover{filter:brightness(1.32);}':''}${extra}`,on)
 const tap=(...a)=>{if(draw(...a)){sound();return true}return false}
 const set=v=>{d.view=v;d.error='';d.page=0;hideMap()}
 const title=d.plate?.name||campaigns[d.war]||'Sector campaigns'
 draw('mat','',-4,-4,w+8,h+8,false,false,13,'background:linear-gradient(150deg,#141727ed,#080a16f9);box-shadow:0 12px 42px #02040b;border:1px solid #745a39;')
 draw('heading',title.toUpperCase(),2,0,w-4,compact?21:39,false,true,w<370?16:19,'letter-spacing:.05em;')
 const info=(txt)=>draw('sub',d.error||b.notice||txt,3,compact?20:36,w-6,head-(compact?20:36),false,false,12)
 const bottom=(label='◂ BACK',frac=1)=>back||tap('goBack',label,4,base+3,(w-10)*frac,foot-7,true)
 const pair=(i,label,hot=false)=>tap('cell'+i,label,5+(i%2)*(w-6)/2,head+Math.floor(i/2)*area/6,(w-16)/2,area/6-4,true,hot,w<365?12:14)
 if(d.view==='pick'){
  const p=d.plate,a=d.roll,other=a.enemy
  info('Opening roll  ·  you '+a.you+'  /  rival '+a.rival+'  ·  '+(other==null?'you pick first':'rival picked first'))
  const i=mapView({plate:p,own:[],rival:other==null?[]:[other],legal:p.nodes.map((_,j)=>j).filter(j=>j!==other),selected:d.home,x:x+6,y:y+head,w:w-12,h:area-4,grade:j=>plateGrade({chartId:p.id},j,d.list==='greentide'),title:'Starting system'})
  if(i!=null){d.home=i;sound()}
  if(bottom('◂ BACK',.32)){set('side');return}
  const ok=d.home!=null&&d.home!==other
  if(tap('start',ok?'BUILD FLEET  ▸':'SELECT A GOLD RING',w*.34,base+3,w*.66-5,foot-7,true,ok)&&ok){
   if(b.start(p.id,d.list,d.home,a,d.picks,d.prefs)){hideMap();return 'play'}
   d.error='Register unavailable · return and retry'
  }
  return
 }
 if(d.view==='side'){
  const p=d.plate,lists=mainLists(d.war),allowed=Object.entries(warRaiders(d.war))
  info(p.blocked||'Choose your command  ·  2,000 point register')
  if(bottom()){d.plate=null;set('plates');return}
  if(p.blocked){draw('lock','EIDOLON   /   REFERENCE ONLY\n\nTwo systems marked ? on the printed map.\nNo repair or supply values assigned.',6,head,w-12,area,false,true);return}
  lists.forEach((list,i)=>{
   const old=b.saved(p.id,list)
   if(tap('side'+i,b.name(list)+'\n'+(old?old.summary:'New command'),6+i*(w-6)/2,head,(w-18)/2,.26*area,true,d.list===list,w<370?12:14)){d.list=list;d.roll=null;d.picks=[]}
  })
  const old=b.saved(p.id,d.list)
  draw('sideInfo',old?'SAVED COMMAND':allowed.length?'OPTIONAL RAIDERS   ·   1,500 POINTS EACH':'REQUIRED MISSIONS',5,head+.28*area,w-10,.12*area,false,true,12)
  if(old)draw('resume',old.detail,8,head+.4*area,w-16,area*.29,false,false)
  else if(!allowed.length)draw('story','The Gauntlet   →   Parol’s Bait\n→   Defence of Pelucidar',7,head+.4*area,w-14,area*.29,false,false)
  else allowed.forEach(([id,list],i)=>{
   const ally=d.war==='crusade'&&((id==='eldar')===(d.list===lists[0])),on=d.picks.includes(id)
   if(tap('r'+i,(ally?'Allied  ·  ':on?'✓  ':'+  ')+b.name(list),7,head+area*(.41+.14*i),w-14,.14*area-3,!ally,on,13))d.picks=on?d.picks.filter(k=>k!==id):[...d.picks,id]
  })
  if(!old){if(tap('prefs','SCENARIOS   ·   '+(d.prefs?.off.length||0)+' disabled  ▸',6,head+area*.70,w-12,area*.11,true,false,12))d.filters=true}
  else draw('page','REMASTERED   /   '+p.page+'      ·      XR   /   15',0,head+area*.70,w,area*.11,false,false,11)
  if(tap('roll',old?'OPEN REGISTER  ▸':d.roll?'PICK HOME  ▸':'ROLL FOR FIRST PICK  ▸',6,head+.82*area,w-12,area*.17,true,true)){
   if(old){if(b.open(old.id))return 'play'}else{d.roll??=b.roll(p);d.home=null;set('pick')}
  }
  return
 }
 if(d.view==='plates'){
  info('Select a sub-sector  ·  gold marks a saved command')
  if(bottom()){d.war=null;set('');return}
  for(const [i,p] of plates.filter(p=>p.war===d.war).entries())if(pair(i,p.name+'\n'+(p.blocked?'Reference only':p.nodes.length+' systems'),mainLists(p.war).some(k=>b.saved(p.id,k)))){
   d.plate=p;d.list=mainLists(d.war)[0];d.picks=[];d.roll=null;set('side');return
  }
  return
 }
 info('Capture the last enemy system. Progress saves on this device.')
 if(bottom('◂ BACK',.42))return 'back'
 if(tap('old','CUSTOM CAMPAIGN  ▸',w*.44,base+3,w*.56-5,foot-7,true,false,12)){set('legacy');return}
 const saved=b.saves[0],n=saved?5:4,pitch=area/n
 const row=(i,k,text,hot)=>tap(k,text,6,head+i*pitch,w-12,pitch-5,true,hot,compact?12:15)
 let i=0
 if(saved&&row(i++,'last','RESUME   ·   '+saved.plate+'\n'+saved.summary,true)&&b.open(saved.id))return 'play'
 for(const [id,name] of Object.entries(campaigns))if(row(i++,id,name+'\n'+plates.filter(p=>p.war===id).length+' sub-sectors',false)){d.war=id;set('plates');return}
 if(b.retry){if(row(i,'retry','RETRY SAVE',true))b.retry()}else if(row(i,'prefs','SCENARIOS   ·   NEW CAMPAIGNS  ▸'))d.filters=true
}
