import {citations} from './citations.js'
import {grant,seedCarrier,checkKills,separate} from './honours.js'
export const schema={next:'time',watch:'time',career87:'bool',admiral:'bool',yards:'bool',rival:'bool',issued:'u8',flags:'u8[256]',pending:'bool',elo:'u32',buildWins:'u32[3]',kills:'u32[5]',rams:'u32',wins:'u32',factions:'u32[12]',last:'u32',foe:'u32',soloWins:'u32',duelWins:'u32',splitWins:'bool'}
// Only add creators verified by Spawn's player mods catalogue.
const modAuthors=[]
// 1 earned, 2 submitted, 3 acknowledged. Retry interrupted submissions on entry.
const checked=new Set()

export function step(){
 for(const t of having('ribbons','player')){
  const r=t.ribbons;if(t.player===me&&(!r.splitWins||r.wins>r.soloWins&&!r.elo&&!r.duelWins&&!checked.has(t)))separate(r)
  if(t.player===me&&seedCarrier())grant(r,'virus')
  if(t.player===me&&modAuthors.includes(me.name))grant(r,'modder')
  const enter=!checked.has(t);checked.add(t)
  const state=r; if(enter){if(r.flags[citations.indexOf('retired87_rival')])grant(r,'onlinewin');checkKills(r);state.next=0;state.watch=0}
  const active=new Set()
  for(const a of having('honours','player'))if(a.player===t.player){
   const j=a.honours,i=j.slot?j.slot-1:citations.indexOf(j.name)
   if(!j.done){active.add(i);continue}
   if(i>=0&&r.flags[i]&&r.flags[i]!==3){
    if(!j.error)r.flags[i]=3
    else{r.flags[i]=1;r.pending=true;state.next=time.now+30}
   }
   destroy(a)
  }
  // Requeue all orphaned submissions before taking the next one, not just the first batch.
  if(enter||time.now>=state.watch){state.watch=time.now+30;for(let i=0;i<citations.length;i++)if(r.flags[i]===2&&!active.has(i)){r.flags[i]=1;r.pending=true}}
  if(!r.pending||active.size||time.now<state.next)continue
  r.pending=false
  for(let i=0;i<citations.length;i++)if(r.flags[i]===1&&!active.has(i)){
   const name=citations[i]
   if(name==='ai_snake'||name==='ai_conquest'||name.startsWith('war_')||name.startsWith('retired87_')){r.flags[i]=3;continue}
   if(active.size>=1){r.pending=true;break}
   active.add(i)
   spawn({honours:{name,slot:i+1,step:1},player:t.player});r.flags[i]=2;state.watch=time.now+30;state.next=time.now+.6
  }
 }
}
