import {plates,plateGrade} from './atlasWar.js'
import {mapView,hideMap} from './warMap.js'
import {sectorCup} from './honours.js'
const charts=plates.filter(p=>!p.blocked),gold='#ffda90',ice='#a6deff',red='#ff9992'
const actions=['','Broadside','Flank','Brace'],modes=['','VERSUS','CO-OP'],campaign={gothic:'Gothic War',armageddon:'Armageddon',crusade:'13th Black Crusade'}
let chart=0,chosen=-1,confirm=false,shown='',lastBeat='',idx=0
function start(a,mode){
 a.mode=mode;a.epoch=1+Math.floor(Math.random()*2000000000);a.chart=chart;a.partner=null;a.request=null;a.phase=0;a.turn=0;a.command=0;a.active=true;a.winner=0;a.result=0;a.beat=1;a.order=0;a.round=0
 for(let i=0;i<32;i++)a.lands[i]=0
 for(let i=0;i<6;i++){a.hulls[i]=6;a.last[i]=0}
 a.wins[0]=0;a.wins[1]=0
}
const sites=(p,a,k)=>p.nodes.flatMap((_,i)=>a.lands[i]===k?[i]:[])
function choices(p,a){return p.routes.flatMap((v,i)=>a.phase===1?!a.lands[i]?[i]:[]:a.lands[i]!==a.command+1&&v.some(j=>a.lands[j]===a.command+1)?[i]:[])}
function next(a){a.beat++;a.order=0}
function choose(p,a,i){
 if(!choices(p,a).includes(i))return
 if(a.phase===1){a.lands[i]=a.command+1;a.command=1-a.command;if(!a.command)a.phase=2}
 else{a.phase=3;a.site=i;a.round=0;a.result=0;for(let k=0;k<6;k++)a.last[k]=0}
 next(a)
}
function captain(a){return a.mode===2?Math.floor(a.turn/2)%2:a.command}
function resolve(a,x,y){
 const co=a.mode===2
 // AI estimates the next stance from the last exchange, never reads the submitted pair.
 const ai=i=>{const v=a.last[i];return v&&Math.random()<.58?v%3+1:1+Math.floor(Math.random()*3)}
 const l=co?[x,y,(a.round%2?y:x)]:[x,x,x],r=co?[ai(0),ai(1),ai(2)]:[y,y,y]
 for(let i=0;i<3;i++){
  const u=l[i],v=r[i];a.last[i]=u;a.last[i+3]=v
  if(!a.hulls[i]||!a.hulls[i+3])continue
  const d=(u-v+3)%3
  a.hulls[i]=Math.max(0,a.hulls[i]-(d===2?3:d===0?1:0));a.hulls[i+3]=Math.max(0,a.hulls[i+3]-(d===1?3:d===0?1:0))
 }
 a.round++;next(a)
 const health=k=>a.hulls[k]+a.hulls[k+1]+a.hulls[k+2]
 const b=health(0),c=health(3)
 if(a.round<3&&b&&c)return
 a.result=b===c?3:b>c?1:2;a.phase=4
 if(a.result!==3)a.wins[a.result-1]++
}
function settle(p,a,claim){
 if(claim&&a.result===a.command+1)a.lands[a.site]=a.result
 if(!sites(p,a,1).length||!sites(p,a,2).length){a.winner=a.command+1;a.phase=5}
 else{
  for(let i=0;i<6;i++)a.hulls[i]=Math.min(6,a.hulls[i]+(a.hulls[i]?3:4))
  a.turn++;a.command=1-a.command;a.phase=2
 }
 next(a)
}
export function jointDesk(box,h){
 hideMap();const seats=[...having('jointWar','player')],mine=seats.find(q=>q.player===me)?.jointWar
 const [l,t,W,H]=canvas.safeArea,w=Math.min(W-54,590),x=l+(W-w)/2-14,ht=Math.min(H-14,690),y=t+(H-ht)/2,d=Math.min(58,ht/9),low=ht-d
 const draw=(k,label,top,active=false,c=ice,i=0,n=1,height=d-4)=>{const tap=box('joint'+k,label,`left:${x+i*w/n}px;top:${y+top}px;width:${w/n-3}px;height:${height}px;`,active,c,`display:flex;align-items:center;justify-content:center;padding:2px;line-height:1.15;font-size:${d<43||w<360?11:14}px;`);if(tap)h.play('click',.55);return tap}
 const leave=()=>{hideMap();confirm=false;chosen=-1;return true}
 if(!mine)return draw('wait','◂ BACK',low,true)
 const host=mine.mode?seats.find(q=>q.player===me):seats.find(q=>q.player===mine.request&&q.jointWar.epoch===mine.joinEpoch)
 if(!host){
  draw('title','SECTOR COMMAND   /   TWO ADMIRALS',0,false,gold)
  if(mine.request){draw('lost','Host away · return when they resume',d*3);if(draw('quit','Leave command',d*5,true))mine.request=null}
  else{
   const p=charts[chart]
   if(draw('chartPrev','‹',d,true,ice,0,5))chart=(chart+charts.length-1)%charts.length
   draw('plate',campaign[p.war]+'\n'+p.name,d,false,gold,1/3,5/3)
   if(draw('chartNext','›',d,true,ice,4,5))chart=(chart+1)%charts.length
   if(draw('vs','HOST VERSUS',d*2,true,gold,0,2))start(mine,1)
   if(draw('co','HOST CO-OP',d*2,true,gold,1,2))start(mine,2)
   draw('info','Linked systems · three exchanges per battle\nCapture the last enemy system to win',d*3)
   const open=seats.filter(q=>q.player!==me&&q.jointWar.active&&q.jointWar.mode&&!q.jointWar.partner)
   if(!open.length)draw('none','No open commands here · invite a friend to this room',d*5)
   if(idx>=open.length)idx=0
   for(const [i,q] of open.slice(idx,idx+3).entries()){
    const a=q.jointWar
    if(draw('join'+i,'JOIN '+modes[a.mode]+'  ·  '+q.player.name+'\n'+charts[a.chart].name,d*(4+i),true,gold)){mine.joinEpoch=a.epoch;mine.request=q.player;mine.active=true;mine.stamp=0;mine.order=0}
   }
   if(open.length>3&&draw('more','More hosts ›',d*7,true))idx+=3
  }
  if(draw('back','◂ BACK',low,true))return leave()
  return false
 }
 const a=host.jointWar,isHost=host.player===me,co=a.mode===2,p=charts[a.chart],side=isHost?0:1
 const peer=seats.find(q=>q.jointWar.request===host.player&&q.jointWar.joinEpoch===a.epoch&&(!a.partner||q.player===a.partner))
 const b=peer?.jointWar
 mine.active=true
 const token=a.epoch+':'+a.beat
 if(token!==shown){chosen=-1;confirm=false;shown=token}
 if(!isHost&&a.partner&&a.partner!==me){mine.request=null;return false}
 const teams=['Navy',p.war==='armageddon'?'Orks':'Chaos']
 draw('header',modes[a.mode]+'  /  '+p.name+'   ·   '+(co?(side?'Starboard':'Port'):teams[side])+'\n'+teams[0]+' '+sites(p,a,1).length+'    :    '+sites(p,a,2).length+' '+teams[1],0,false,gold)
 if(draw('back2','‹ PAUSE',low,true,ice,0,2)){mine.active=false;return leave()}
 if(draw('end',confirm?'CONFIRM LEAVE':'LEAVE WAR',low,true,red,1,2)){
  if(confirm){mine.active=false;mine.request=null;mine.mode=0;mine.partner=null;return leave()}confirm=true
 }
 if(a.phase!==5&&(!a.active||!b?.active||!a.partner)){
  draw('wait2',a.partner?'Command paused · both admirals must return':'Invite a friend to this room\nMulti Player → Campaigns → Join',d*2)
  if(isHost&&peer&&b.active&&!a.partner&&draw('accept','ACCEPT  ·  '+peer.player.name,d*4,true,gold)){a.partner=peer.player;a.phase=1;next(a)}
  if(!isHost)draw('pending','Waiting for '+host.player.name,d*5)
  return false
 }
 const mineTurn=side===captain(a),bot=co&&a.command===1,received=b?.stamp===a.beat&&b.joinEpoch===a.epoch
 const send=val=>{mine.order=val;mine.stamp=a.beat}
 if(a.phase<=2){
  const legal=choices(p,a),title=a.phase===1?'Choose home':'Attack a linked system'
  const hit=mapView({plate:p,x,y:y+d,w:w-3,h:low-d*2-5,own:sites(p,a,co||isHost?1:2),rival:sites(p,a,co||isHost?2:1),legal,selected:chosen,grade:i=>plateGrade({chartId:p.id},i),title:teams[a.command]+' · '+(a.phase===1?'Home':'Attack')})
  if(hit!=null)chosen=hit
  if(bot&&isHost){const targets=legal.filter(i=>a.lands[i]===1),v=targets.length?targets:legal;choose(p,a,v[Math.floor(Math.random()*v.length)])}
  else if(isHost&&!mineTurn&&received)choose(p,a,b.order-1)
  else if(mineTurn&&!bot){if(draw('target',legal.includes(chosen)?title+'  ·  '+p.systems[chosen]:'Select a gold ring · '+title,low-d,true,gold)&&legal.includes(chosen)){if(isHost)choose(p,a,chosen);else send(chosen+1)}}
  else draw('waiting','Awaiting '+(bot?'enemy orders':co?'your ally':teams[a.command]),low-d)
 }else if(a.phase===3){
  draw('site',p.systems[a.site]+'   ·   Exchange '+(a.round+1)+' / 3\n'+teams[a.command]+' attacking',d,false,gold)
  for(let j=0;j<3;j++)draw('hull'+j,['PORT','CENTRE','STARBOARD'][j]+'   '+a.hulls[j]+' : '+a.hulls[j+3]+'\n'+(a.last[j]?actions[a.last[j]]+'  /  '+actions[a.last[j+3]]:'Ready'),d*(2+j),false,a.hulls[j]>=a.hulls[j+3]?ice:red)
  draw('guide','Flank beats Broadside · Brace beats Flank\nBroadside beats Brace · ties hit both',d*5)
  draw('role',mine.stamp===a.beat?'Orders sent · awaiting other admiral':co?'You command '+(side?'starboard':'port')+((a.round%2===side)?' + centre':''):'One order for your entire line',d*6,false,gold)
  for(let j=1;j<=3;j++)if(draw('order'+j,actions[j],d*7,mine.stamp!==a.beat,mine.stamp===a.beat&&mine.order===j?gold:ice,j-1,3))send(j)
  if(isHost&&received&&a.stamp===a.beat)resolve(a,a.order,b.order)
 }else if(a.phase===4){
  if(lastBeat!==token){lastBeat=token;h.play('clank',.7)}
  const won=a.result===a.command+1
  draw('outcome',p.systems[a.site]+'  /  '+(a.result===3?'STALEMATE':teams[a.result-1]+' VICTORY'),d*2,false,gold)
  draw('score','Hull left · '+teams[0]+'  '+[0,1,2].map(i=>a.hulls[i]).join(' / ')+'\n'+teams[1]+'  '+[3,4,5].map(i=>a.hulls[i]).join(' / '),d*3)
  draw('claimInfo',won?'Victorious attacker may claim this system':'No territory changes hands',d*4)
  if(isHost&&received&&!mineTurn&&!bot)settle(p,a,b.order===1)
  else if((mineTurn&&!bot)||(isHost&&bot)){
   if(draw('claim',won?'CLAIM SYSTEM':'NEXT TURN',d*5,true,gold)){if(isHost)settle(p,a,true);else send(1)}
   else if(won&&!bot&&draw('decline','Decline territory',d*6,true)){if(isHost)settle(p,a,false);else send(2)}
  }else draw('hold','Awaiting orders',d*5)
 }else{
  const win=a.winner===(co?1:side+1)
  if(mine.claimed!==a.epoch){mine.claimed=a.epoch;if(win){sectorCup(co,a.winner===1?'navy':p.war==='armageddon'?'ork':'chaos');page.moment(co?'Two admirals take '+p.name:'Last system of '+p.name)}}
  draw('finish',win?'SECTOR VICTORY':'SECTOR LOST',d*3,false,win?gold:red)
  draw('history',teams[a.winner-1]+' holds the sector\n'+(a.turn+1)+' battles · '+a.wins[0]+' : '+a.wins[1],d*4)
 }
 return false
}
