import {marine127,secondment} from '../musterRules.js'
/* Compare actual duel packages to the shared fleet builder, including the
   order-book bytes both captains read after restoring a custom fleet. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as mines from '../mineFits.js'
import {loadGame} from './loadgame.mjs'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','POINTS','CLASSES','fleetOf','commandMenu','buildPts','LISTS','kindOf','chief80','SIZES','buildWhy'])
a.newGame();a.G.scen='fleet'
const s=fs.readFileSync('online.js','utf8')
const kit=Function('allowed46','fee46','limit46',s.slice(s.indexOf('const options=['),s.indexOf('let edit=null,wing'))+';return {roster,encode,unpack,inspect,duelRanks,rankByte,readRank,pools}')(mines.allowed46,mines.fee46,mines.limit46)
const h={marine127,secondment:(b,m)=>secondment(b,m,c=>!!a.CLASSES[c].escort,()=>false),commandMenu:a.commandMenu,points:a.POINTS,classes:a.CLASSES,quota:B=>{
 const n={cls:{},cr:0,lc:0,bc:0,hc:0,gc:0,bb:0,esc:0}
 for(const u of B.units)for(const c of u.ships){n[a.kindOf(c)]++;n.cls[c]=(n.cls[c]||0)+1}
 return a.LISTS[B.list].rule(n,1000,B)
}}
/* Validate the Crusade gap from the fleet, including two mine swaps. */
const pts=a.POINTS
const escorts=kit.pools.crusade.filter(c=>h.classes[c].escort).map(c=>pts[c])
const caps=kit.pools.crusade.filter(c=>!h.classes[c].escort&&c!=='smbarge')
const cost=1000-a.commandMenu(kit.roster(0,11))[3].pts
const ceiling=4*Math.max(...caps.map(c=>pts[c]))+6*Math.max(...escorts)+2*Math.max(...caps.map(c=>mines.fee46(c,[],'mineSwap')))
const floor=pts.smbarge+3*Math.min(...caps.map(c=>pts[c]))+2*Math.min(...escorts)
assert(ceiling<cost&&floor>cost)
const seen=new Set();let bytes=0,valid=0
for(let id=1;id<=12;id++){
 const B=kit.roster(0,id),list=B.list
 if(seen.has(list))continue
 seen.add(list)
 const ranks=kit.duelRanks(h,B),chaos=['incursion','crusade13'].includes(list)
 assert.equal(ranks.length,chaos?6:list==='crusade'?3:list==='explorator'?3:list==='armageddon'?16:12)
 const used=new Set()
 for(const [rank,c] of ranks.entries()){
  B.rank=rank
  for(let flags=0;flags<(chaos?32:1);flags++){
   const v=kit.rankByte(B,flags);assert(v>0&&v<=255&&!used.has(v));used.add(v)
   assert.deepEqual(kit.readRank(B,v),{rank,flags});bytes++
   if(rank<2)assert.equal(v,1+rank+flags*4)
  }
  const starter=kit.roster(0,id);starter.rank=rank
  const {total}=kit.inspect(h,starter)
  assert.equal(total,a.buildPts(starter),list+' '+rank)
  if(c.master397){assert.match(kit.inspect(h,starter).error,/Battle Barge/);starter.units[0]={ships:['smbarge'],up:[]};kit.inspect(h,starter)}
  const cmd=a.fleetOf(starter).cmd
  for(const key of ['pts','ld','rerolls'])assert.equal(cmd[key],c[key])
  const caps=kit.pools[list].filter(x=>!h.classes[x].escort),esc=kit.pools[list].filter(x=>h.classes[x].escort)
  const wings=new Map()
  function mix(ships,total,start){
   if(ships.length>=2&&!wings.has(total))wings.set(total,ships)
   if(ships.length<6)for(let j=start;j<esc.length;j++)mix([...ships,esc[j]],total+h.points[esc[j]],j)
  }
  mix([],0,0)
  for(const c of caps)wings.set(h.points[c],[c])
  let found=false
  function search(i,start,cost){
   if(i<4){for(let k=start;k<caps.length&&!found;k++){
    const c=caps[k],u={ships:[c],up:[]};B.units[i]=u
    search(i+1,k,cost+h.points[c])
    if(!found&&!mines.allowed46(list,u,'mineSwap')){
     u.up=['mineSwap'];search(i+1,k,cost+h.points[c]+mines.fee46(c,u.up,'mineSwap'))
    }
   }return}
   const wing=wings.get(1000-cost)
   if(!wing)return
   for(const ships of [wing]){
    B.units[4]={ships,up:[]}
    if(kit.inspect(h,B).error)continue
    const fit=Uint8Array.from(kit.encode(B))
    for(const side of [0,1]){
     const back=kit.unpack(h,{list:id,fit},side);assert(back)
     assert.equal(back.rank,rank);assert.equal(a.buildPts(back),1000)
     assert.equal(a.fleetOf(back).cmd.rerolls,c.rerolls);valid++
    }
    found=true;break
   }
  }
  if(c.master397){
   // Source-priced legal five-formation examples. Last group may be a capital.
   const tail=[['smstrike','smstrike','smstrike','nova nova'],['endeavour','endeavour','endeavour','nova nova hunter hunter'],['endeavour','endeavour','endeavour','smstrike'],['endeavour','endeavour','endeavour','hunter hunter hunter']][c.rerolls]
   B.units=['smbarge',...tail].map(x=>({ships:x.split(' '),up:[]}))
   assert.equal(kit.inspect(h,B).error,'');assert.equal(a.buildPts(B),1000)
   const fit=kit.encode(B)
   for(const side of [0,1]){const back=kit.unpack(h,{list:id,fit},side);assert(back);assert.equal(back.rank,rank);assert.equal(back.adm.u,0);assert.equal(a.fleetOf(back).cmd.rerolls,c.rerolls);valid++}
   found=true
  }else search(0,0,c.pts)
  assert(found,`missing legal example ${list} ${rank}`)
 }
 B.rank=ranks.length;assert.ok(kit.inspect(h,B).error)
}
assert.equal(seen.size,7);console.log('command rank codes',bytes,'legal seat roundtrips',valid)
// Exercise actual custom duel state, not only the roster codec.
const {pathToFileURL}=await import('node:url'),dir=fs.mkdtempSync('/tmp/arm-duel-')
const src=s.replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
fs.writeFileSync(dir+'/duel.mjs',src+`\nexport {command1330};export function run(books,side,h){seat=books[side];return make(...books,h)}`)
const {command1330,run}=await import(dir+'/duel.mjs');fs.rmSync(dir,{recursive:true})
Object.assign(h,{fleet:a.fleetOf,lists:a.LISTS,sizes:a.SIZES,chief1328:a.chief80})
const b=kit.roster(0,3);b.rank=14
b.units=['endeavour','smbarge','endeavour','endeavour','smstrike'].map(c=>({ships:[c],up:[]}))
assert.equal(kit.inspect(h,b).error,'');assert.equal(b.adm.u,1)
const bad=structuredClone(b);bad.units[4]={ships:['sword','hunter'],up:[]};assert.match(kit.inspect(h,bad).error,/separate/)
bad.units[4]={ships:['smbarge'],up:[]};assert.match(kit.inspect(h,bad).error,/one Battle Barge/)
bad.units[4]={ships:['smstrike'],up:['mineSwap']};assert.ok(kit.inspect(h,bad).error)
const navy=structuredClone(b);navy.rank=a.commandMenu(navy).findIndex(c=>!c.master397&&c.pts===100)
assert.equal(kit.inspect(h,navy).error,'');assert.equal(navy.adm.u,0)
for(const rules391 of [1,5])for(const side of [0,1]){
 const books=[b,navy].map((f,t)=>({player:{name:'test'+t},online:{roll1330:true,flag1330:2,rules391,salt:11+t,foe:12-t,list:3,fit:kit.encode(f)}}))
 const board=run(books,side,h);assert.equal(command1330(board,h),false)
 for(const team of [0,1]){
  const fleet=board.ships.filter(t=>t.team===team),flag=fleet.find(t=>t.admiral1330)
  assert.equal(fleet.reduce((v,t)=>v+t.points,0),1000);assert.equal(fleet.filter(t=>t.flag1330).length,team?3:0)
  assert.equal(flag.j,team?2:1);assert.equal(flag.officerCost79,100)
  if(!team){assert.equal(flag.ld,10);assert.equal(flag.flagRolls,rules391===1?4:2)}
  for(const t of fleet){assert.equal(t.marine1279,marine127(t.cls));if(t.marine1279){assert(!t.flag1330);assert(t.crew1105>=8&&t.crew1105<=10)}}
 }
}
console.log('mixed Armageddon flags, crew, rerolls and prices, both seats')

// Use the full duel module (including shared rules) to reconstruct two
// independently edited books, in both seats and all active order modes.
const {settleDraw}=await import('../duelChoices.js')
const modDir=fs.mkdtempSync('/tmp/strategic-')
fs.writeFileSync(modDir+'/setup.mjs',src+`\nexport {inspect,unpack,encode,command1330,commandBalance,leadership,localOfficer,critical63,payDraw,roster,reject1273};export function run(books,side,h){seat=books[side];return make(...books,h)}`)
const navyKit=await import(modDir+'/setup.mjs');fs.rmSync(modDir,{recursive:true})
let seats=0
for(const id of [1,3,4]){
 const fleet=navyKit.roster(0,id);fleet.rank=0
 fleet.units=(id===4?['overlord','dictator','lunar','tyrant','cobra cobra cobra cobra']:['mars','lunar','lunar','lunar','sword sword sword']).map(x=>({ships:x.split(' '),up:[]}))
 const fit=j=>{const f=structuredClone(fleet);f.units[j].strategic=2;return f}
 const land=fit(0),wing=fit(4)
 for(const f of [land,wing]){
  assert.deepEqual(navyKit.inspect(h,f),{total:1000,error:''},f.list)
  assert.equal(navyKit.reject1273(h,f,id,false,true),'')
  const saved=navyKit.encode(f)
  for(const side of [0,1])assert.deepEqual(navyKit.unpack(h,{list:id,fit:saved,foe:2},side,true).units,f.units)
 }
 assert.notEqual(land.adm.u,0)
 const tooMany=structuredClone(wing);for(const u of tooMany.units.slice(0,3))u.strategic=1
 assert.match(navyKit.inspect(h,tooMany).error,/Max 3/)
 if(id===3){const invalid=structuredClone(land);invalid.units[0].ships=['smstrike'];assert.match(navyKit.inspect(h,invalid).error,/Navy/)}
 for(const rules391 of [1,2,3,4,5])for(const side of [0,1]){
  const books=[land,wing].map((f,t)=>({player:{name:'seat'+t},online:{roll1330:true,flag1330:2,rules391,salt:11+t,foe:12-t,list:id,fit:navyKit.encode(f),count:0,decisions:[]}}))
  const board=navyKit.run(books,side,h);assert.equal(navyKit.command1330(board,h),false)
  const n=[1,3].includes(rules391)?2:1
  for(const team of [0,1]){
   const groups=board.units[team],group=groups[team?4:0],q=group[0]
   assert.equal(groups.flat().reduce((sum,s)=>sum+s.points,0),1000)
   assert(q.strategic&&!q.admiral1330&&!q.flag1330);assert.equal(q.points,a.POINTS[q.cls]+45)
   assert.equal(q.ld,Math.min(9,q.crew1105+1));assert.equal(q.shipRolls,n)
   assert.equal(navyKit.commandBalance(groups,null,team).label,`↻${n} S${n}`)
  }
  if(rules391===2){
   const force=()=>settleDraw(board,0,2,[{team:1,j:1},{team:0,j:0},{team:1,j:4}],()=>.35,0,0)
   const p=force().prompt;assert.match(p.options[1],/Strategic/);books[0].online.decisions[p.index]=2
   const r=force().prompt;books[1].online.decisions[r.index]=1
   const d=force();navyKit.payDraw(board,d);navyKit.payDraw(board,d)
   assert.equal(board.units[0][0][0].shipRolls,0);assert.equal(navyKit.commandBalance(board.units[0],d,0).fleetLeft,1)
  }
  const escorts=board.units[1][4];escorts[0].hp=0
  assert.equal(navyKit.leadership(escorts),escorts[1].crew1105);assert(!navyKit.localOfficer(escorts))
  navyKit.critical63(board.units[0][0][0],9,()=>3);assert(!navyKit.localOfficer(board.units[0][0]));seats++
 }
}
const triple=navyKit.roster(0,1)
triple.units=['tyrant','tyrant','tyrant','tyrant','cobra cobra sword sword'].map((x,j)=>({ships:x.split(' '),up:[],...j<3?{strategic:j?2:1}:{}}))
assert.deepEqual(navyKit.inspect(h,triple),{total:1000,error:''})
assert.deepEqual(navyKit.unpack(h,{list:1,fit:navyKit.encode(triple)},1).units,triple.units)
console.log('Navy Strategic Commander seat cases',seats,'plus mixed-price three-officer fleet')

// Use a saved two-seat roster as input to the normal editor, then reconstruct
// the multiplayer book. No edits to the original save or random battle scores.
const {officerRoster}=await import('../rules.js')
const {stockBag}=await import('../activationOrders.js')
const single=await loadGame(['newGame','G','fleetOf','buildPts','upWhy','musterUnit','pool738','lose79','fallen79','shipPts','unitLd','transfer80','critRoll','settleAA','spend511'])
let comparisons=0
for(const id of [1,3,4])for(const team of [0,1])for(const mode of [0,1,2,3])for(const slot of [0,4]){
 single.newGame();const g=Object.assign(single.G,{scen:'fleet',auto:true,phase:'move',atk:team,actor:team,mode,fleets:[{},{}]})
 const b=navyKit.roster(team,id);b.rank=0
 b.units=(id===4?['overlord','dictator','lunar','tyrant','cobra cobra cobra cobra']:['mars','lunar','lunar','lunar','sword sword sword']).map(x=>({ships:x.split(' '),up:[]}))
 b.units[slot].strategic=2
 assert.equal(navyKit.inspect(h,b).error,'')
 const original=JSON.stringify(b),f=officerRoster(b,false)
 assert.equal(single.upWhy(f,slot,'strategistRetry'),'',b.list)
 assert.equal(single.buildPts(f),1000)
 assert.equal(single.buildPts(officerRoster({...b,units:b.units.map((u,j)=>j===slot?{...u,strategic:1}:u)},false)),985)
 assert(single.upWhy(f,f.adm.u,'strategist'));assert(single.upWhy({...f,cadia393:true},slot,'strategistRetry'))
 const copy=officerRoster(f,true);assert.deepEqual(copy,b);assert.equal(JSON.stringify(b),original)
 assert.equal(navyKit.reject1273({...h,buildPts:single.buildPts},copy,id,false,false),'')
 assert.deepEqual(navyKit.encode(copy),navyKit.encode(b))
 const F=single.fleetOf(f);g.fleets[team]=F
 const groups=F.units.map(u=>single.musterUnit(F,team,u));for(const s of g.ships)s.off=false
 assert.equal(g.ships.reduce((n,s)=>n+single.shipPts(s),0),1000)
 const unit=groups[slot],q=unit.ships[0],member=unit.ships.at(-1),commander=q.elite333
 assert.equal(g.ships.filter(s=>s.elite333).length,1);assert.equal(commander.pts,45)
 assert.equal(q.ld,Math.min(9,q.crew80+1));assert.equal(single.unitLd(member),q.ld)
 stockBag(g);stockBag(g);assert.equal(commander.rerolls,[1,3].includes(mode)?2:1)
 assert.equal(single.pool738(member,true),commander);assert(!single.pool738(groups[2].ships[0],true))
 const adm=g.cmd[team];single.transfer80(q);assert.notEqual(adm.ship,q)
 if(mode)g.pending=new Map()
 if(slot===4){q.dead=true;single.lose79(q)}else{
  single.critRoll(q,9)
  if(mode){assert(single.pool738(q,true));await single.settleAA()}
 }
 assert.equal(commander.rerolls,0);assert.equal(single.fallen79(q),45);assert(!single.pool738(member,true));assert.equal(adm.rerolls,1+Number([1,3].includes(mode)))
 comparisons++
}
console.log('Single / Multi Player Navy roster comparisons:',comparisons)
const sharedDir=fs.mkdtempSync('/tmp/shared-muster-')
fs.writeFileSync(sharedDir+'/m.mjs',src+`\nexport {projectionId,storeProjection,bloodRaids,projectField,fieldBlocked,leadership,fieldChoices,libraryDraft,fleetName,options,prepareMuster,unpack,restoreCaptain};export function start(books,side,h){seat=books[side];return make(...books,h)}`)
const multi=await import(sharedDir+'/m.mjs');fs.rmSync(sharedDir,{recursive:true})
const common=await loadGame(['G','newGame','sharedDefaults','sharedCheck','clashRoster','brood239','buildPts','fit1328','fleetOf','CLASSES','LISTS','commandMenu','chief80','POINTS','SIZES','buildWhy'])
common.newGame();common.G.scen='fleet'
const same={...h,classes:common.CLASSES,lists:common.LISTS,sizes:common.SIZES,commandMenu:common.commandMenu,chief1328:common.chief80,points:common.POINTS,sharedCheck:common.sharedCheck,buildPts:common.buildPts,fit1328:common.fit1328,fleet:common.fleetOf}
const errors=[],pairs=[]
for(let id=1;id<=optionsCount();id++){
 const f=navyKit.roster(0,id),r=multi.prepareMuster(same,f)
 if(!r.choice){errors.push([id,f.list,r.error]);continue}
 for(const side of [0,1]){
  const o={...r.choice,foe:11,orders:[],since:3,side},mirror=multi.restoreCaptain(o)
  const back=multi.unpack(same,mirror,side,true)
  assert.ok(back,`Cannot restore ${id}`);assert.equal(back.team,side)
  assert.deepEqual(back.units.map(u=>u.ships),f.units.map(u=>u.ships))
 }
 pairs.push(r.choice)
}
function optionsCount(){return 29}
console.log('Unmodified library formations checked',pairs.length,'different',errors)
const wingFit=navyKit.roster(0,1);wingFit.units=['mars','lunar','lunar','lunar','sword sword sword'].map((v,j)=>({ships:v.split(' '),up:j===4?['strategistRetry']:[]}))
const illegal=structuredClone(wingFit);illegal.units[4].up=['strategist'];illegal.units[2].up=['aux','turret']
assert.match(multi.prepareMuster(same,illegal).error,/Refits/)
const custom=structuredClone(wingFit);custom.units[4].up=[];custom.units[1].ships=['tyrant'];custom.units[2].ships=['dictator'];custom.units[2].up=['mineSwap']
const specs=[wingFit,custom].map(b=>{const r=multi.prepareMuster(same,b);assert.ok(r.choice,r.error);return r.choice})
const bs=specs.map((f,i)=>({player:{name:'captain'+i},online:{...f,bearings:[0,0,0,0,i?45:-30],salt:i+50,foe:51-i,rules391:5,roll1330:true,count:0,decisions:[]}}))
for(const side of [0,1]){
 const board=multi.start(bs,side,same)
 for(const team of [0,1]){
  const fleet=board.units[team];assert.equal(fleet.flat().reduce((sum,q)=>sum+q.points,0),1000)
  assert.equal(fleet[4][0].shipRolls||0,team===0?1:0)
  assert.equal(fleet[2][0].cls,team?'dictator':'lunar')
  if(team)assert.ok(fleet[2][0].weapons.some(w=>w.mine))
  assert.deepEqual(multi.restoreCaptain({...bs[team].online,orders:[]}).bearings,bs[team].online.bearings)
  for(const q of fleet[4])assert(Math.abs(q.yaw-(team?Math.PI*.75:Math.PI/6))<1e-6)
 }
}
assert(!multi.unpack(same,{...specs[0],formation:specs[0].formation.slice(0,-1)},0))
assert(!multi.unpack(same,{...specs[0],formation:[...specs[0].formation,1]},0))
assert.deepEqual(errors,[])
console.log('Shared builder: full library and refitted fleets reached both captains')

Object.assign(same,{clashRoster:common.clashRoster,brood:common.brood239})
for(const n of [1,2,3,4])for(const team of [0,1]){
 const f={list:'gothic',team:0,cmd:false,adm:null,units:Array.from({length:n},()=>({ships:['lunar']}))}
 const r=multi.prepareMuster(same,f,true,n);assert.ok(r.choice,r.error)
 const o={...r.choice,clash1271:true,variant1278:n===4?0:n}
 assert.deepEqual(multi.unpack(same,o,team).units,f.units)
 assert(!multi.unpack(same,{...o,clash1271:false},team))
}
console.log('Clash formation and count checks passed')
// Use the solo builder to find legal 1000-point formations. Compare the actual
// fitted ship at both captains, not just the upgrade's saved index.
for(const [list,hull,key] of [['gothic','dominator','longD'],['bastion','exorcist396','close396'],['bakka','mercury','mercuryReach257'],['explorator','mretribution','forgeNova250'],['banisher','inqcruiser','fish413']]){
 const pool=same.lists[list].ships.filter(c=>!same.classes[c].escort&&['cr','lc'].includes(same.classes[c].kind??'cr'))
 let found
 search:for(const x of pool)for(const y of pool)for(const z of [null,...pool])for(const e of same.lists[list].ships.filter(c=>same.classes[c].escort))for(const n of [0,2,3,4,5,6]){
 const f={team:0,list,cmd:true,adm:{u:0,s:0},units:[{ships:[hull],up:[key]},{ships:[x]},{ships:[y]},{ships:z?[z]:[]},{ships:Array(n).fill(e)}].filter(u=>u.ships.length)}
 for(const [rank] of same.commandMenu(f).entries()){
 f.rank=rank;if(same.buildPts(f)!==1000||same.sharedCheck(f))continue
 const r=multi.prepareMuster(same,f);assert.ok(r.choice,r.error);found={f,choice:r.choice};break search
 }}
 assert.ok(found,'No legal fixture for '+key)
 const book=bs.map(v=>({...v,online:{...v.online,...found.choice}})),want=same.fit1328(found.f,found.f.units[0],0,true)
 for(const side of [0,1]){
 const table=multi.start(book,side,same)
 for(const ships of table.units){const ship=ships[0][0];assert.equal(ship.cls,hull);assert.deepEqual(ship.weapons,want.weapons);assert.equal(ships.flat().reduce((s,q)=>s+q.points,0),1000)}
 }
 console.log('Both captains matched',list,key)
}
const titles=new Set(multi.options.map((_,i)=>multi.fleetName(i+1)))
const extra=[],blocked=[],repair=[]
for(const item of common.sharedDefaults()){
 const before=JSON.stringify(item),row=multi.libraryDraft(same,item,item.title,'Default',false,4)
 if(row.why){blocked.push([item.title,row.why]);continue}
 if(!titles.has(item.title))extra.push(item.title)
 if(row.issue)repair.push([item.title,row.issue])
 row.B.units[0].ships.pop();assert.equal(JSON.stringify(item),before)
}
console.log('Owner catalog: additional',extra,'blocked',blocked,'need edits',repair)
const draft=structuredClone(wingFit);draft.units.pop();draft.copy1293='draft'
for(const clash of [false,true]){
 const r=multi.libraryDraft(same,{B:draft},'Draft','Saved',clash,4)
 assert.ok(r.issue);assert.equal(r.B.copy1293,'draft');assert.ok(!multi.prepareMuster(same,r.B,clash,4).choice)
}
assert.ok(multi.libraryDraft(same,{B:{...draft,service:true}},'Campaign','Saved',false,4).why)
const ancient=common.sharedDefaults().find(v=>/War of the Ancients/i.test(v.title))
assert(ancient)
const ancientDraft=multi.libraryDraft(same,ancient,ancient.title,'Default',false,4)
assert(!ancientDraft.issue,ancientDraft.issue)
const prepared=multi.prepareMuster(same,ancientDraft.B,false,4);assert(prepared.choice,prepared.error)
const actualBooks=bs.map(v=>({...v,online:{...v.online,...prepared.choice}}))
for(const side of [0,1]){
 const table=multi.start(actualBooks,side,same)
 for(const fleet of table.units){const ships=fleet.flat(),s=ships.find(q=>q.ups?.includes('bloodNano'));assert(s.ups.includes('nightField'));assert.equal(ships.reduce((v,q)=>v+q.points,0),1000)
 const t={team:1-s.team,j:0,x:s.x+1,z:s.z,shields:1,hp:6,max:6};const sim={ships:[s,t],blasts:[]};assert.match(multi.bloodRaids(sim,s,65),/no exposed target/);assert(!t.raids70);t.shields=0;assert(!multi.bloodRaids(sim,s,1));assert(multi.bloodRaids(sim,s,65));assert.equal(t.raids70[0].n,4);assert(t.raids70[0].blood)
 }
}
console.log('War of the Ancients both seats and portal strength matched')
const ancientFleet=structuredClone(ancientDraft.B)
const sh=ancientFleet.units.find(u=>u.up?.includes('khopesh'))
assert(sh)
const wantSh=common.fit1328(ancientFleet,sh,0,true)
assert.equal(wantSh.weapons[0].fp,8);assert.deepEqual(wantSh.weapons[0].arcs,['left','right']);assert(wantSh.weapons.some(w=>w.whip&&w.lance===2))
const carrier=ancientFleet.units.find(u=>u.up?.includes('nightField'));carrier.up=[]
const pool=common.LISTS.dynasty.ships.filter(c=>common.CLASSES[c].escort)
let proof=false
const capitals=common.LISTS.dynasty.ships.filter(c=>!common.CLASSES[c].escort)
outer:for(const x of capitals)for(const y of capitals)for(const z of [null,...capitals])for(const e of pool)for(const n of [0,2,3,4,5,6]){
 const f={team:0,list:'dynasty',cmd:true,adm:{u:0,s:0},units:[{ships:[x]},structuredClone(sh),{ships:[y]},...(z?[{ships:[z]}]:[]),...(n?[{ships:Array(n).fill(e)}]:[])]}
 for(const [rank] of same.commandMenu(f).entries()){
 f.rank=rank;if(same.buildPts(f)!==1000||same.sharedCheck(f))continue
 const proposal=multi.prepareMuster(same,f,false,4);if(!proposal.choice)continue
 const books=bs.map(v=>({...v,online:{...v.online,...proposal.choice}}))
 for(const side of [0,1]){const board=multi.start(books,side,same);for(const fleet of board.units){const hull=fleet[1][0];assert.deepEqual(hull.weapons,wantSh.weapons);assert.equal(hull.max,wantSh.hp);assert.equal(hull.turrets,wantSh.turrets)}}proof=true;break outer}
}
console.log('Ancients: Bloodswarm fitted, Shroud paired muster',proof);assert(proof)
for(const mode of [5,1,2,3])for(const first of [0,1])for(const roll of [2,6]){
 const s={team:0,j:0,hp:12,max:12,ups:['nightField'],x:0,z:0},t={team:1,j:0,hp:1,ld:8,x:2,z:0,escort:true,cap:2},u={...t,x:3,cap:0}
 const B={books:[{online:{rules391:mode}}],sheet:{first},ships:[s,t,u],units:[[[s]],[[t,u]]],waves:[{team:1,x:1,z:0,bomb:true,n:2,f:1}],dice:()=>roll}
 assert.deepEqual(multi.fieldChoices(B,s),[t]);assert.equal(multi.projectField(B,s,u),'');assert(multi.projectField(B,s,t));assert(!multi.projectField(B,s,t));assert.equal(multi.fieldBlocked(B,[t,u]),roll===6);assert.equal(multi.leadership([t,u]),roll===6?7:8);assert.equal(t.cap,roll===6?0:2);assert.equal(B.waves.length,roll===6?0:1);if(roll===6)assert.equal(t.nightUntil,Number(mode!==5||first===1))
}
console.log('16 Nightmare Field cases passed')

console.log('Phone fixture',JSON.stringify(prepared.choice))
for(const i of [5,9,95,109,295]){
 const o={...prepared.choice,orders:Array(100).fill(0),chart1253:Array(96).fill(0),sweep208:Array(70).fill(0)};multi.storeProjection(o,i,7);const r=multi.restoreCaptain(o)
 assert.equal(multi.projectionId(r,i,6+64+256*4),7)
 assert.equal(multi.projectionId(r,i,2+64+256*4),4)
 multi.storeProjection(o,i,0);assert.equal(multi.projectionId(o,i,6+256*4),0)
 assert.equal(multi.projectionId({},i,6+256*4),0)
}
// Six independent groups rather than an automatic JOIN.
const six=structuredClone(wingFit);six.units=[...Array.from({length:3},()=>({ships:['lunar'],up:[]})),...Array.from({length:3},()=>({ships:['sword','sword','sword'],up:[]}))]
let wide
outer:for(const esc of ["cobra","sword","firestorm"])for(const num of [3,4,5,6])for(const c of same.lists.gothic.ships)for(const d of same.lists.gothic.ships)for(const e of same.lists.gothic.ships){if(same.classes[c].escort||same.classes[d].escort||same.classes[e].escort)continue;for(let i=3;i<6;i++)six.units[i].ships=Array(i===5?num:3).fill(esc);six.units[0].ships=[c];six.units[1].ships=[d];six.units[2].ships=[e];if(common.buildPts(six)!==1000)continue;const q=multi.prepareMuster(same,six);if(q.choice?.formation){wide=q.choice;break outer}}
assert(wide);for(const team of [0,1])assert.equal(multi.unpack(same,wide,team,true).units.length,6)
console.log('Six group phone fixture',JSON.stringify(wide))
