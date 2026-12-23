// Fold captain decisions over the current phase. Replay uses no combat RNG.
export function settleDraw(B,k,mode,pool,rand,bonus,edge,gap=0){
 const books=B.books.map(q=>q.online),total=B.units.map((_,t)=>pool.filter(u=>u.team===t).length)
 const left=total.slice(),seq=[],spent=[0,0],ready=books.map((o,t)=>o.count>k?total[t]:o.steps391||0)
 const fleets=B.units.map(f=>f.flat().filter(s=>s.hp)),funds=fleets.map(f=>f.find(s=>!s.bridge&&s.flagRolls)?.flagRolls||0)
 const ld=fleets.map(f=>Math.max(0,...f.map(s=>s.ld??8)))
 const draw={k,total,left,seq,spent,funds}
 let passes=0
 const key=()=>k*(B.units.some(f=>f.length>5)?1024:128)+(seq.length+passes)*8
 function ask(team,slot,title,options){
  const index=key()+slot,v=books[team].decisions?.[index]||0
  if(v&&v<=options.length)return v-1
  draw.prompt={team,index,title,options};return -1
 }
 const can=t=>funds[t]>spent[t]
 function duel(){
  const roll=()=>2+Math.floor(rand()*6)+Math.floor(rand()*6)
  const repeat=books.every(o=>o.repeatContest)
  for(let attempt=0;;attempt++){
   const points=ld.map(v=>v+roll())
   if(!attempt||repeat)for(const t of [0,1])if(can(t)&&points[t]<points[1-t]){
    const title=`${attempt?'Tie-break':'Contest'} · ${points[t]} vs ${points[1-t]}\nAdmiral re-roll?`,options=['Accept','Re-roll']
    let v
    if(!attempt)v=ask(t,2,title,options)
    else{
     // One sparse record per actual offer. 16 bits for phase/slot, low bit for answer.
     const index=key()+2,tieKey=attempt*131072+index*2
     const vote=Array.from(books[t].tieVotes||[]).find(n=>n===tieKey||n===tieKey+1)
     if(!vote){draw.prompt={team:t,index,tieKey,title,options};return -1}
     v=vote-tieKey
    }
    if(v<0)return -1
    if(v){spent[t]++;points[t]=ld[t]+roll()}
   }
   if(points[0]===points[1])continue
   draw.result=`Contest ${points[0]} : ${points[1]}`
   return Number(points[1]>points[0])
  }
 }
 const name=u=>`${u.team?'Violet':'Gold'} #${u.j+1} · ${B.units[u.team][u.j][0].name||'Group'}`
 if(mode===2){
  const picks=[]
  draw.localSpent=[null,null]
  for(const t of [0,1]){
   const local=u=>u.team===t&&B.units[t][u.j].some(s=>s.hp&&!s.bridge&&s.shipRolls)
   const choices=pool.slice(1).filter(u=>local(u)||can(t))
   if(!choices.length)continue
   const v=ask(t,0,`First: ${name(pool[0])}\nForce first for 1 re-roll?`,['Keep order',...choices.map(u=>local(u)?`${B.units[t][u.j].some(s=>s.strategic)?'Strategic':'Champion'} · #${u.j+1} · ${B.units[t][u.j][0].name||'Group'}`:name(u))])
   if(v<0)return draw
   if(v){const u=choices[v-1];picks[t]=u;if(local(u))draw.localSpent[t]=u.j;else spent[t]++}
  }
  let first=picks[0]||picks[1]
  if(picks[0]&&picks[1]){const winner=duel();if(winner<0)return draw;first=picks[winner]}
  if(first)pool.unshift(...pool.splice(pool.indexOf(first),1))
  seq.push(...pool);return draw
 }
 // Keep the old random stream and old books. Only new pairs opt in.
 function select(index){
  if(!books.every(o=>o.pickGroup))return index
  const side=pool[index].team,choices=pool.filter(u=>u.team===side)
  if(choices.length<2)return index
  draw.color=side
  const v=ask(side,6,k%2?'Choose firing group':'Choose moving group',choices.map(u=>`#${u.j+1} · ${B.units[side][u.j].find(s=>s.hp).name||'Group'}`))
  if(v<0){draw.prompt.group=true;return -1}
  return pool.indexOf(choices[v])
 }
 if(mode===3&&gap>=5&&total[0]&&total[1]){
  // The opening is chosen, not drawn: no redraw or pass before it.
  draw.dice=left.map((n,t)=>n+(t===edge?bonus:0))
  const choice=ask(edge,5,`Initiative +${(gap/10).toFixed(1)} · ${k%2?'Shoot':'Move'}\nWho goes first?`,['Me first','Rival first'])
  if(choice<0)return draw
  const side=choice?1-edge:edge
  draw.dice[side]--
  const index=select(pool.findIndex(u=>u.team===side));if(index<0)return draw
  seq.push(pool.splice(index,1)[0]);left[side]--
  if(!left[edge])bonus=0
  draw.color=side;draw.dice=left.map((n,t)=>n+(t===edge?bonus:0))
  if(!ready[side])return draw
 }
 while(pool.length){
  const extras=pool.filter(u=>u.team===edge);if(!extras.length)bonus=0
  const count=pool.length+bonus,original=Math.floor(rand()*count)
  const team=i=>pool[i]?.team??edge
  const old=team(original),other=1-old
  let index=original
  draw.dice=left.map((n,t)=>n+(t===edge?bonus:0)-Number(t===old));draw.color=old
  if(can(other)&&left[other]){
   const v=ask(other,0,'Rival drawn · spend 1 re-roll?', ['Keep','Redraw'])
   if(v<0)return draw
   if(v){
    spent[other]++;let change=true
    if(can(old)){
     const c=ask(old,1,'Rival wants a redraw. Contest for 1 re-roll?', ['Allow','Contest'])
     if(c<0)return draw
     if(c){spent[old]++;const winner=duel();if(winner<0)return draw
      const choice=ask(winner,3,draw.result+' · you decide', ['Keep','Redraw']);if(choice<0)return draw;change=!!choice}
    }
    if(change){const j=Math.floor(rand()*(count-1));index=j>=original?j+1:j}
   }
  }
  // A spare die buys a pass, not a second activation. Keep all live groups.
  if(mode===3&&bonus&&team(index)===edge&&left[1-edge]){
   draw.color=edge
   draw.dice=left.map((n,t)=>n+(t===edge?bonus-1:0))
   const v=ask(edge,4,`Pass this draw? ${bonus} spare · keep all groups`,['Act now','Pass'])
   if(v<0)return draw
   if(v){bonus--;passes++;continue}
  }
  if(index>=pool.length)index=pool.indexOf(extras[Math.floor(rand()*extras.length)])
  draw.dice=left.map((n,t)=>n+(t===edge?bonus:0)-Number(t===pool[index].team))
  index=select(index);if(index<0)return draw
  const unit=pool.splice(index,1)[0];seq.push(unit);left[unit.team]--;draw.color=unit.team
  draw.dice=left.map((n,t)=>n+(t===edge&&n?bonus:0))
  if(total[unit.team]-left[unit.team]>ready[unit.team])break
 }
 return draw
}
