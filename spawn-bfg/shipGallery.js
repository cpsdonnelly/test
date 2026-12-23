import {forgeEscorts,base253,draw253,displayVariants,broods253,yards257,valid255} from './fittings253.js'
// Gallery captions only. Model IDs stay intact for rendering and replay compatibility.
const studies7031={venerableRetaliator:'Venerable Strike Cruiser [Chaos · Retaliator]',venerableNephilim:'Venerable Strike Cruiser [Chaos · Nephilim]',venerableExecutor:'Venerable Strike Cruiser [Chaos · Executor]',venerableRepulsive:'Venerable Strike Cruiser [Chaos · Repulsive]',strikeFish:'Strike Cruiser [Torpedoes]',strikeBomb:'Strike Cruiser [Bombardment]',strikeFishWing:'Strike Cruiser [Torpedoes + Side Bays]',strikeBombWing:'Strike Cruiser [Bombardment + Side Bays]',smSword:'Sword [Rapid Strike]',smFirestorm:'Firestorm [Rapid Strike]',venerableAft:'Venerable Strike Cruiser [Heavy]',venerableLine:'Venerable Strike Cruiser [Battlecruiser]',venerableLong:'Venerable Strike Cruiser [Grand]',clipSloop:'Sloop [Clipper]',tankCarrack:'Carrack [Fuel Tanker]'}
const captions={...studies7031,smstrike:'Strike Cruiser',smWing2532:'Strike Cruiser [Launch Bays]',vanguard:'Vanguard',smbarge:'Battle Barge',ultima476:'Ultima Battle Barge',rtcutter:'Xenos Cutter',cutterFish492:'Xenos Cutter [Torpedoes]',fraCutter:'Xenos Cutter [Fra’al Raider]',nekCutter:'Xenos Cutter [Nekulli Whip]',pthCutter:'Xenos Cutter [Pthuxutl War Cruiser]',gkbarge:'Grey Knights Battle Barge',gkstrike:'Grey Knights Strike Cruiser',rtconveyor:'Universe Mass Conveyor',sysesc:'System Escort',station504:'Space Station',dock504:'Orbital Dock',dormant490:'Blackstone Fortress [Dormant]',blackstone:'Blackstone Fortress [Activated]',orbitalPort:'Orbital Port',necraider:'Raider',necscythe:'Scythe (Alternate)',taucustodian:'Custodian (Alternate)',rtescort:'Rogue Trader Escort',smescort:'Space Marine Escort',orkescort:'Ork Escort',orkkroozer:'Ork Kroozer',tauescort:'Tau Escort',relicVault:'Relic Vault',surfaceGun:'Surface Battery',supplyDepot:'Imperial Supply Depot',courier487:'Courier Transport',sunCargo253:'Eldar Transport',thornCargo253:'Dark Eldar Transport',veil5:'Corsair Trap'}
const upgrades={forgeScope:'Sensors',tube446:'Keel Torpedoes',wyrmKeel440:'Keel Pulsar',hunter430:'Phantom Lance',inqOne413:'Torpedoes',inqTwo413:'Bombardment',inqBoth413:'Torpedoes + Bombardment',smWing2532:'Launch Bays',murderLance249:'Lances',scope251:'Sensors',victoryHull247:'Standard Hull',mantisDive:'Mantis',marauderVolley:'Marauder',revivalEnvoy:'Phase III',ryzonProtector:'Phase II',revivalProtector:'Phase III',lytanExplorer:'Ly’tan',lytanGuard:'Xi’s’or Shi’ntai',revivalCarrier:'Phase III',heroRails257:'Railguns',heroRailsMine257:'Railguns + Mines',borKan257:'Bor’kan',envoyTrap:'Envoy',picketTrap:'Heavy Escort',emissaryGrav2530:'Gravitic Launcher',emissaryGravIon2530:'Gravitic Launcher + Ion',emissaryMineIon2530:'Mines + Ion'}
function caption(k,title){
 if(captions[k])return captions[k]
 const name=title.replace(/-class .*/,'').replace(/^(Tau |Necron |Eldar |Mechanicus |Rogue Trader |Man O' War, )/,'').replace(/ (Starship|Gunship|Commerce Vessel|Battleship|Battlecruiser|Grand Cruiser|Light Cruiser|Cruiser|Frigate|Destroyer|Escort|Tombship|Harvest Ship|Raider)$/,'').replace(/ · (.*)$/,' ($1)')
 let fit=upgrades[k]
 if(/Nova\d+$/.test(k))fit='Nova'
 if(/fish\d+$/i.test(k))fit='Torpedoes'
 if(/Step251$/.test(k))fit='Dorsal Lance'
 if(/Ion2530$/.test(k)&&!fit)fit='Ion'
 if(/Mine2530$/.test(k))fit='Mines'
 const eldar=k.match(/^(?:dragon|wraith)4([LBG]+)253$/)
 if(eldar)fit=[...eldar[1]].map(c=>({L:'Pulsar',B:'Launch Bays',G:'Ghostship'})[c]).join(' + ')
 if(/^shroud\dFit/.test(k))fit=['Khopesh','Cartouche','War Shell'].filter((_,i)=>Number(k[6])&(1<<i)).join(' + ')
 if(eldar||k==='hunter430'||k==='wyrmKeel440'){const ghost=eldar?.[1].includes('G');return ghost?(k.startsWith('dragon')?'Ghost Dragon':'Ghost Wraith')+(eldar[1].includes('L')?' [Pulsar]':''):`${name} [${fit}]`}
 if(k.startsWith('inq'))return 'Inquisitorial Cruiser'+(fit?' ['+fit+']':'')
 return fit?`${name} (${fit})`:name
}
let galleryPinch=0
let sails7035Ready=false,rows,model,index=0,list=false,page=0,group,section,groups,spin=1.18,pitch=.35,zoom=1,last,shown
function catalogue(classes,sizes,lists){
 const names=new Map()
 for(const l of Object.values(lists))for(const k of l.ships||[])if(!names.has(k))names.set(k,l.fac||(l.side?'chaos':'imperial'))
 rows=[...new Set([...Object.keys(classes),...Object.keys(sizes),...displayVariants,...'orbitalPort necraider necscythe taucustodian rtescort smescort orkescort orkkroozer tauescort'.split(' ')])].map(k=>{
 const b=base253(k),group=names.get(b)||'special',name=classes[k]?.title||classes[b]?.title||k
 return {k,group,name,size:sizes[k]||sizes[b]||[.32,.17,.8],part:draw253(k==='victory'?'victoryHull247':k)}
 })

 // Component studies, not assertions of legal fleet loadouts.
 for(const k of [...broods253,...yards257]){
  const base=rows.find(a=>a.k===k);if(!base)continue
  const brood=broods253.includes(k),j=yards257.indexOf(k)
  const variants=brood?[1,2,3,4,8,16,32,64,128,256,1024,4096,16384,32768,65536,131072,262148,1572872,2097153].map(v=>draw253(k,v|4194304)): (j>=3&&j<9?Array.from({length:10},(_,i)=>(i+1)*1048576):[1,2,3,4,8,16,32,64,128,256]).filter(v=>valid255(k,v)).map(v=>draw253(k,0,v))
  if(variants.length)base.studies=[base.part,...variants]
 }
 for(let i=3;i<=3;i++)rows.push({k:'yards'+i,name:['Repair dock','Station','Infested dock'][i-1],group:'special',size:[.57,.5,.57],part:{yards:i}})
 const sectioned=['marines','darkeldar','imperial','chaos','eldar','orks','rogue','mechanicus','tyranids','special','tau']
 const labels={imperial:'Imperial',chaos:'Chaos',support:'Support Assets',tau:'Tau',rogue:'Rogue Traders',eldar:'Eldar',orks:'Orks',necrons:'Necrons',darkeldar:'Dark Eldar',marines:'Space Marines',inquisition:'Inquisition',mechanicus:'Adeptus Mechanicus',special:'Special',tyranids:'Tyranids'}
 const byClass={barge:'Battle Barges',bb:'Battleships',bc:'Battlecruisers',gc:'Grand Cruisers',hc:'Heavy Cruisers',cr:'Cruisers',lc:'Light Cruisers',esc:'Escorts',defence:'Defences',fort:'Fortresses',cv:'Transports',levi:'Space Hulks',rok:'Roks',rtx:'Men of War',rtf:'Grand Galleons'}
 const native={marines:'smstrike smbarge gladius hunter nova smescort',mechanicus:'mdictator mgothic mlunar mtyrant',chaos:'hellfire murder carnage slaughter havoc iconoclast infidel fanatic schismatic heretic',orks:'zzons savage onslaught ravager grunt brute orkescort orkkroozer',darkeldar:'hook5 blade5 thorn5 shade5 fang5 spike5',eldar:'hellebore aconite nightshade hemlock veil5',tau:'tauescort taucustodian orbitalPort city496 security489',necrons:'necraider necscythe pylon tomb1160',rogue:'rtescort',inquisition:'blackship'}
 for(const [g,keys] of Object.entries(native))for(const k of keys.split(' '))names.set(k,g)
 const merch=lists.merchantfleet.ships,prot=lists.kororvesh.ships
 for(const k of [...merch,...prot])names.set(k,'tau')
 for(const a of rows){
  const b=base253(a.k),c=classes[b];a.group=names.get(b)||'special'
  let kind=c?(c.kind||(c.fortress?'fort':c.escort?'esc':c.large?'bb':b==='mars'?'bc':'cr')):({orkescort:'esc',orkkroozer:'cr',rtescort:'esc'}[b]||'other')
  if(a.group==='marines')kind=/Battle Barge/i.test(a.name)?'barge':b==='smescort'||c?.escort?'esc':'cr'
  if(['aurora','solaris','basha'].includes(b))kind='lc'
  a.section=['city496','security489'].includes(b)?'Stations':a.group==='tau'?(merch.includes(b)?prot.includes(b)?'Allied Auxiliaries':'Merchant Fleet':'Protector Fleet'):sectioned.includes(a.group)?(a.group==='marines'?'Space Marine':labels[a.group])+' '+(byClass[kind]||'Other'):''
  if(['transport','bulk500','armed500','clip500','escort501','fire503','sysesc'].includes(a.k)){a.group='support';a.section='Convoy & System Ships'}
 if(['wplat','lplat','otorp','dock504','station504','blackstone','dormant490'].includes(a.k)){a.group='support';a.section='High Orbit Defences'}
 if(forgeEscorts[a.k]){a.group='mechanicus';a.section='Adeptus Mechanicus Escorts'}
 if(a.k==='tormentor290'){a.group='darkeldar';a.section='Dark Eldar Stations'}
 if(a.k==='thornCargo253'){a.group='darkeldar';a.section='Dark Eldar Transports'}
 if(a.k==='citadel304'){a.group='imperial';a.section='Imperial Fortresses'}
 if(studies7031[a.k]){
  const vessel=a.k.startsWith('venerable'),rapid=a.k.startsWith('sm')
  a.group=vessel||rapid||a.k.startsWith('strike')?'marines':'rogue'
  a.section=a.k.startsWith('strike')?'Space Marine Cruisers':vessel?'Venerable Strike Cruisers':rapid?'Space Marine Escorts':a.k==='clipSloop'?'Rogue Traders Escorts':'Rogue Traders Transports'
 }
 if(['Commander','Enforcer','Defender'].includes(a.k)){a.group='support';a.section='Convoy & System Ships';if(a.k==='Commander')a.part={commanderStudy:true};else{const guard=a.k==='Defender';a.part=guard?{ringGuard:true}:{ringControl:true};a.size=guard?sizes.dauntless:[.27051,.28305,.77549];if(guard)a.studies=[a.part,{ringFish:true}]}}
 if(['fra509','stry509','rtcutter'].includes(b)){a.group='rogue';a.section='Minor Xenos'}
 a.display=caption(a.k,a.name)+(studies7031[a.k]?' · Study':'')
 }
 groups=Object.keys(labels).filter(g=>rows.some(a=>a.group===g)).map(g=>({key:g,label:labels[g],items:rows.filter(a=>a.group===g)}))
 for(const g of groups){g.items.sort((a,b)=>(a.section<b.section?-1:a.section>b.section?1:0)||(a.display<b.display?-1:a.display>b.display?1:0));g.sections=g.items[0].section?[...new Set(g.items.map(a=>a.section))].map(s=>({label:s,items:g.items.filter(a=>a.section===s)})):[]}
 rows=groups.flatMap(g=>g.items);index=rows.findIndex(r=>r.k==='lunar')

}
export function inspectShip(h,el){
 const {view,classes,sizes,lists}=h.gallery
 if(!sails7035Ready||!rows||!groups?.length||!rows[index]||!groups.some(g=>g.key===rows[index].group)){group=section=null;page=0;catalogue(classes,sizes,lists);sails7035Ready=true}
 const [X,Y,W,H]=canvas.safeArea,w=Math.min(640,W-10),x=X+(W-w)/2,bot=Y+H-6
 function box(k,t,l,y,a,b,btn=true,on=false){return el('gallery'+k,t,`left:${l}px;top:${y}px;width:${a}px;height:${b}px;line-height:${b-2}px;overflow:hidden;text-overflow:ellipsis;font-size:${btn?13:16}px;color:${on?'#161925':'#ffe3ab'};background:${on?'#ecbe77':btn?'#172438':'#0b1221ed'};border:1px solid #876842;`,btn)}
 const binds={back:'menu',idx:'aux4',p:'prior',n:'more',studies:'craft',b0:'prior',b1:'zout',b2:'go',b3:'zin',b4:'more'}
 const choices=['o1','o2','o3','o4','o5','o6','aux0','aux1','aux2','aux3','pl','pr','pf','pb','yes','no','board','orbit','dis','combine','next','help','torp','craft','speed','tbl']
 const tap=(...args)=>{const k=args[0];if(box(...args)||h.homeKey185(binds[k]||choices[Number(k.slice(4))])){h.play('click',.5);return true}}
 const r=rows[index],n=Math.min(choices.length,Math.max(2,Math.floor((H-116)/40)))
 if(tap('back','◂ BACK',x,Y+6,74,38)){if(list){if(section)section=null;else if(group)group=null;else list=false;page=0}else{if(model)destroy(model);model=null;shown=null;last=null;return false}}
 if(list){
 last=null;galleryPinch=0
 const subset=section?.items||(!group?groups:group.sections.length?group.sections:group.items),count=Math.ceil(subset.length/n);page%=count
 box('filter',section?.label||group?.label||'FACTIONS',x+78,Y+6,w-78,38,false)
 subset.slice(page*n,page*n+n).forEach((a,i)=>{if(tap('item'+i,a.label?a.label+'   ›':a.display,x,Y+50+i*40,w,38,true,a===r)){page=0;if(!group)group=a;else if(a.items)section=a;else{index=rows.indexOf(a);list=false;zoom=1}}})
 if(tap('p','◀',x,bot-40,w*.28,40))page=(page+count-1)%count
 box('num',`${page+1} / ${count}`,x+w*.28,bot-40,w*.44,40,false)
 if(tap('n','▶',x+w*.72,bot-40,w*.28,40))page=(page+1)%count
 }else{
 if(tap('idx',`INDEX   ${index+1} / ${rows.length}   ·   ${groups.find(g=>g.key===r.group)?.label?.toUpperCase()||'SHIPS'}`,x+78,Y+6,w-78,38)){list=true;group=section=null;page=0}
 box('title',r.display,x,Y+47,w,30,false)
 if(r.studies){if(tap('studies','FIT STUDY   '+((r.fit||0)+1)+' / '+r.studies.length+'   ▸',x,bot-81,w,34))r.fit=((r.fit||0)+1)%r.studies.length}else box('id',pointer.touch?'drag to turn  ·  pinch to zoom':'drag to turn',x,bot-81,w,34,false)
 const buttons=['◀ PREV','−','RESET','+','NEXT ▶'];buttons.forEach((t,i)=>{if(tap('b'+i,t,x+i*w/5,bot-44,w/5-1,44)){if(i===0||i===4){index=(index+rows.length+(i?1:-1))%rows.length;zoom=1}else if(i===2){zoom=1;spin=1.18;pitch=.35}else zoom*=i===1?.8:1.25}})
 if(h.homeKey185('pl'))spin-=.24
 if(h.homeKey185('pr'))spin+=.24
 if(h.homeKey185('pf'))pitch+=.18
 if(h.homeKey185('pb'))pitch-=.18
 const second=pointers[1]
 const gap=pointer.touch&&pointer.down&&second?.down?Math.max(16,Math.hypot(second.x-pointer.x,second.y-pointer.y)):0
 if(gap&&galleryPinch)zoom*=gap/galleryPinch
 if(!gap&&!galleryPinch&&pointer.down&&last){spin+=(pointer.x-last.x)*.012;pitch-=(pointer.y-last.y)*.012}
 galleryPinch=gap;last=pointer.down&&!gap?{x:pointer.x,y:pointer.y}:null
 zoom=Math.max(.45,Math.min(4,zoom*Math.exp(-pointer.wheel*.001)))
 }
 const part=r.studies?.[r.fit||0]||r.part
 if(shown!==part){if(model)destroy(model);model=spawn({...part,label:true,at:[1,0,40,0],size:r.size,rotation:[0,0,0]});shown=part}
 model.rotation.z=pitch;model.rotation.x=0;model.rotation.y=spin
 // Imported stations pivot at the base. Keep the middle of their spindle on axis.
 if((!r.fit&&/^(?:dragon4|wraith4|wyrm4|voidDragon4|hunt4|hunter430|wyrmKeel440|gk|inq|mlunar|mendeavour|rtbrig|rtgalleon|rtgcarrier|rtgrand|rtline|rtconveyor|rtcarrier|rtmonitor|rtcarrack|rtsloop|rtcaravel|rtcutter|cutterFish492|fra509|stry509|fraCutter|nekCutter|pthCutter|smstrike|smWing2532|smbarge|ultima476|vanguard$|gladius$|nova$|hunter$)/.test(r.k))||studies7031[r.k]||forgeEscorts[r.k]||r.k==='citadel304'||r.section==='Stations'||r.group==='support'||classes[r.k]?.demi499||r.k==='kroot2530'||r.k==='dhow488'||['hemlock','nightshade','hellebore','tube446','aconite','aurora','solaris','eclipse','shadow','voidstalker','supernova'].includes(r.k)){
  const half=r.size[1]*.5,shift=half*Math.sin(pitch)
  model.at.x=shift*Math.cos(spin);model.at.y=40-half*Math.cos(pitch);model.at.z=-shift*Math.sin(spin)
 }
 view.camera=.62;view.rotation.x=0;view.rotation.y=0;view.at.x=0;view.at.y=list?50:40;view.at.z=Math.max(...r.size)*2.1/Math.min(1,W/canvas.height,(H-165)/canvas.height+.12)/zoom
 return true
}
