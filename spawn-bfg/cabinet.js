import {awards} from './medallist.js'
import {citations,scenarios} from './citations.js'
import {count269,factionGoal,killGoal,killsFor,recordOf,winLine} from './honours.js'
// Preserve the original icon coordinates. Per-scenario wins are medals, never trophy slots.
const atlasSlots=["admiral", null, null, "ai_iyanden", "ai_clash", "ai_fleet", "ai_engage", "ai_raid", "ai_daemon131", "ai_blockade", "ai_chance", "ai_assault", "ai_parol132", "ai_bait", "ai_surprise136", "ai_alien135", "ai_purge", "ai_strike", "ai_escalation", "ai_mach", "ai_pelu", "ai_hidden", "ai_navigate", "ai_domination", "ai_storm", "ai_convoy", "ai_clashline", "ai_ambush", "ai_rear", "ai_spaceport", "ai_rescue", "ai_docks", "ai_breaker", null, null, null, null, "conquer", "veteran", "virus", "friend", "friendly", "dog", "modder", "onlinewin", "rank_chaos", "rank_navy", "rank_mech", "rank_necron", "rank_eldar", "rank_dark", "rank_tau", "rank_hive", "rank_ork", "rank_marine", "rank_trader", "rank_inq", "build0", "build1", "build2", "kill0", "kill1", "kill2", "kill3", "kill4", "kill5", "sacrifice", "woops", "campaign_chaos", "campaign_navy", "campaign_mech", "campaign_necron", "campaign_eldar", "campaign_dark", "campaign_tau", "campaign_hive", "campaign_ork", "campaign_marine", "campaign_trader", "campaign_inq"]
const cups=['magician',...atlasSlots.filter(k=>k&&!k.startsWith("ai_")).flatMap(k=>k==="conquer"?[k,"bane"]:[k])]
const localKeys=Object.keys(awards).filter(k=>!cups.includes(k))
const groups=['Career','Multiplayer','Fleet builds','Weapons','Factions','Campaign victories']
const factions=['Chaos','Imperial Navy','Mechanicus','Necrons','Eldar','Dark Eldar','Tau','Tyranids','Orks','Marines','Rogue Traders','Inquisition']
const bins=groups.map((_,i)=>cups.filter(k=>i===(['virus','friend','friendly','dog','onlinewin'].includes(k)?1:k.startsWith('build')?2:k.startsWith('kill')?3:k.startsWith('rank')?4:k.startsWith('campaign_')?5:0)))
const wars=localKeys.filter(k=>k.startsWith('war_'))
let tab=0,section=0,pageNo=0
export function showCabinet(which){tab=which;section=0;pageNo=0}
export function cabinet(box){
 const r=recordOf(me),flag=k=>r?.flags[citations.indexOf(k)]||0,all=tab?localKeys:cups
 const keys=tab?(section===0?localKeys.filter(k=>!k.startsWith('war_')):wars.slice((section-1)*12,section*12)):bins[section]
 const W=Math.min(556,canvas.width-62),H=Math.min(canvas.height-14,750),X=(canvas.width-W-44)/2,Y=(canvas.height-H)/2
 const n=Math.max(1,Math.floor((H-161)/(W<370?128:108))),pages=Math.ceil(keys.length/n),row=(H-161)/n
 pageNo=Math.min(pageNo,pages-1)
 const gold='#ffdb90',blue='#9ae4ff',accent=tab?blue:gold
 const pos=(x,y,w,h)=>`left:${X+x}px;top:${Y+y}px;width:${w}px;height:${h}px;`
 const trim='padding:0;display:flex;align-items:center;justify-content:center;font-size:14px;line-height:1.15;'
 box('veil','','inset:0;',false,gold,'background:linear-gradient(135deg,#1b1524fa,#060610fa);border:none;')
 for(let i=0;i<2;i++)if(box('case'+i,i?'MEDALS':'TROPHIES',pos(i*(W+4)/2,0,(W-4)/2,42),true,i?blue:gold,trim+(tab===i?'border:2px solid '+accent:'opacity:.65;'))&&tab!==i){showCabinet(i);return false}
 box('register',(tab?'Local honours':'Spawn trophies')+'   ·   '+all.filter(flag).length+' / '+all.length+' earned',pos(0,42,W,28),false,accent,trim+'background:none;border:none;')
 for(const d of [-1,1])if(box('category'+d,d<0?'◀':'▶',pos(d<0?0:W-48,71,48,40),true,accent,trim)){const m=tab?factions.length+1:groups.length;section=(section+d+m)%m;pageNo=0;return false}
 box('chapter',tab?(section?'Campaign · '+factions[section-1]:'Scenarios'):groups[section],pos(51,71,W-102,40),false,accent,trim)
 keys.slice(pageNo*n,pageNo*n+n).forEach((k,j)=>{
  const [title,desc]=awards[k],i=keys.indexOf(k),s=flag(k),top=115+j*row
  const progress=tab?'':section===2?(r?.buildWins[i]||0)+'/5':section===3?(s?'':killsFor(r,+k.slice(4))+'/'+killGoal(+k.slice(4))):section===4?(r?.factions[i]||0)+'/' +factionGoal:k==='onlinewin'&&!flag(k)?Math.min(5,r?.duelWins||0)+'/5':k==='friend'&&!flag(k)?(r?.friendBattles||0)+'/5':k==='veteran'?(r?.wins||0)+'/5':(k==='conquer'||k==='bane')?Math.min(30,count269(r,k==='bane'))+'/30':k==='modder'?'Manual review':''
  const status=s?(tab?'Awarded':s===3?'Acknowledged':'Earned · syncing'):'Locked'
  const a=atlasSlots.indexOf(k),size=W<370?54:72,pad=tab?8:size+9
  box('award'+j,'',pos(0,top,W,row-5),false,accent,'border-color:'+(s?accent:'#48394d')+';background:linear-gradient(115deg,#2b202d,#141321);')
  if(k==='conquer')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background:url("cdn/value.7097d60cada376c58611696528a0e56431a1410187ae957600a77f9aeb4fd3e6.png") center / contain no-repeat;')
  else if(k==='dog')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background: url("cdn/value.8babe4c55ff778defcb0d25e9258f7c3b7bee5804a2ee83a63cbdfd76e2d0132.png") center / contain no-repeat;')
  else
  if(k==='bane')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background:url("cdn/value.00617a81726f086635ab1358090d230c0333473953cf4391ea16cbc84cf5b999.png") center / contain no-repeat;')
  else if(k==='magician')box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,'padding:0;border:none;box-shadow:none;background: url("cdn/value.27b4e44354469ec7aa95abd7db78eb7c6fe9e09b72225b6b43fb13103b79716b.png") center / contain no-repeat;opacity:'+(s?1:.74)+';')
  else if(!tab)box('art'+j,'',pos(4,top+(row-size-5)/2,size,size),false,gold,`padding:0;border:none;box-shadow:none;background: url("cdn/value.6149f8b5d146f49a6323ec19b2ab5ce6cbdd9ffec983604128a194a121b2bb04.png") -${a%10*size}px -${Math.floor(a/10)*size}px / ${size*10}px ${size*8}px no-repeat;opacity:${s?1:.74};`)
  const plain='padding:0;background:none;border:none;box-shadow:none;text-align:left;line-height:1.16;'
  box('name'+j,title,pos(pad,top+7,W-pad-5,34),false,accent,plain+'font-size:15px;')
  box('desc'+j,desc,pos(pad,top+(title.length*8>W-pad-5?43:29),W-pad-6,row-40),false,'#eee4de',plain+'font:normal 14px/1.15 Georgia,serif;')
  box('earned'+j,status+(progress?'   ·   '+progress:''),pos(pad,top+row-26,W-pad-6,18),false,s?gold:'#b6aac5',plain+'font-size:12px;')
 })
 for(const d of [-1,1])if(pages>1&&box('sheet'+d,d<0?'◀':'▶',pos(d<0?0:W-48,H-43,48,42),true,accent,trim))pageNo=(pageNo+d+pages)%pages
 return box('caseClose','BACK    ·    '+(pageNo+1)+' / '+pages,pos(51,H-43,W-102,42),true,gold,trim)
}
