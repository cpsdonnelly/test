// Construct under neutral muster limits (2000/1500), select under mission limits.
const copy=x=>JSON.parse(JSON.stringify(x))
export function suggestedRegister(list,team,cap,a){
 const L=a.LISTS[list], seeds=[a.defaultBuild(team,list,true),a.ownerFleet(team,list),a.defaultBuild(team,list)]
 if(L.def)seeds.push({team,list,cmd:true,units:L.def.map(ships=>({ships:[...ships]}))})
 let best=null,n=0
 function consider(b){
  b.adm=null;b.rank=0;b.service=!team;b.bookOfficer=!!team;a.fixAdm(b)
  const p=a.buildPts(b)
  if(p>n&&p<=cap&&!a.buildWhy(b)){best=b;n=p}
 }
 // Include a legal patrol command and screens on named war registers.
 const packages={armageddon:['mars','lunar','lunar','gothic','endeavour',['sword',4],['falchion',3]],bastion:['overlord','lunar','lunar','gothic','dauntless',['sword',3],['cobra',4]],incursion:['hades','murder','murder','slaughter','carnage',['infidel',3],['idolator',3]],greentide:['terrorship','killkroozer','killkroozer',['onslaught',5],['savage',5],['brute',4]]}
 if(packages[list]){
  const units=packages[list].map(c=>({ships:Array.isArray(c)?Array(c[1]).fill(c[0]):[c]}))
  consider({list,team,cmd:true,units})
 }
 if(!best)for(const seed of seeds)if(seed?.list===list)consider({...copy(seed),service:false})
 const choices=L.ships.filter(c=>!a.CLASSES[c]?.defence).map(c=>({ships:Array(a.isEsc(c)?L.esc?.[0]||2:1).fill(c),up:[]}))
 if(!best)for(const u of choices)consider({team,list,cmd:true,units:[u]})
 if(!best)return null
 choices.unshift(...best.units)
 for(let i=0;i<28&&n<cap;i++){
  const base=best
  // Prefer small independent formations so patrols can draw from this register.
  const target=Math.min(170,cap-n)
  const price=u=>u.ships.reduce((s,c)=>s+(a.POINTS[c]||0),0)
  choices.sort((u,v)=>Math.abs(price(u)-target)-Math.abs(price(v)-target))
  for(const u of choices){consider({...base,units:[...base.units,copy(u)]});if(best!==base)break}
  if(best===base)for(const [j,u] of base.units.entries())if(a.isEsc(u.ships[0])){
   const b=copy(base);b.units[j].ships.push(u.ships[0]);consider(b)
  }
  if(best===base)break
 }
 return best
}
function muster(list,team,cap,a,chosen){
 const L=a.LISTS[list],best=chosen?copy(chosen):suggestedRegister(list,team,cap,a)
 if(!best||best.list!==list||best.team!==team)return null
 best.service=!team
 if(chosen){
  if(!best.units.length||!best.cmd||a.buildPts(best)>cap||a.buildWhy(best))return null
 }
 for(const u of best.units){delete u.ids27;delete u.sq27}
 a.bind27(best)
 const hulls={}
 for(const u of best.units){
  const esc=a.isEsc(u.ships[0]);if(esc)u.sq27=u.ids27[0]
  for(const [i,c] of u.ships.entries()){
   if(esc&&i)break
   const h=hulls[u.ids27[i]]={ld:(L.ld||[6,7,7,8,8,9])[a.d6()-1],damage:0,gen:0,earned:[],commissioned:0,trials:0,missions:0}
   if(esc){h.types26=u.ships.slice();h.loss27=[];h.size24=u.ships.length}
  }
 }
 return {origin31:copy(best),roster27:best,hulls,turn:0,renown:1,listId:list}
}
export function makeRegisters(r,a){
 const w=r.war91, rivals={}
 const mine=muster(r.listId,0,2000,a,a.chosenRegister)
 if(!mine)return false
 for(const [list,cap] of [[w.enemy,2000],...(w.picks||[]).map(id=>[w.raiderLists[id],1500])]){
  if(!list||rivals[list]||list===r.listId)return false
  const v=muster(list,1,cap,a);if(!v)return false
  rivals[list]=v
 }
 Object.assign(r,mine,{opponents:rivals});return true
}
export function detachment(r,list,team,cap,a){
 const R=team?r.opponents?.[list]:r
 if(!R?.origin31||R.origin31.list!==list)return null
 cap=Math.min(cap,a.buildLimit(team))
 const b=copy(R.origin31);b.team=team;b.service=!team;b.bookOfficer=!!team
 if(!team)for(const g of R.extra25||[])if(!b.units.some(u=>u.extra25===g.id))b.units.push({ships:Array(g.count).fill(g.c),extra25:g.id,ids27:Array.from({length:g.count},(_,i)=>'reinforcement:'+g.id+':'+i)})
 const groups=[]
 for(const u of b.units){
  if(!u.ids27?.length)continue
  const kind=a.kindOf(u.ships[0])
  if(a.scenario==='gauntlet'&&!(team===a.ATK()?['esc']:['esc','lc','cr']).includes(kind))continue
  if(a.scenario==='pelu'&&!['cr','bc','bb'].includes(kind))continue
  if(a.scenario==='docks'&&team!==a.ATK()&&kind==='bb')continue
  const esc=a.isEsc(u.ships[0]),id=u.sq27||u.ids27[0],h=R.hulls[id]
  if(esc){if(h?.back24)continue;u.sq27=id}
  const lost=[...(h?.loss27||[])]
  for(let i=u.ships.length-1;i>=0;i--){
   const k=lost.findIndex(x=>x.c===u.ships[i])
   if(esc?k>=0||R.hulls[u.ids27[i]]?.back24:R.hulls[u.ids27[i]]?.back24){if(esc)lost.splice(k,1);u.ships.splice(i,1);u.ids27.splice(i,1)}
  }
  if(u.ships.length)groups.push(u)
 }
 if(a.scenario==='pelu'&&team===a.ATK())return {team,list,cmd:false,service:!team,units:[]}
 let best=null,n=0,tries=0
 function visit(start,units){
  if(n===cap||tries++>1450)return
  if(units.length){
   let min=Infinity
   for(const cmd of b.cmd?[true,false]:[false]){
    const v={...b,units,cmd,adm:null};if(cmd)a.fixAdm(v)
    const p=a.buildPts(v);min=Math.min(min,p)
    if(p<=cap&&p>n&&!issue(v,a,cap)){best=v;n=p}
   }
   if(min>=cap)return
  }
  for(let i=start;i<groups.length&&n<cap&&tries<=1450;i++){
   const u=groups[i];visit(i+1,[...units,u])
   if(a.isEsc(u.ships[0]))for(let j=u.ships.length-1;j>0;j--)visit(i+1,[...units,{...u,ships:u.ships.slice(0,j),ids27:u.ids27.slice(0,j)}])
  }
 }
 // Always evaluate every individual group before a combinatorial search.
 for(const u of groups)visit(groups.length,[u])
 visit(0,[])
 if(best){best.service=!team;a.bind27(best)}
 return best
}
export function issue(v,a,cap){
 if(a.scenario==='pelu'&&v.team===a.ATK())return v.units.length?'Orks arrive from reserve':null
 if(!v.units.length)return 'Select ships'
 if(a.scenario==='gauntlet'||a.scenario==='pelu')return a.check558(v,a.scenario==='pelu',cap,0)
 if(a.scenario==='docks'&&v.team!==a.ATK()&&v.units.some(u=>u.ships.some(c=>a.kindOf(c)==='bb')))return 'No defending battleships'
 return a.buildWhy(v)
}
// Carry the register identity through fleetOf, before applying ship upgrades.
// Mission reinforcements of the same class must not inherit a veteran's record.
export function enlistOpponent(book,s,F,U){
 if(!book?.order||book.order.cadia)return
 const id=U.bookIds[s.unit.ships.length],h=book.opponents[F.list]?.hulls[id]
 if(!h)return
 s.enemyRegister=id;s.earned=[...(h.earned||[])];s.replacement=h.gen
 if(h.ld!=null)s.ld=s.baseLd=h.ld
}
export function dressOpponent(r,list,ships){
 const R=r.opponents[list]
 for(const s of ships){
  const h=R.hulls[s.enemyRegister];if(!h)continue
  if(h.gen)s.name+=' · '+(h.gen+1)
  if(!s.escort&&h.damage){s.hp=Math.max(1,s.maxHp-h.damage);s.entryHp23=s.hp}
 }
}
export function opponentLosses(r,list,ships,a){
 const R=r.opponents[list];R.turn++
 const groups=new Map()
 for(const s of ships){
  if(!s.enemyRegister||(!s.unit.placed&&s.off&&!s.dead&&!s.disengaged))continue
  const id=s.enemyRegister
  if(!groups.has(id))groups.set(id,[])
  groups.get(id).push(s)
 }
 for(const [id,unit] of groups){
  const s=unit[0],dead=unit.filter(v=>v.dead||v.hp<=0)
  const h=R.hulls[id]??={ld:s.baseLd??s.crew80??s.ld,damage:0,gen:0}
  h.missions=(h.missions||0)+1
  if(unit.some(v=>v.warpChanged))h.warpChanged=true
  if(dead.length===unit.length){R.hulls[id]={ld:6,damage:0,gen:(h.gen||0)+1,earned:[],commissioned:R.turn,trials:R.turn,missions:0};continue}
  if(s.escort){h.loss27??=[];for(const v of dead)h.loss27.push({c:v.cls,h:v.maxHp});h.damage=h.loss27.reduce((sum,v)=>sum+v.h,0)}
  else h.damage=Math.max(0,s.maxHp-s.hp)
  if(s.escort?dead.length*2>=unit.length:a.crippled(s))h.ld=Math.max(6,h.ld-1)
  else if(a.d6()+a.d6()>h.ld){
   // Captain policy: improve leadership to 8, then train a skill.
   const skill=h.ld>=8&&a.crew257(s,a.d6)
   if(skill)(h.earned??=[]).push(skill)
   else h.ld=Math.min(10,h.ld+1)
  }
 }
 let pts=a.docks23(R,a.d6)+(R.base?a.baseIncome(R.renown):0)
 for(const h of Object.values(R.hulls).filter(h=>!h.warpChanged).sort((a,b)=>a.damage-b.damage)){
  let p=Math.min(pts,h.damage);pts-=p;h.damage-=p
  while(p>0&&h.loss27?.length){const head=h.loss27[0],cost=Math.min(p,head.h);head.h-=cost;p-=cost;if(!head.h)h.loss27.shift()}
 }
}
