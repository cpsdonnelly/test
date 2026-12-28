// Only two independent, open fleet slots. Never replace a historical force,
// a solo drill, a chapter, or a scenario's special muster with generic lists.
const special=new Set(['pelu','mach','hidden','gauntlet','parol132','daemon131','alien135','iyanden','fan80102'])
export function rollable(k,card,plan,locked){
 if(special.has(k)||locked||card.roster&&k!=='clash')return false
 if(!card.fan)return true
 const f=card.fan
 return !f.roles718&&(!f.roster||/^any\b/i.test(f.roster))&&f.a>0&&f.d>0&&
 !['fleet','choice','fixedMuster','override','swaps','follows','printed','muster','hideout','prologue','episodes','manifest','armada','landingCraft','biosphere','fleetSeats','siege'].some(q=>plan[q])
}
export function shuffleDraw(entries){
 const a=[...entries]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
// Choose faction before book so four Navy books don't give four times the odds.
export function factionDraw(keys,faction,other){
 const groups=new Map()
 for(const k of keys){const name=faction(k);if(name===other)continue
  if(!groups.has(name))groups.set(name,[])
  groups.get(name).push(k)
 }
 return shuffleDraw(groups.values()).flatMap(group=>shuffleDraw(group))
}
