// Wall seconds: not animation dt, turn count or time scale. Both captains mirror
// the same two balances so one absent captain cannot restart a running clock.
export function allowance(mode){return mode>0&&mode<5?300:1200}
export function clockText(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
export function clearingSide(clear){return (clear.at/7+clear.step)%2}
export function windowFor(turn,mode,books,draw,act,clear,first){
 const base=1+turn*16
 if(clear)return [base+clear.step,1<<clearingSide(clear)]
 if(mode===5)return [base+2,1<<(((turn>>1)&1)^first)]
 if(!mode)return [base+2,books.reduce((n,b,t)=>n|(b.count<=turn?1<<t:0),0)]
 const completed=books.reduce((n,b,t)=>n+(b.count>turn?(draw.total?.[t]??draw.seq.filter(a=>a.team===t).length):b.steps391||0),0)
 const who=draw.prompt?.team??act?.team
 return [base+2+completed,who==null?0:1<<who]
}
// Stable order for a complete stamp, never mix balances from two histories.
// Earlier receipt wins a same-revision transition. If even the second ties,
// prefer the current order window, then the earlier active deadline. Neither
// captain's local copy gets to win just because it was passed in first.
function compareStamp(x,y,mask){
 const due=o=>Math.min(mask&1?o.goldTime:Infinity,mask&2?o.violetTime:Infinity)
 return y.dial-x.dial||y.revision-x.revision||x.ticked-y.ticked||
  Number(y.running===mask)-Number(x.running===mask)||x.running-y.running||
  Number(!!y.frozen)-Number(!!x.frozen)||due(x)-due(y)||x.goldTime-y.goldTime||x.violetTime-y.violetTime
}
export function tickClock(a,b,key,mask,now){
 if(a.untimed||b.untimed||!mask||!now)return null
 const both=[a,b],budget=allowance(a.rules391),resume=Math.max(a.resumeAt||0,b.resumeAt||0)
 const votes=both.map(o=>(o.pauseAt||0)>resume),stop=votes.every(Boolean)?Math.max(a.pauseAt,b.pauseAt):0
 // Latest transition, then earliest observed start for simultaneous mirrors.
 const old=both.filter(o=>o.dial===key).sort((x,y)=>compareStamp(x,y,mask))[0]
 let at=old?.ticked??now,remain=old?[old.goldTime,old.violetTime]:[budget,budget],rev=old?.revision||0
 const frozen=!!stop
 const charge=(m,elapsed)=>{for(let t=0;t<2;t++)if(m&(1<<t))remain[t]-=Math.max(0,elapsed)}
 if(old?.frozen&&!frozen)at=Math.max(at,resume)
 const end=frozen?Math.max(at,stop):now
 if(!old||old.running!==mask||!!old.frozen!==frozen){
  if(old&&!old.frozen)charge(old.running,end-at)
  at=old?.frozen&&!frozen?at:end;rev++
 }
 const update={dial:key,revision:rev,running:mask,ticked:at,frozen,goldTime:remain[0],violetTime:remain[1]}
 if(!frozen)charge(mask,now-at)
 // A redraw or contest can switch the running captain without starting a
 // new activation. Honour expiry at the handoff, not just on the new side.
 const checked=mask|(old?.running||0)
 // Waking after two different deadlines isn't a simultaneous draw.
 const first=Math.min(0,...remain.filter((v,t)=>checked&(1<<t)))
 const out=remain.map((v,t)=>!!(checked&(1<<t))&&v===first)
 return {update,remain,votes,frozen,loss:out[0]?(out[1]?3:1):out[1]?2:0}
}
// A real departure during a mutual break is not a concession. Compare actual
// deadlines, not frame order, when a suspended device wakes after both.
export function lostSignal(o,side,since,now){
 if(!o.untimed&&o.frozen)return {paused:true,elapsed:0,loss:0}
 const elapsed=Math.max(0,now-since),deadline=since+60
 const due=t=>!o.untimed&&o.dial&&(o.running&(1<<t))?o.ticked+(t?o.violetTime:o.goldTime):Infinity
 const a=due(0),b=due(1),first=Math.min(a,b,deadline)
 if(now<first){
  const clock=first===a||first===b
  const name=first===a&&first===b?'Both clocks':first===(side?b:a)?'Your clock':'Rival clock'
  return {elapsed,loss:0,label:clock?'Signal lost · '+name+' '+clockText(first-now):'Reconnect · '+Math.ceil(first-now)+'s'}
 }
 if(first===a||first===b)return {elapsed,loss:(first===a?1:0)|(first===b?2:0),timeout:true}
 return {elapsed,loss:2-side}
}
export function resumeSignal(o,now){
 const stamp=Math.max(Math.floor(now),o.pauseAt||0,o.ticked||0)
 return {resumeAt:stamp,ticked:stamp,frozen:false,revision:o.revision+1}
}

// Read-only while both live seats are being reconstructed. Never invent a
// disconnect timestamp or settle a result from a preview.
export function restoreDisplay(a,b,side,now){
 if(!now||!a||!b||a.untimed||b.untimed||a.salt!==b.foe||b.salt!==a.foe||a.side===b.side||a.rules391!==b.rules391)return ''
 const latest=[a,b].sort((x,y)=>compareStamp(x,y,0))[0]
 if(!latest.dial||!latest.running)return ''
 const state=tickClock(a,b,latest.dial,latest.running,now)
 if(state.loss)return 'Clock at zero · awaiting result'
 if(state.frozen)return 'Both clocks paused'
 return [side,1-side].filter(t=>latest.running&(1<<t)).map(t=>(t===side?'You ':'Rival ')+clockText(state.remain[t])).join(' · ')
}
// Unlike the waiting display, a result requires two matching saved clock
// snapshots. Never infer a loss from a lone or lagging captain's record.
export function restoredExpiry(a,b,now){
 if(!now||!a||!b||!a.salt||!b.salt||a.salt!==b.foe||b.salt!==a.foe||a.side!==1-b.side||a.untimed||b.untimed||a.frozen||b.frozen||a.verdictClock||b.verdictClock||!a.dial||!a.running||!a.ticked)return 0
 for(const k of ['rules391','dial','revision','running','ticked','goldTime','violetTime'])if(a[k]!==b[k])return 0
 // Standard automatically locks the non-acting captain one phase ahead.
 // Only accept that precise asymmetry within a normal phase, never a sweep.
 const phase=(a.dial-3)/16
 if(a.rules391===5&&Number.isInteger(phase)){
  if(phase<0||(a.running!==1&&a.running!==2))return 0
  for(const book of [a,b]){
   const passive=a.running!==(1<<book.side)
   if(book.count!==phase&&!(passive&&book.count===phase+1))return 0
  }
 }else if(a.count!==b.count)return 0
 const state=tickClock(a,b,a.dial,a.running,now)
 return state.frozen?0:state.loss
}
