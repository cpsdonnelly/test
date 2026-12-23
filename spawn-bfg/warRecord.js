import {plates,plateFor,plateGrade} from './atlasWar.js'
import {mainLists,warRaiders,completeChapter} from './warOrders.js'
import {makeRegisters,opponentLosses} from './warRegister.js'
export function slot(chart,list){return 'sector:'+chart+':'+list}
export function validRecord(k,r){
 const p=plateFor(r)
 if(!p||p.blocked||slot(p.id,r.listId)!==k||!mainLists(p.war).includes(r.listId)||r.warId!==p.war||!r.war91||!r.opponents?.[r.war91.enemy])return false
 const all=[...r.own,...r.rivals66]
 return new Set(all).size===all.length&&all.every(i=>Number.isInteger(i)&&p.nodes[i])
}
export function registerRows(root,name){
 return Object.entries(root).filter(([k,r])=>k.startsWith('sector:')&&validRecord(k,r)).map(([id,r])=>{
  const p=plateFor(r),w=r.war91
  const tag=r.pending33?'Appeals':w.verdict||name(r.listId)
  return {id,plate:p.name,summary:tag+' · '+r.own.length+' : '+r.rivals66.length,detail:name(r.listId)+' · '+w.games+' fought\n'+r.renown+' renown · '+r.own.length+' systems',at:r.changedAt||0}
 }).sort((a,b)=>b.at-a.at)
}
export function commission(root,chart,list,home,roll,picks,api){
 const p=plates.find(p=>p.id===chart),k=slot(chart,list)
 if(root[k]||!p||p.blocked||!p.nodes[home]||!mainLists(p.war).includes(list)||roll.enemy===home)return null
 const enemy=mainLists(p.war).find(k=>k!==list),raiderLists=warRaiders(p.war),bases={}
 for(const key of picks){if(!raiderLists[key])return null;bases[key]=Math.floor(Math.random()*p.nodes.length)}
 // AI preference, not a printed rule: strongest repair yard, break ties by connections.
 const r={chartId:p.id,listId:list,warId:p.war,own:[home],roll,war91:{enemy,raiderLists,picks:[...picks],player:1,rival:1,games:0,cursor:0,bases,chapter:0}}
 r.rivals66=[roll.enemy??pickSite(r,p.nodes.map((_,i)=>i).filter(i=>i!==home),enemy)]
 if(!makeRegisters(r,api))return null
 root[k]=r;return k
}
export function pickSite(r,options,list){
 const p=plateFor(r),score=i=>({Forge:3,Hive:3,Mining:2}[r.grades61?.[i]||plateGrade(r,i,list==='greentide')]||1)*20+p.routes[i].length
 return [...options].sort((i,j)=>score(j)-score(i))[0]
}
export function linked(r,own){
 const p=plateFor(r);return p.routes.flatMap((links,i)=>!own.includes(i)&&(!own.length||links.some(j=>own.includes(j)))?[i]:[])
}
export function infested(r,team,site){
 return r?.warId==='armageddon'&&(team?r.war91.enemy:r.listId)==='greentide'&&(team?r.rivals66:r.own).includes(site)&&!r.grades61?.[site]&&plateFor(r).nodes[site]?.[1]==='I'
}
export function settleBook(r,g,api){
 const q=r.order,w=r.war91
 if(!q)return
 if(!q.id && !g.target278 && q.scripted)completeChapter(r,q.key)
 const list=q.id?w.raiderLists[q.id]:w.enemy,foe=r.opponents[list]
 foe.renown=q.id?w.raiderRenown277?.[q.id]||1:w.rival
 foe.chartId=r.chartId;foe.grades61=r.grades61;foe.own=q.id?[]:r.rivals66.slice()
 const gain=q.atk===1&&q.raid&&/DEFEAT/.test(g.result)&&r.own.includes(g.dest)
 if(gain)foe.own.push(g.dest)
 foe.base=!!q.id&&!w.outposts?.[q.id]?.lost
 opponentLosses(r,list,g.ships,api)
 w.history??=[];w.history.push({key:q.key,at:g.dest,atk:q.atk,raider:q.id,verdict:g.result,chapter:w.chapter,renown:r.renown})
 delete r.order;delete r.contest
}
export function worldProfile(r,i,d){
 const p=plateFor(r);if(!p)return null
 const feature=p.features[i]||'',grade=r.grades61?.[i]||plateGrade(r,i,(d?r.war91.enemy:r.listId)==='greentide')
 return {grade,port:p.nodes[i][0]==='Port Maw',fort:feature.startsWith('Blackstone')}
}
export function defenceRoll(type,n){
 return {type,qty:Math.max(0,type==='Forge'?n+1:['Hive','Penal'].includes(type)?n:type==='Civilised'?n-1:type==='Uninhabited'?Math.ceil(n/2)-1:n-2)}
}
