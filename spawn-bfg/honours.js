import { citations, scenarios } from './citations.js'
export const schema={slot:'u16',name:'text',step:'u32',done:'bool',error:'text'}
export const job={milestone:true}
export function recordOf(p){for(const t of having('ribbons','player'))if(t.player===p)return t.ribbons}
export function grant(r,name){const i=citations.indexOf(name);if(r&&i>=0&&!r.flags[i]){if(name.startsWith('ai_'))r.flags[i]=3;else{r.flags[i]=1;r.pending=true}}}
export function medal(name){grant(recordOf(me),name)}
export function rating(){return recordOf(me)?.elo||1000}
export function seedCarrier(){return !me.guest&&me.name?.toLowerCase().replace(/^@/, '')==='thepangaean'}
export function carrier(){return seedCarrier()||!!recordOf(me)?.flags[citations.indexOf('virus')]}
const ids=['chaos','navy','mech','necron','eldar','dark','tau','hive','ork','marine','trader','inq']
export const factionGoal=20
export function checkFactions(r){for(let i=0;i<ids.length;i++)if(r.factions[i]>=factionGoal)grant(r,'rank_'+ids[i])}
function victory(r,f,duel=false){separate(r);if(duel)r.duelWins++;else r.soloWins++;r.wins++;if(r.wins>=5)grant(r,'veteran');let i=ids.indexOf(f);if(i>=0){r.factions[i]++;if(r.factions[i]>=factionGoal)grant(r,'rank_'+f)}}
// The Magician: a surviving escort squadron does not excuse a lost member.
export function magician198(r,ships,side,mine,theirs,opening){
 const material=opening??[0,1].map(t=>ships.reduce((v,s)=>v+(s.team===t?(s.points??((s.pts??0)+(s.cmd?.pts||0))):0),0))
 if(material[side]>material[1-side])return
 const fleet=ships.filter(s=>s.team===side&&!s.fixed&&!s.ground)
 if(mine>theirs&&fleet.length&&fleet.every(s=>!s.dead&&(s.hp>0||s.fled>0)&&!(s.rescue&&s.off&&!s.escaped)))grant(r,'magician')
}
// Scenario indices are persistent. Append only; a win on Hard also earns the regular medal.
export function count269(r,hard){return scenarios.filter((k,i)=>hard?r?.hardWins269?.[i]:r?.flags[citations.indexOf('ai_'+k)]).length}
export function check269(r){if(count269(r,false)>=30)grant(r,'conquer');if(count269(r,true)>=30)grant(r,'bane')}
export function solo(G,lists,mine,theirs,points){if(G.underStrength||G.practice385||G.edit385||G.custom823||G.auto||G.scen?.startsWith("fan"))return;const r=recordOf(me);if(!r||G.credited)return;G.credited=true;separate(r)
 if(points&&!G.auto&&G.result==='VICTORY')magician198(r,G.ships,0,mine,theirs,G.opening363)
 const fac=team=>fleet89(lists[G.fleets?.[team]?.list],team)
 const f=fac(0);victory(r,f);qualify(r,G.composition);grant(r,'ai_'+G.scen);if(G.fleets?.[0]?.service){grant(r,'war_'+f+'_'+fac(1))}const i=scenarios.indexOf(G.scen);if(i>=0&&G.hard193&&!G.auto&&/VICTORY/.test(G.result)&&r.hardWins269)r.hardWins269[i]=1;if(!G.auto&&/VICTORY/.test(G.result))check269(r)}
export function friend(p){return !!p&&Array.from(me.friends||[]).some(q=>q===p)}
// One write path for live and late results. Calculate from starting ratings,
// but apply the signed delta to the current total, not a stale snapshot.
export function applyDuelRating(r,a,b,end){
 if(!a?.salt||!b?.salt||!r||!['Victory','Draw','Defeat'].includes(end)||r.last===a.salt&&r.foe===b.salt)return
 // Preserve the previous 31 results as well as last, including the legacy pair.
 const recent=r.recent1335
 if(recent){
  for(let i=0;i<62;i+=2)if(recent[i]===a.salt&&recent[i+1]===b.salt)return
  if(r.last&&r.foe){for(let i=61;i>=2;i--)recent[i]=recent[i-2];recent[0]=r.last;recent[1]=r.foe}
 }
 r.last=a.salt;r.foe=b.salt;const x=a.startElo||1000,y=b.startElo||1000,w=end==='Victory';const change=32*((w?1:end==='Draw'?.5:0)-1/(1+10**((y-x)/400)));r.elo=Math.max(1,(r.elo||x)+Math.sign(change)*Math.round(Math.abs(change)));return r.elo
}
// Live and recovered rated results share the salt-pair guard and basic
// victory record. Only a live table can substantiate ship/score awards.
export function postDuel(r,a,b,end,list){
 const result=applyDuelRating(r,a,b,end)
 if(result&&end==='Victory'){
  victory(r,list?fleet89(list,a.side):[2,5,7,10].includes(a.list)?'chaos':'navy',true)
  if(r.duelWins>=5)grant(r,'onlinewin')
  if((b.startElo||1000)*4>=(a.startElo||1000)*5)grant(r,'dog')
 }
 return result
}
export function settle(B){
 const a=B.books[B.side].online,t=B.books[1-B.side],b=t.online,r=recordOf(me)
 const result=postDuel(r,{salt:a.salt,startElo:a.startElo,list:a.list,side:B.side},b,B.end,B.awardLists1327?.[B.side]);if(!result)return
 B.rating=result
 const w=B.end==='Victory'
 if(friend(t.player)){r.friendBattles=Math.min(5,(r.friendBattles||0)+1);if(r.friendBattles===5)grant(r,'friend')}
 if(!w)return;if(B.score)magician198(r,B.ships,B.side,B.score[B.side],B.score[1-B.side]);qualify(r,B.composition);if(friend(t.player))grant(r,'friendly');if(b.infected)grant(r,'virus')}
export function profile(ships,points){let total=0,esc=0,caps=0,capital=0,bay=0,clean=0,count=0;for(const s of ships){const p=points(s);if(!(p>0)||s.fixed)continue;const b=s.weapons.reduce((n,w)=>n+(w.bays||0),0);count++;total+=p;if(s.escort)esc++;else if(!s.transport&&!s.convoy){caps++;capital+=p;}if(b>=2)bay+=p;if(!b)clean++}return total?[caps===0||esc>=2*caps,4*bay>=3*total,4*capital>=3*total&&4*clean>=3*count]:[]}
function qualify(r,groups){groups?.forEach((ok,i)=>{if(ok){r.buildWins[i]++;if(r.buildWins[i]>=5)grant(r,'build'+i)}})}
export function killsFor(r,k){return (k===5?r?.rams:r?.kills[k])||0}
export function killGoal(k){return k===5?1:k===0?15:5}
export function checkKills(r){for(let k=0;k<6;k++)if(killsFor(r,k)>=killGoal(k))grant(r,'kill'+k)}
export function sink(k){
 if(!Number.isInteger(k)||k<0||k>6)return
 const r=recordOf(me);if(!r)return
 // A boarding torpedo is both a torpedo and a boarding raid. One destroyed hull, two eligible records.
 if(k===6){r.kills[1]++;r.kills[2]++}
 else if(k===5)r.rams++
 else r.kills[k]++
 checkKills(r)
}

export function fleet89(l,team=0){return ({mechanicus:'mech',necrons:'necron',eldar:'eldar',darkeldar:'dark',tau:'tau',tyranids:'hive',orks:'ork',marines:'marine',rogue:'trader',inquisition:'inq'})[l?.fac]||((l?.side??team)?'chaos':'navy')}

// Freeze the proven minimum before the next award. Overlapping sources
// cannot be added. Old duels only ever credited Chaos or Navy.
export function separate(r){
 if(!r)return
 // Since win counting began, every settled duel has written Elo (at least 1),
 // both game salts, and a winning duel also sets the victory flags.
 if(r.wins&&!r.duelWins&&!r.elo&&!r.last&&!r.foe&&!['retired87_rival','onlinewin','dog','friendly'].some(k=>r.flags[citations.indexOf(k)])){
  r.soloWins=r.wins;r.splitWins=true;return
 }
 if(r.splitWins)return
 if(r.wins){
  let ai=0,war=0,turn=0,other=0,mp=0
  citations.forEach((k,i)=>{if(r.flags[i]){
   if(k.startsWith('ai_'))ai++
   if(k.startsWith('war_'))war++
   if(k.startsWith('turn'))turn++
   if(['retired87_rival','onlinewin','dog','friendly'].includes(k))mp=1
  }})
  for(let i=2;i<12;i++)other+=r.factions[i]
  const solo=Math.max(ai,war,turn,other,r.flags[citations.indexOf('admiral')]?1:0)
  if(solo+mp<=r.wins){r.soloWins=solo;r.duelWins=mp}
 }
 r.splitWins=true
}
export function winLine(r){
 const a=r?.soloWins||0,b=r?.duelWins||0,c=(r?.wins||0)-a-b
 return `Single Player ${a}  ·  Multi Player ${b}`+(c>0?`  ·  Unsorted ${c}`:'')
}
export function sectorCup(co,f){const r=recordOf(me);if(r){grant(r,co?'joint_co':'joint_vs');victory(r,f,true)}}

export function playedScenario23(key){const i=scenarios.indexOf(key),r=recordOf(me);if(i>=0&&r?.played23)r.played23[i]=1}
