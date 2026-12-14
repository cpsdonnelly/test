import { citations, scenarios } from './citations.js'
export const schema={slot:'u16',name:'text',step:'u32',done:'bool',error:'text'}
export const job={milestone:true}
export function recordOf(p){for(const t of having('ribbons','player'))if(t.player===p)return t.ribbons}
export function grant(r,name){const i=citations.indexOf(name);if(r&&i>=0&&!r.flags[i]){r.flags[i]=1;r.pending=true}}
export function medal(name){grant(recordOf(me),name)}
export function rating(){return recordOf(me)?.elo||1000}
export function seedCarrier(){return !me.guest&&me.name?.toLowerCase().replace(/^@/, '')==='thepangaean'}
export function carrier(){return seedCarrier()||!!recordOf(me)?.flags[citations.indexOf('virus')]}
const ids=['chaos','navy','mech','necron','eldar','dark','tau','hive','ork','marine','trader','inq']
function victory(r,f,duel=false){separate(r);if(duel)r.duelWins++;else r.soloWins++;r.wins++;if(r.wins>=5)grant(r,'veteran');let i=ids.indexOf(f);if(i>=0){r.factions[i]++;if(r.factions[i]>=100)grant(r,'rank_'+f)}}
export function solo(G,lists){const r=recordOf(me);if(!r||G.credited)return;G.credited=true;separate(r)
 const fac=team=>fleet89(lists[G.fleets?.[team]?.list],team)
 const f=fac(0);victory(r,f);qualify(r,G.composition);grant(r,'ai_'+G.scen);grant(r,'turn'+(G.mode||0));if(G.fleets?.[0]?.service){grant(r,'war_'+f+'_'+fac(1))}if(scenarios.every(k=>r.flags[citations.indexOf('ai_'+k)]))grant(r,'conquer')}
export function friend(p){return !!p&&Array.from(me.friends||[]).some(q=>q===p)}
export function settle(B){const a=B.books[B.side].online,t=B.books[1-B.side],b=t.online,r=recordOf(me);if(!a||!b||!r||!['Victory','Draw','Defeat'].includes(B.end)||r.last===a.salt&&r.foe===b.salt)return
 r.last=a.salt;r.foe=b.salt;const x=a.startElo||1000,y=b.startElo||1000,w=B.end==='Victory';const change=32*((w?1:B.end==='Draw'?.5:0)-1/(1+10**((y-x)/400)));r.elo=Math.max(1,x+Math.sign(change)*Math.round(Math.abs(change)));B.rating=r.elo
 if(friend(t.player))grant(r,'friend');if(!w)return;qualify(r,B.composition);victory(r,[2,5,7,10].includes(a.list)?'chaos':'navy',true);grant(r,'onlinewin');if(friend(t.player))grant(r,'friendly');if(b.infected)grant(r,'virus');if(y*4>=x*5)grant(r,'dog')}
export function profile(ships,points){let total=0,esc=0,capital=0,bay=0,clean=0,count=0;for(const s of ships){const p=points(s);if(!(p>0)||s.fixed)continue;const b=s.weapons.reduce((n,w)=>n+(w.bays||0),0);count++;total+=p;if(s.escort)esc+=p;else if(!s.transport&&!s.convoy)capital+=p;if(b>=2)bay+=p;if(!b)clean++}return total?[4*esc>=3*total,4*bay>=3*total,4*capital>=3*total&&4*clean>=3*count]:[]}
function qualify(r,groups){groups?.forEach((ok,i)=>{if(ok){r.buildWins[i]++;if(r.buildWins[i]>=5)grant(r,'build'+i)}})}
export function killsFor(r,k){return (k===5?r?.rams:r?.kills[k])||0}
export function checkKills(r){for(let k=0;k<6;k++)if(killsFor(r,k)>=10)grant(r,'kill'+k)}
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
 return `Wins: Solo ${a}  ·  Multiplayer ${b}`+(c>0?`  ·  Unsorted ${c}`:'')
}
