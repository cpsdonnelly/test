/* Candidate graph only. No UI, no battle globals, no repair of malformed saves.
   Preserve identities: a copy of a ship with the same name is not its carrier. */
import {slotFlights,slotContact,signalMask,hiveBayLimit,hiveBays,prototypeAllowed,prototypeHulls,cacheCount,guidusGroups,guidusManifest} from './rules.js'
const point=q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z)
const fleetChecks={slot:slotState,prototype:prototypeState,guidus:guidusState,cadia:cadiaState,clash:clashState}

function slotState(g,plan,all){
 if(g.pings1152!=null&&!Array.isArray(g.pings1152))return 'Check Slot contacts'
 if(![0,1,2,3].includes(g.blank1152??3))return 'Check Slot decoy'
 const real=slotContact.rows.filter((z,i)=>signalMask(g)&(1<<i))
 if(g.real1242!=null&&(!Number.isInteger(g.real1242)||g.real1242<0||g.real1242>15))return 'Check Slot contact selection'
 if(g.pings1152?.length&&g.origins1152!=null)return 'Check Slot reveal state'
 if(g.origins1152!=null&&(!Array.isArray(g.origins1152)||g.origins1152.length!==real.length||new Set(g.origins1152.map(v=>v?.z)).size!==real.length||g.origins1152.some(v=>!point(v)||v.x!==slotContact.x||!real.includes(v.z))))return 'Check revealed flight origins'
 if(g.pings1152?.length&&(g.pings1152.length!==slotContact.rows.length||g.pings1152.some((p,i)=>!point(p)||p.id!==i+1||p.x!==slotContact.x||p.z!==slotContact.rows[i])))return 'Check four Slot contacts'
 for(const s of g.ships){
 if(s.prize1159||s.prize923){if(!plan.prizeCrew||!s.prize1159||!s.prize923||s.team!==g.atk||s.escort||s.fixed||s===g.comm1146||s.crew923!==0||s.unit.ships.length!==1)return 'Check captured cruiser and prize crew'}
 if(s.crew923!=null&&(!Number.isInteger(s.crew923)||s.crew923<0||s.crew923>s.maxHp))return 'Check surviving crew'
 }
 const c=g.comm1146,b=g.first1148
 if(!all.has(c)||c.team!==g.atk||c.cls!=='sword'||!Number.isInteger(g.wave1146)||g.wave1146<0||g.wave1146>g.turn)return 'Check Sword relay and turn'
 if(g.flight1152!=null&&(!Number.isInteger(g.flight1152)||g.flight1152<0||g.flight1152>slotFlights(plan.prizeCrew)))return 'Check initial Slot flight count'
 if(b&&(b.scen!==g.scen||b.atk!==1-g.atk||![b.mine,b.theirs].every(n=>Number.isFinite(n)&&n>=0)))return 'Check first leg scores and sides'
 for(const w of g.waves)if(w.from?.air922&&(w.team!==g.atk||!point(w.from)||!['B','F','T'].includes(w.from.slot1146)||w.from.team!==g.atk))return 'Check relay flight type'
}

function prototypeState(g,plan,all){
  if(g.hull1098&&!prototypeAllowed(g.hull1098))return 'Invalid prototype'
  const p=g.prize1075,prizes=g.ships.filter(s=>s.prize1075)
  if(!g.belt1075?.search1075||!g.terrain.includes(g.belt1075))return 'Check the search belt'
  if(g.find1075&&(!point(g.find1075)||Math.abs(g.find1075.x)>9||Math.abs(g.find1075.z)>6))return 'Check discovery coordinates'
  if(p?(!g.find1075||prizes.length!==1||prizes[0]!==p||!prototypeAllowed(p.cls)||p.cls!==(g.hull1098||prototypeHulls[0])):prizes.length)return 'Check prototype and prize crew'
}

function guidusState(g,plan,all){
 const cargo=g.ships.filter(s=>s.freight683),manifest=guidusManifest(),groups=new Set()
 if(cargo.length!==manifest.length)return 'Check the 17 P-481 transports'
 let i=0
 for(const {count} of guidusGroups){
  const u=cargo[i].unit
  if(groups.has(u)||u.ships.length!==count||u.team===g.atk)return 'Check the five P-481 squadrons'
  groups.add(u)
  for(let j=0;j<count;j++,i++){
   const s=cargo[i],entry=manifest[i]
   if(s!==u.ships[j]||(s.cls!==entry.cls&&!(entry.cls==='forgeTender'&&s.cls==='bulk500'&&s.tender1081))||s.pts!==entry.value||s.name!==entry.name)return 'Check P-481 · '+entry.name
  }
 }
}

function cadiaState(g,plan,all){
 const lanes=new Set();for(const u of g.units){if(u.route1071!=null){if(![0,1,2].includes(u.route1071)||lanes.has(u.route1071)||u.team===g.atk||u.ships.some(s=>!s.escort))return 'Check patrol routes';lanes.add(u.route1071)}
 if(u.stand1071&&(u.team===g.atk||u.route1071!=null||u.ships.some(s=>s.escort)))return 'Check standby cruisers'}
 if(!g.ships.some(s=>s.infiltrate1071&&s.team===g.atk))return 'Keep one Chaos runner'
 if(lanes.size!==3||g.ships.some(s=>s.infiltrate1071&&s.team!==g.atk||s.seen1071&&(!s.infiltrate1071||!g.alarm1071)))return 'Check patrol detection'
}

function clashState(g,plan,all){
  if(!Array.isArray(g.arrivals1073)||g.arrivals1073.length!==2||!g.arrivals1073.every(v=>Number.isInteger(v)&&v>=-1&&v<=g.turn))return 'Check contact arrival turns'
  for(const t of [0,1]){const seen=new Set();for(const s of g.ships.filter(q=>q.team===t)){
   if(s.offset1126!=null&&(!Number.isInteger(s.offset1126)||s.offset1126<0||s.offset1126>8||s.div1073==null))return 'Check carrier reveal position'
   if(s.div1073==null&&!s.mask1073)continue
   if(!s.weapons?.some(w=>w.bays))return 'Check carrier division launch bays'
   if(!Number.isInteger(s.div1073)||s.div1073<1||s.div1073>5||seen.has(s.div1073)||s.mask1073&&s.unit.reserve)return 'Check contact division'
   seen.add(s.div1073)
  }if(seen.size!==5)return 'Check five carrier divisions'}
}

function checkMarkers(g,plan,all){
 const ok=t=>t==null||all.has(t),units=new Set(g.units)
 for(const k of ['caches774','field780','rocks1048','contacts1053','mines'])if(g[k]!=null&&!Array.isArray(g[k]))return 'Invalid marker list: '+k
 const check=fleetChecks[plan.fleet]
 if(check){const issue=check(g,plan,all);if(issue)return issue}
 if(plan.fleet==='intercept'&&(!all.has(g.passenger1070)||g.passenger1070.escort||g.passenger1070.team===g.atk))return 'Check Attalid’s cruiser'
 if(plan.deadline&&([g.last1150,g.done1150].some(n=>n!=null&&(!Number.isInteger(n)||n<1||n>g.turn))||g.last1150!=null&&!(g.done1150>=g.last1150)))return 'Check generator history'
 if(plan.deadline&&(!g.world1150?.deadline1150||g.terrain.filter(t=>t.deadline1150).length!==1||g.world1150.kind!=='planet'||!g.terrain.includes(g.world1150)||![0,1,2,3].includes(g.gen1150)))return 'Check generator planet'
 const ids=new Set()
 for(const c of g.caches774||[]){if(!point(c)||!Number.isInteger(c.id)||c.id<1||ids.has(c.id)||!ok(c.owner)||c.owner?.dead)return 'Check cache '+(c?.id??'?')+' and its carrier';ids.add(c.id)}
 if(plan.cacheHunt&&(ids.size!==cacheCount||!ids.has(g.plan774)))return 'Check plans and sixteen caches'
 for(const c of g.field780||[])if(!point(c)||![0,1,2].includes(c.value)||!ok(c.collector784))return 'Check salvage and collector'
 for(const o of g.rocks1048||[])if(!point(o)||![o.dx,o.dz].every(Number.isFinite)||!all.has(o.from)||!(o.touched instanceof Set)||!(o.rifts instanceof Set)||[...o.touched].some(s=>!all.has(s)))return 'Check asteroid path and contacts'
 for(const c of g.contacts1053||[])if(!point(c)||!units.has(c.u)||c.team!==c.u.team)return 'Check hidden division'
 for(const c of g.mines||[])if(!point(c)||c.bought&&![0,1].includes(c.team))return 'Check mine owner and position'
 for(const q of g.ships)if(q.mend1081!=null&&(!q.tender1081||!Array.isArray(q.mend1081)||new Set(q.mend1081).size!==q.mend1081.length||q.mend1081.some(m=>!all.has(m)||m.team!==q.team)))return 'Check repair tender links'
 const oldOrigin=(src,team)=>plan.prizeCrew&&all.has(src?.oldCarrier1168)&&src.oldCarrier1168.prize1159&&src.team===team&&team!==g.atk&&src.cls===src.oldCarrier1168.cls
 if(plan.prizeCrew)for(const v of [...g.waves,...g.salvos]){
  if(v.cap&&v.cap.team!==v.team)return 'Check prize patrol allegiance'
  if(v.from?.oldCarrier1168&&!oldOrigin(v.from,v.team)||v.from?.prize1159&&v.team!==v.from.team)return 'Check prize flight origins'
 }
 for(const w of g.waves){
  if(w.orders!=null&&(!Array.isArray(w.orders)||w.orders.some(o=>!o?.dest||!Number.isInteger(o.n)||o.n<1||typeof o.role!=='string'||!o.role.length||(o.dest.ship!=null?!all.has(o.dest.ship):!point(o.dest)))))return 'Check split flight orders'
  if(w.cap&&(w.team!==w.cap.team||!!w.low!==!!w.cap.low))return 'Check patrol assignment'
 }
 for(const w of g.waves)if(w.parts!=null&&(!Array.isArray(w.parts)||w.parts.some(p=>p?.carrier18!=null&&!all.has(p.carrier18)&&!oldOrigin(p.carrier18,w.team))))return 'Check combined flight carriers'
 for(const v of [...g.waves,...g.salvos]){
 if(!ok(v.goal61))return 'Check salvo target'
 if(!ok(v.goal?.ship)||!ok(v.cap))return 'Check flight target and patrol'
 if(!ok(v.from)&&v.from?.unit?.ships&&!v.from.air922&&!v.from.moon847)return 'Check ordnance origin'
 }
 return ''
}

export function checkGraph(g,plan,classes){
 if(!Number.isInteger(g.turn)||g.turn<1)return 'Invalid turn'
 for(const f of ['ships','units','waves','salvos','blasts','terrain'])if(!Array.isArray(g[f]))return 'Invalid '+f
 for(const f of ['waves','salvos','blasts','terrain'])for(const v of g[f])if(!v||![v.x,v.z].every(Number.isFinite))return 'Invalid '+f+' coordinates'
 for(const t of g.terrain){for(const k of ['r','a','b','rot'])if(t[k]!=null&&!Number.isFinite(t[k]))return 'Invalid terrain shape';if(t.a<0||t.b<0||t.r<0)return 'Negative terrain size'}
 const all=new Set(g.ships),members=new Set()
 for(const s of g.ships){if(!s)return 'Missing ship';for(const q of [s.board,s.lockWith])if(q!=null&&(!all.has(q)||q===s))return 'Invalid boarding link';const a=s.grappleGroup;if(a!=null&&(!Array.isArray(a)||new Set(a).size!==a.length||a.some(q=>!all.has(q)||q===s)))return 'Invalid boarding group'}
 if(all.size!==g.ships.length||new Set(g.units).size!==g.units.length)return 'Duplicate unit or ship'
 for(const u of g.units){if(!Array.isArray(u?.ships))return 'Invalid squadron'
 for(const s of u.ships){if(!s||members.has(s)||!all.has(s)||s.unit!==u||s.team!==u.team)return 'Check squadron members'
 members.add(s);if(!classes[s.cls])return 'Unknown class'
 if(s.out1093){if(!plan.driftingEscorts||s.team!==g.atk||!(s.sol971||s.sol1044)||!s.escort||s.hp!==0||s.maxHp!==1||s.repair691||s.dead||s.off||Math.abs(s.x)>9||Math.abs(s.z)>6)return 'Check drifting escort'}
 if(s.dead)continue
 if(![s.x,s.z,s.base,s.yaw,s.ld,s.speed].every(Number.isFinite)||s.base<=0||s.speed<0||s.ld<0||s.ld>18)return 'Check ship position and profile'
 if(![s.hp,s.maxHp,s.shields,s.turrets,s.crit?.fire].every(v=>Number.isInteger(v)&&v>=0)||(!s.out1093&&s.hp<1)||s.hp>s.maxHp||!Array.isArray(s.weapons))return 'Check hits, weapons and criticals'
 }}
 if(members.size!==all.size)return 'Missing squadron'
 for(const team of [0,1]){const tombs=g.ships.filter(s=>s.team===team&&s.tombComplex);if(tombs.length>1||tombs.some(s=>s.cls!=='tomb1160'||![1,1.5,2,2.5,3].includes(s.span1160)||!s.low||s.dead))return 'Check the buried citadel and its frontage'}
 if(g.ships.some(s=>(s.sol971||s.sol1044)&&s.reserve983!=null&&(!Number.isInteger(s.reserve983)||s.reserve983<0||s.reserve983>6)))return 'Check Solblade reserves'
 if(plan.fleet==='hive'){
 const h=g.ships.filter(s=>s.hive971||s.cls==='charybdis')
 if(h.length!==1||!h[0].hive971||h[0].team===g.atk||h[0].cls!=='charybdis')return 'Keep one Tyranid Hiveship'
 if(!g.ships.some(s=>s.sol971&&s.team===g.atk)||g.ships.some(s=>s.sol971&&s.team!==g.atk))return 'Check Solblade allegiance'
 }
 if(plan.fleet==='hive'&&hiveBays(g)>hiveBayLimit)return `Kill the Hive · maximum ${hiveBayLimit} Tyranid launch bays`
 return checkMarkers(g,plan,all)
}

export function removalIssue(g,plan,s,alive){
 if(s===g.comm1146)return 'Keep the Sword communications relay'
 if(s===g.passenger1070)return 'Keep the cruiser carrying Attalid'
 if(s===g.prize1075)return 'Keep the recovered prototype'
 if(plan.fleet==='clash'&&s.div1073!=null)return 'Keep all five carrier divisions'
 if(s.sol1044&&!g.ships.some(q=>q!==s&&q.sol1044&&alive(q)))return 'Keep one Solblade'
 if(plan.fleet==='cadia'&&s.unit?.route1071!=null&&!s.unit.ships.some(q=>q!==s&&alive(q)))return 'Keep one escort on each patrol route'
 if(plan.fleet==='cadia'&&s.infiltrate1071&&!g.ships.some(q=>q!==s&&q.infiltrate1071&&alive(q)))return 'Keep one Chaos runner'
 if(s.hive971)return 'Keep the Hiveship'
 if(s.sol971&&!g.ships.some(t=>t!==s&&t.sol971&&alive(t)))return 'Keep one Solblade'
 return ''
}
