export function initiativeSpeed(members){
 const speed=Math.min(...members.map(s=>s.spd?s.spd[0]:s.speed||0))
 return Math.floor(speed/10)+(members.some(s=>s.spd)?2:0)
}
export const bagMode=m=>m===1||m===3
export function stockBag(g){
 if(!bagMode(g.mode)||g.bagStocked)return
 g.bagStocked=true
 const pools=new Set([...g.cmd,g.free685]);for(const s of g.ships)for(const c of [s.wingCmd255,s.mind457,s.legend443,s.seer364,s.elite333,s.champ263,s.unit?.cryptek])pools.add(c)
 for(const c of pools)if(c?.rerolls>0)c.rerolls*=2
}
export function replacement(dice,index,random=Math.random){
 const j=Math.floor(random()*(dice.length-1));return dice[j>=index?j+1:j]
}
export function orders(g,{ask,ai,spend,fleet,local,live,roll,say,phase}){
 const decide=(t,title,body,yes,no,auto)=>ai(t)?auto:ask({title,body,yes,no})
 const ld=t=>Math.max(0,...g.ships.filter(q=>q.team===t&&live(q)).map(q=>q.ld-(q.bridge||0)))
 async function duel(){
  const scores=[ld(0),ld(1)]
  for(;;){
   const dice=[roll()+roll(),roll()+roll()]
   for(const t of [0,1]){
    const c=fleet(t);if(!c||scores[t]+dice[t]>=scores[1-t]+dice[1-t])continue
    if(await decide(t,'Initiative contest',`${dice[t]} + Ld ${scores[t]} vs ${dice[1-t]} + Ld ${scores[1-t]} · ${c.rerolls} left`,'REROLL','ACCEPT',dice[t]<7&&scores[t]+12>scores[1-t]+dice[1-t])){spend(c);dice[t]=roll()+roll()}
   }
   const a=scores[0]+dice[0],b=scores[1]+dice[1];if(a===b)continue
   say('Initiative contest',a+' : '+b);return Number(a<b)
  }
 }
 async function redraw(dice,index){
  const old=dice[index],t=1-old.team,c=fleet(t)
  const own=dice.filter(u=>u.team===t).length
  if(!own||!c)return old
  if(!await decide(t,'Enemy draw · '+phase,`Spend 1 of ${c.rerolls} re-rolls? Your dice remaining: ${own}/${dice.length-1}.`,'REDRAW','KEEP',own*2>=dice.length-1&&(phase==='shoot'||c.rerolls>1)))return old
  spend(c);const counter=fleet(1-t)
  if(counter&&await decide(1-t,'Contest redraw?',`Spend 1 of ${counter.rerolls}. Both costs stand. 2D6 + highest Ld.`,'CONTEST','ALLOW',phase==='shoot'||counter.rerolls>1)){
   spend(counter);const w=await duel()
   if(!await decide(w,'Contest won · '+phase,'Choose whether to replace the original draw.','REDRAW','KEEP',w===t))return old
  }
  const next=replacement(dice,index);say('Redraw',next.team===old.team?'Same fleet':'Draw reversed');return next
 }
 async function force(units){
  if(units.length<2)return
  const picks=[]
  for(const t of [0,1]){
   const choices=units.slice(1).map(u=>({u,c:(u.team===t&&u.ships.filter(live).map(local).find(Boolean))||fleet(t)})).filter(o=>o.c)
   if(!choices.length)continue
   let pick
   if(ai(t)){
    if(units[0].team===(phase==='shoot'?t:1-t))continue
    pick=choices.find(o=>o.u.team===(phase==='shoot'?t:1-t)&&(phase==='shoot'||o.c.rerolls>1))
   }else{
    if(!await ask({title:'Initiative · '+phase,body:units[0].name+' goes first. Spend a re-roll to change that?',yes:'CHOOSE',no:'KEEP'}))continue
    for(let i=0;;i=(i+1)%choices.length){const o=choices[i],v=await ask({title:(o.u.team?'Enemy · ':'Yours · ')+o.u.name,body:`Activate first · ${o.c.title||'Command'} · ${o.c.rerolls} left`,yes:'FORCE',no:'CANCEL',...(choices.length>1?{alt:'NEXT'}:{})});if(v==='alt')continue;if(v)pick=o;break}
   }
   if(pick){spend(pick.c);picks[t]=pick.u}
  }
  const first=picks[0]&&picks[1]?picks[await duel()]:picks[0]||picks[1]
  if(first){units.splice(units.indexOf(first),1);units.unshift(first);say('Forced first',first.name)}
 }
 return {redraw,force}
}

// Dice left reflect the provisional draw. Only finishing a unit advances used.
export function phaseBag(){
 const used=[0,0]
 return {
  draw(dice,side){
   const left=[0,0]
   for(const u of dice)left[u.team]++
   left[side]--
   return {side,left,used}
  },
  finish(side){used[side]++}
 }
}

// Compare fleet averages in tenths before awarding the opening or spare dice.
export function initiativeEdge(sum,counts){
 const avg=sum.map((v,k)=>Math.round(10*v/Math.max(1,counts[k])))
 const gap=Math.abs(avg[0]-avg[1]),edge=gap<5?-1:avg[0]>avg[1]?0:1
 return {edge,gap,extra:gap<15?0:Math.ceil(counts[edge]/(gap<30?3:2))}
}

// Initiative reverses the entire order, including tie breakers, for shooting.
export function compareInitiative(a,b,moving){
 return (moving?1:-1)*(a.i-b.i||a.ld-b.ld||a.adm-b.adm||a.tie-b.tie)
}
