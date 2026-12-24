import {awards} from './medallist.js'
import {citations,scenarios} from './citations.js'
import {count269,factionGoal,killGoal,killsFor,recordOf,winLine} from './honours.js'
// Preserve the original icon coordinates. Per-scenario wins are medals, never trophy slots.
const atlasSlots=["admiral", null, null, "ai_iyanden", "ai_clash", "ai_fleet", "ai_engage", "ai_raid", "ai_daemon131", "ai_blockade", "ai_chance", "ai_assault", "ai_parol132", "ai_bait", "ai_surprise136", "ai_alien135", "ai_purge", "ai_strike", "ai_escalation", "ai_mach", "ai_pelu", "ai_hidden", "ai_navigate", "ai_domination", "ai_storm", "ai_convoy", "ai_clashline", "ai_ambush", "ai_rear", "ai_spaceport", "ai_rescue", "ai_docks", "ai_breaker", null, null, null, null, "conquer", "veteran", "virus", "friend", "friendly", "dog", "modder", "onlinewin", "rank_chaos", "rank_navy", "rank_mech", "rank_necron", "rank_eldar", "rank_dark", "rank_tau", "rank_hive", "rank_ork", "rank_marine", "rank_trader", "rank_inq", "build0", "build1", "build2", "kill0", "kill1", "kill2", "kill3", "kill4", "kill5", "sacrifice", "woops", "campaign_chaos", "campaign_navy", "campaign_mech", "campaign_necron", "campaign_eldar", "campaign_dark", "campaign_tau", "campaign_hive", "campaign_ork", "campaign_marine", "campaign_trader", "campaign_inq"]
const cups=['joint_vs','joint_co','magician',...atlasSlots.filter(k=>k&&!k.startsWith("ai_")).flatMap(k=>k==="conquer"?[k,"bane"]:[k])]
const localKeys=Object.keys(awards).filter(k=>!cups.includes(k))
const groups=['Career','Multi Player','Fleet builds','Weapons','Factions','Campaign victories']
const factions=['Chaos','Imperial Navy','Mechanicus','Necrons','Eldar','Dark Eldar','Tau','Tyranids','Orks','Marines','Rogue Traders','Inquisition']
const bins=groups.map((_,i)=>cups.filter(k=>i===(['joint_vs','joint_co','virus','friend','friendly','dog','onlinewin'].includes(k)?1:k.startsWith('build')?2:k.startsWith('kill')?3:k.startsWith('rank')?4:k.startsWith('campaign_')?5:0)))
const wars=localKeys.filter(k=>k.startsWith('war_'))
let focus23=null,leaf23=0,filter23=0
let tab=0,section=0,pageNo=0
export function showCabinet(which){focus23=null;tab=which;section=0;pageNo=0}
export function cabinet(box,escape=false){
 const r=recordOf(me),flag=k=>r?.flags[citations.indexOf(k)]||0,all=tab?localKeys:cups
 const keys=tab?(section===0?localKeys.filter(k=>!k.startsWith('war_')):wars.slice((section-1)*12,section*12)):bins[section]
 const [sx,sy,sw,sh]=canvas.safeArea,compact=canvas.width<600||sh<480
 if(compact){const draw=box;box=(id,label,where,tap,color,style='')=>draw(id,label,where,tap,color,style+';z-index:'+(id==='veil'?40:id.startsWith('inspectCup')?43:41)+';')}
 const W=compact?Math.min(530,sw-24-Math.max(0,48-(canvas.width-sx-sw))):Math.min(556,canvas.width-62),H=compact?Math.min(sh-24,750):Math.min(canvas.height-14,750),X=compact?sx+Math.max(10,(sw-W-48)/2):(canvas.width-W-44)/2,Y=compact?sy+(sh-H)/2:(canvas.height-H)/2
 const space=H-(compact?166:161),n=Math.max(1,Math.floor(space/(compact?(sh<480?120:185):W<370?128:108))),pages=Math.ceil(keys.length/n),row=space/n
 pageNo=Math.min(pageNo,pages-1)
 const gold='#ffdb90',blue='#9ae4ff',accent=tab?blue:gold
 const pos=(x,y,w,h)=>`left:${X+x}px;top:${Y+y}px;width:${w}px;height:${h}px;`
 const trim='padding:0;display:flex;align-items:center;justify-content:center;font-size:14px;line-height:1.15;'
 box('veil','','inset:0;',false,gold,'background:linear-gradient(135deg,#1b1524fa,#060610fa);border:none;')
 if(focus23){
  if(escape||ledger23(box,r,flag,pos,trim,W,H)){focus23=null}
  return false
 }
 if(escape)return true
 if(compact){
  const total=all.filter(flag).length+' / '+all.length
  for(const i of [0,1])if(box('case'+i,(i?'Medals':'Trophies')+(tab===i?'  ·  '+total:''),pos(i*(W+6)/2,0,(W-6)/2,43),true,i?blue:gold,trim+(tab===i?'border-color:'+accent+';':'opacity:.7;'))&&tab!==i){showCabinet(i);return false}
  for(const d of [-1,1])if(box('category'+d,d<0?'◀':'▶',pos(d<0?0:W-44,52,44,42),true,accent,trim)){const m=tab?factions.length+1:groups.length;section=(section+d+m)%m;pageNo=0;return false}
  box('chapter',tab?(section?'Campaign · '+factions[section-1]:'Scenarios'):groups[section],pos(46,52,W-92,42),false,accent,trim+'background:none;box-shadow:none;border:none;font-size:16px;')
 }else{
 for(let i=0;i<2;i++)if(box('case'+i,i?'MEDALS':'TROPHIES',pos(i*(W+4)/2,0,(W-4)/2,42),true,i?blue:gold,trim+(tab===i?'border:2px solid '+accent:'opacity:.65;'))&&tab!==i){showCabinet(i);return false}
 box('register',(tab?'Local honours':'Spawn trophies')+'   ·   '+all.filter(flag).length+' / '+all.length+' earned',pos(0,42,W,28),false,accent,trim+'background:none;border:none;')
 for(const d of [-1,1])if(box('category'+d,d<0?'◀':'▶',pos(d<0?0:W-48,71,48,40),true,accent,trim)){const m=tab?factions.length+1:groups.length;section=(section+d+m)%m;pageNo=0;return false}
 box('chapter',tab?(section?'Campaign · '+factions[section-1]:'Scenarios'):groups[section],pos(51,71,W-102,40),false,accent,trim)
 }
 keys.slice(pageNo*n,pageNo*n+n).forEach((k,j)=>{
  const [title,desc]=awards[k],i=keys.indexOf(k),s=flag(k),top=(compact?104:115)+j*row
  const progress=tab?'':section===2?(r?.buildWins[i]||0)+'/5':section===3?(s?'':killsFor(r,+k.slice(4))+'/'+killGoal(+k.slice(4))):section===4?(r?.factions[i]||0)+'/' +factionGoal:k==='onlinewin'&&!flag(k)?Math.min(5,r?.duelWins||0)+'/5':k==='friend'&&!flag(k)?(r?.friendBattles||0)+'/5':k==='veteran'?(r?.wins||0)+'/5':(k==='conquer'||k==='bane')?Math.min(30,count269(r,k==='bane'))+'/30':k==='modder'?'Manual review':''
  const status=compact&&s===3&&!tab?'✓ Earned':s?(tab?'Awarded':s===3?'Acknowledged':'Earned · syncing'):'Locked'
  const a=atlasSlots.indexOf(k==='joint_vs'?'onlinewin':k==='joint_co'?'friend':k),size=compact?48:W<370?54:72,pad=compact?(tab?14:64):tab?8:size+9
  box('award'+j,'',pos(0,top,W,row-(compact?10:5)),false,accent,'border-color:'+(s?accent:'#48394d')+';background:linear-gradient(115deg,#2b202d,#141321);')
  if(k==='conquer')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background:url("cdn/value.7097d60cada376c58611696528a0e56431a1410187ae957600a77f9aeb4fd3e6.png") center / contain no-repeat;')
  else if(k==='dog')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background: url("cdn/value.8babe4c55ff778defcb0d25e9258f7c3b7bee5804a2ee83a63cbdfd76e2d0132.png") center / contain no-repeat;')
  else
  if(k==='bane')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background:url("cdn/value.00617a81726f086635ab1358090d230c0333473953cf4391ea16cbc84cf5b999.png") center / contain no-repeat;')
  else if(k==='magician')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background: url("cdn/value.27b4e44354469ec7aa95abd7db78eb7c6fe9e09b72225b6b43fb13103b79716b.png") center / contain no-repeat;opacity:'+(s?1:.74)+';')
  else if(!tab)box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,`padding:0;border:none;box-shadow:none;background: url("cdn/value.6149f8b5d146f49a6323ec19b2ab5ce6cbdd9ffec983604128a194a121b2bb04.png") -${a%10*size}px -${Math.floor(a/10)*size}px / ${size*10}px ${size*8}px no-repeat;opacity:${s?1:.74};`)
  const plain='padding:0;background:none;border:none;box-shadow:none;text-align:left;line-height:1.16;'
  if(compact){
   const tight=row<166,tw=W-pad-12,dy=tight?28:Math.min(55,row*.27)
   box('name'+j,title,pos(pad,top+4,tw,dy-4),false,accent,plain+'display:flex;align-items:center;font-size:'+(tight?14:15)+'px;')
   box('desc'+j,desc,pos(pad,top+dy,tw,row-dy-38),false,'#e1d9df',plain+'font:normal '+(tight?'13px/1.14':'14px/1.3')+' Georgia,serif;')
  }else{
  box('name'+j,title,pos(pad,top+7,W-pad-5,34),false,accent,plain+'font-size:15px;')
  box('desc'+j,desc,pos(pad,top+(title.length*8>W-pad-5?43:29),W-pad-6,row-40),false,'#eee4de',plain+'font:normal 14px/1.15 Georgia,serif;')
  }
  const track=!tab&&goal23(k,i,r)
  if(track&&box('inspectCup23'+j,'',pos(0,top,W,row-(compact?10:5)),true,gold,'background:transparent;box-shadow:none;border:none;z-index:21;&:hover{border:1px solid #ffd98e;}')){
    focus23={k,i};leaf23=filter23=0
  }
  box('earned'+j,status+(track?'   ·   '+Math.min(...track)+'/'+track[1]+'   ›':progress?'   ·   '+progress:''),pos(pad,top+row-(compact?37:26),W-pad-6,18),false,s?gold:'#b6aac5',plain+'font-size:12px;')
 })
 if(compact){
  const y=H-44
  if(pages>1){
   for(const d of [-1,1])if(box('sheet'+d,d<0?'◀':'▶',pos(d<0?W-148:W-44,y,44,44),true,accent,trim))pageNo=(pageNo+d+pages)%pages
   box('folio23',(pageNo+1)+' / '+pages,pos(W-104,y,60,44),false,accent,trim+'background:none;border:none;box-shadow:none;')
  }
  return box('caseClose','◂ Back',pos(0,y,Math.min(110,W-155),44),true,gold,trim)
 }
 for(const d of [-1,1])if(pages>1&&box('sheet' +d,d<0?'◀':'▶',pos(d<0?0:W-48,H-43,48,42),true,accent,trim))pageNo=(pageNo+d+pages)%pages
 return box('caseClose','◂ BACK    ·    '+(pageNo+1)+' / '+pages,pos(51,H-43,W-102,42),true,gold,trim)
}

function goal23(k,i,r){
 if(k==='conquer'||k==='bane')return [count269(r,k==='bane'),30]
 if(k.startsWith('rank_'))return [r?.factions[i]||0,factionGoal]
 if(k.startsWith('build'))return [r?.buildWins[i]||0,5]
 if(k.startsWith('kill'))return [killsFor(r,i),killGoal(i)]
 const field=({onlinewin:'duelWins',veteran:'wins',friend:'friendBattles'})[k]
 if(field)return [r?.[field]||0,5]
}
function ledger23(box,r,flag,pos,trim,W,H){
 const {k,i}=focus23,[title,desc]=awards[k],hard=k==='bane',list=hard||k==='conquer'
 const [total,goal]=goal23(k,i,r),gold='#ffdc95',green='#93eaca',ice='#b9dfff'
 const text=trim+'background:none;border:none;box-shadow:none;'
 box('goalTitle23',title,pos(0,0,W,38),false,gold,text+'font-size:18px;')
 box('goalCount23',Math.min(total,goal)+' / '+goal+(list?(hard?'   ·   Hard wins':'   ·   Any difficulty'):'')+'   ·   '+(flag(k)?'Earned':Math.max(0,goal-total)+' left'),pos(0,39,W,32),false,green,trim)
 let pages=1
 if(list){
  const entries=scenarios.map((id,j)=>{
   const won=!!flag('ai_'+id),tough=!!r?.hardWins269?.[j]
   return {name:({gauntlet:'The Gauntlet',snake:'Head of the Snake',conquest:'Conquest'})[id]||awards['ai_'+id]?.[0]?.split(' •')[0]?.replace('’S','’s')||id,done:hard?tough:won,tough,won,played:!!r?.played23?.[j]}
  })
  const rows=entries.filter(e=>!filter23||e.done===(filter23===2))
  const n=Math.max(1,Math.floor((H-167)/42)),height=Math.min(53,(H-167)/n)
  pages=Math.max(1,Math.ceil(rows.length/n));leaf23=Math.min(leaf23,pages-1)
  for(const [f,label] of ['All','To win','Won'].entries())if(box('goalTab23'+f,label,pos(f*W/3,77,W/3-2,34),true,f===filter23?gold:ice,trim+(f===filter23?'border-color:#ffda90;background:#483326;':'opacity:.76;'))){filter23=f;leaf23=0}
  rows.slice(leaf23*n,leaf23*n+n).forEach((e,j)=>{
   const y=116+j*height,c=e.done?green:ice
   box('goalItem23'+j,(e.done?'✓  ':'○  ')+e.name,pos(0,y,W-83,height-3),false,c,trim+'justify-content:flex-start;text-align:left;padding:0 6px;font-size:'+(W<380?12:14)+'px;')
   box('goalState23'+j,e.done?(e.tough?'Hard ✓':'Won'):e.won?'Normal':e.played?'Played':'—',pos(W-81,y,81,height-3),false,c,trim+'font-size:12px;')
  })
  if(!rows.length)box('goalEmpty23',filter23===2?'No wins recorded':'All scenarios won',pos(0,116,W,42),false,ice,text)
 }else{
  box('goalDesc23',desc,pos(0,79,W,58),false,ice,text)
  const cols=5,h=Math.min(54,(H-193)/Math.ceil(goal/cols))
  for(let j=0;j<goal;j++)box('goalTick23'+j,(j<total?'✓  ':'')+(j+1),pos(j%cols*W/cols,141+Math.floor(j/cols)*h,W/cols-4,h-4),false,j<total?green:ice,trim+(j<total?'background:#163637;':'opacity:.65;'))
 }
 for(const d of [-1,1])if(pages>1&&box('goalPage23'+d,d<0?'◀':'▶',pos(d<0?0:W-48,H-43,48,42),true,gold,trim))leaf23=(leaf23+d+pages)%pages
 return box('goalBack23','◂ BACK'+(pages>1?'   ·   '+(leaf23+1)+' / '+pages:''),pos(51,H-43,W-102,42),true,gold,trim)
}
