// Revival pp.8–11,17; chapter I fleet note. Only fit the expedition side.
const rail=(mount,fp,range=45,side)=>({name:mount+' railguns',mount,fp,range,...side?{arcs:[side,'front']}:{arc:'front'}})
const ion=(mount,side)=>({name:mount+' ion cannon',mount,lance:1,range:30,arcs:[side,'front']})
const bay=(bays,mount='bays')=>({name:'Launch bay',mount,bays,loaded:true,arc:'front'})
const fish=torp=>({name:'Gravitic launcher',mount:'prow',torp,speed:30,loaded:true,arc:'front'})
const sides=[ion('port','left'),ion('starboard','right')]
export function fit1380(s,n,attacker,personal=false){
 if(![54,56,63,73,76,77,79,80,93,97,135,136,137,138,139,140,142,143,144,145,148,149,150,151,152,153].includes(n))return
 if(n===140?attacker:n===138?!attacker:false)return
 if([149,153].includes(n)&&!attacker)return
 if(s.pdd1380&&!personal)return
 const c=s.cls
 if(!['protector','custodian','castellan','warden5','emissary'].includes(c))return
 const capital=!s.escort,ry=personal||/ry.zon/i.test(s.name),phase2=[135,136,138,140,143,145,148,149,150,152].includes(n)
 let w
 if(c==='protector'){
  const fast=ry||phase2
  Object.assign(s,{title:ry?'Ry’zon · Phase II Protector':fast?'Phase II Protector':'Phase III Protector',speed:fast?25:20,pts:fast?200:190})
  if(fast)Object.assign(s,{turn:90,shields:2,turrets:3})
  w=[rail('prow',fast?6:4),rail('port',2),rail('starboard',2),...sides,bay(fast?2:1),fish(fast?5:4)]
  if(ry&&phase2)s.tiger1380=true
 }else if(c==='custodian'){
  Object.assign(s,{title:'Phase III Custodian',speed:20,turn:45,hp:10,maxHp:10,shields:3,turrets:4,pts:320})
  w=[rail('port',4,45,'left'),rail('starboard',4,45,'right'),...sides,bay(2,'port'),bay(2,'starboard'),fish(8)]
 }else if(c==='emissary'){
  Object.assign(s,{title:'Phase III Emissary',speed:25,turrets:2,pts:130})
  w=[rail('prow',2),rail('port',2),rail('starboard',2),bay(1),fish(3)]
 }else if(c==='castellan'){
  Object.assign(s,{title:'Phase III Castellan',speed:25,turrets:2,pts:50});w=[rail('prow',2),fish(2)]
 }else{Object.assign(s,{title:'Phase III Warden',speed:25,turrets:1,pts:30});w=[rail('prow',2,30),{name:'Ion cannon',range:30,lance:1,arcs:['left','front','right']}]}
 if(capital)Object.assign(s,{integrated890:true,armorFront:6,defl:true,armor:5})
 s.weapons=w.map(v=>({...v,fired:false}));s.pdd1380=true
}

// Revival pp 21,27, Chapter I p41. Scenario assignments, not list upgrades.
export function expedition1383(team,atk,last){
 const tau=team===atk
 const groups=tau?['explorer4',['warden5','warden5'],...Array(last?5:2).fill('protector'),...last?[]:[Array(3).fill('castellan')]]:last?['hero4','hero4','protector','protector',Array(3).fill('castellan')]:['solaris',['hellebore','hellebore'],['nightshade','nightshade','aconite']]
 return {team,list:tau||last?'kororvesh':'corsair',cmd:false,units:groups.map(c=>({ships:[].concat(c),up:[]}))}
}
export function command1383(g,atk,last){
 const fleet=(team,c)=>g.ships.filter(s=>s.team===team&&s.cls===c)
 const flag=(s,name,rerolls)=>{
  s.name=s.unit.name=name;s.ld=s.crew80=s.unit.ld=9
  s.cmd={title:name,ld:9,pts:0,rerolls,aboard:name};g.fleets[s.team].cmd=s.cmd;g.cmd[s.team]={...s.cmd,ship:s}
 }
 const s=fleet(atk,'explorer4')[0],arcs=['front','left','right']
 Object.assign(s,{name:'Ly’tan',title:'Ly’tan · Explorer',hp:last?7:12,maxHp:12,turn:45,speed:20,track:0,armorRear:5,armorFront:6,defl:true,shields:3,turrets:4,integrated890:true,pdd1380:true,weapons:[{name:'Prow battery',mount:'prow',fp:8,range:45,arcs},{name:'Dorsal battery',mount:'dorsal',fp:6,range:45,arcs},bay(3,'port'),bay(3,'starboard')].map(w=>({...w,fired:false}))})
 for(const q of fleet(atk,'warden5'))Object.assign(q,{title:'Xi’s’or Shi’ntai · Warden',weapons:[{name:'Ion cannon',mount:'prow',arc:'front',range:30,lance:2,fired:false}]})
 if(!last){flag(s,'Ly’tan',1);flag(fleet(1-atk,'solaris')[0],'Prince Makaviel',2);const [leader,wing]=fleet(atk,'protector');leader.name='Sheva’s';wing.tiger1380=true;wing.title+=' · Tigersharks';return}
 s.crit.thrusters=s.crit.starboard=1
 for(const [i,q] of fleet(1-atk,'hero4').entries()){
  q.hp=6+i;q.shieldsGone=!i;q.ld=q.crew80=q.unit.ld=8;q.braced=1
  for(const w of q.weapons)if(w.bays||w.torp)w.loaded=false
 }
 const [a,b]=fleet(1-atk,'protector');a.hp=3;b.crit.fire=1
 for(const q of fleet(1-atk,'hero4')){q.wing255=true;q.wingCmd255={title:q.name,ld:8,pts:0,rerolls:1,ship:q}}
}
export function city1383(s){
 const arcs=['left','front','right','rear']
 Object.assign(s,{hp:12,maxHp:12,track:0,integrated890:true,faction:'tau',pts:130,weapons:[{name:'Railgun battery',mount:'battery48',fp:12,range:45,arcs,fired:false},{name:'Gravitic missiles',mount:'prow',arcs,torp:6,speed:30,loaded:true,fired:false},{...bay(2,'bay48'),arcs,decks45:{bay48:2},fired:false}]})
}

// Revival pp. 25–26 and Hunter-Prey. 93 is a trial preset, not a printed fleet.
export function strike1384(n,team,atk){
 const tau=team===atk
 const [list,rows]=tau?['kororvesh',n===77?['emissary']:n===76?['protector','protector',['castellan',3]]:['custodian','protector','protector',['warden5',3],['castellan',4]]]:n===77?['crusade',['smstrike']]:n===76?['incursion',['murder','endeavour',['escort501',2],['iconoclast',3],['sword',2],['firestorm',2]]]:['gothic',['lunar','lunar',['sword',4],'mars','gothic','dictator','tyrant',['cobra',3]]]
 return {team,list,cmd:false,units:rows.map(r=>({ships:typeof r==='string'?[r]:Array(r[1]).fill(r[0]),up:[]}))}
}
export function depot1384(q){
 Object.assign(q,{depot1384:true,title:'Imperial supply depot',pts:0,hp:4,maxHp:4,armor:5,armorFront:5,shields:2,turrets:3,weapons:[{name:'Defence battery',mount:'dorsal',arcs:['front','left','rear','right'],range:30,fp:4,fired:false}]})
 q.unit.pts=0
}
export function barrage1385(team,atk){
 const tau=team===atk
 const rows=tau?['custodian',['warden5',3],'emissary','emissary','emissary',['castellan',3],['castellan',3]]:['hades','devastation','murder','murder',['iconoclast',3],['idolator',2]]
 return {team,list:tau?'kororvesh':'incursion',cmd:false,units:rows.map(r=>({ships:typeof r==='string'?[r]:Array(r[1]).fill(r[0]),up:[]}))}
}

// Revival p17. Keep the command object on the actual hull; a second
// named captain does not give the flagship a second pool to spend.
export function bridge1386(g,n,a){
 const side=g.ships.filter(q=>q.team===a),by=c=>side.filter(q=>q.cls===c)
 function assign(q,title,pts,ld=8,rerolls=1,local=false){
  if(!q)return
  q.name=title;q.unit.name=title;q.unit.ld=ld
  for(const m of q.unit.ships)m.ld=ld
  q.cmd={title,pts,ld,rerolls,aboard:title}
  const c={...q.cmd,ship:q}
  if(local){q.wing255=true;q.wingCmd255=c}
  else {g.fleets[a].cmd=q.cmd;g.cmd[a]=c}
 }
 if(n===80||n===76){
  const [ry,t]=by('protector');if(!ry)return
  fit1380(ry,n,true,true);ry.ry1380=true;ry.unit.pts=ry.pts
  ry.ups=[...new Set([...(ry.ups||[]),'elite'])];ry.upUsed??={}
  assign(ry,'Kor’O Ry’zon',110,9)
  if(n===76){ry.tiger1380=true;assign(t,'Kor’el Tas’ka',80,8,1,true)}
 }
 if(n===63)assign(by('protector')[0],'Kor’el Tas’ka',80)
 if(n===77)assign(by('emissary')[0],'Kor’vre L’ikei',90,8,2)
 if(n===56)assign(by('emissary')[2],'Kor’vre Nua’ta',90,8,1,true)
 if(n===97){const s=by('castellan')[0];if(s){assign(s,'Kor’vre Sheva’s',75);s.sheva1386=true}}
}

// Chapter II, Nightmares and Rising Shadow. Install before the miniature is created.
export function brood1387(g,d,night,organ,price){
 const bugs=g.units.filter(u=>u.team===d),[h,a,b]=bugs.slice(0,3).map(u=>u.ships[0])
 const plasma=(arc,mount,lance=2,range=15)=>({name:mount+' bio-plasma',arc,mount,lance,range,bio:true,warp:true})
 const acid=(arc,mount,fp=4,range=30)=>({name:mount+' pyro-acid',arc,mount,fp,range})
 const sides=(fp,p)=>['left','right'].flatMap((arc,i)=>{const m=i?'starboard':'port';return [...fp?[acid(arc,m,fp)]:[],...p?[plasma(arc,m,p)]:[]]})
 const ducts=mount=>({name:mount+' excretion ducts',mount,arc:'front',loaded:true,torp:4,speed:20})
 function set(s,claws,feed,thor,weapons){Object.assign(s,{brood1387:true,claws5:claws,tendrils5:feed,thoraxFeed467:thor,weapons:weapons.map(w=>({...w,fired:false}))})}
 h.ld=h.unit.ld=h.crew80=8
 const n=night?2:1
 set(h,night?3:0,night?2:0,0,[...night?[]:[plasma('front','prow',4,30)],acid('front','thorax',8,45),{name:'Launch glands',bays:n*2,loaded:true,mount:'bays',arc:'front',decks45:{port:n,starboard:n}},...sides(0,night?2:4)])
 set(a,night?0:2,2,1,[...night?[ducts('prow')]:[],...sides(4,2)])
 set(b,night?2:0,1,0,[...night?[]:[{...acid('front','prow'),arcs:['left','front','right']}],ducts('thorax'),...sides(8,0)])
 if(night){const k=bugs[7];for(const [i,m] of k.ships.entries())organ(m,[i<2?'krClaw464':'krDuct464']);k.pts=k.ships.reduce((sum,m)=>sum+price(m),0)}
}
export function last1388(t,a,ever){
 const tau=t===a,rows=tau?(ever?['protector','protector','protector','flame4']:Array(5).fill('protector')):[['charybdis',1,'vanes62','cysts62'],['charybdis',1,'shell62','mucous62'],['scylla',1,'vents62','shell62'],['scylla',1,'vanes62'],['edrone',ever?4:6],['edrone',ever?5:6],['vdrone',ever?2:4],['vdrone',4,'vdFeed464'],...ever?[]:[['kraken',10],['kraken',10]]]
 return {team:t,list:tau?'kororvesh':'hivefleet',cmd:false,units:rows.map(r=>typeof r==='string'?{ships:[r],up:[]}:{ships:Array(r[1]).fill(r[0]),up:r.slice(2)})}
}
export function night1388(g,a,ever,organ,price){
 const tau=g.ships.filter(s=>s.team===a),bugs=g.units.filter(u=>u.team!==a)
 for(const [i,s] of tau.entries()){
  s.name=s.unit.name=(ever?['Ry’zon','L’ikei','Sheva’s','Spirit of Arina']:['Ry’zon','L’ikei','Nua’ta','Sheva’s','Tas’ka'])[i];s.key1388=i+1
  if(!i){fit1380(s,ever?144:147,true,true);s.ry1380=true}
  if(ever){if(i===3){s.ld=s.crew80=s.unit.ld=10;s.faction='eldar';s.ally66='corsair';s.legend443={title:s.name,rerolls:3};s.cmd={title:s.name,pts:0,ld:10,rerolls:3};s.wing255=true;s.wingCmd255=s.legend443;s.wingCmd255.ship=s;continue}
   s.hp=i===2?1:5;if(i!==1)s.weapons=s.weapons.filter(w=>!w.bays);if(!i)s.ion1388=true;if(i===2){s.crit.port=1;s.shieldsGone=true;s.braced=1}
  }else if(i===2)s.mines1388=3
 }
 for(const [i,u] of bugs.entries()){
  for(const [j,s] of u.ships.entries()){
   if(i>=4){const k=i===4?j<3?'edFeed464':'edBio464':i===5&&j<3?'edFeed464':i===8?j<5?'krClaw464':'krDuct464':i===9&&j>=5?'krFeed464':null;if(k)organ(s,[k]);if(i>=8){s.kr1388=i-7;s.off=true;u.reserve=true}continue}
   const w=[],n=i===0?2:1
   function add(mount,arc,fields){w.push({mount,arc,fired:false,name:mount+' '+(fields.fp?'pyro-acid':fields.lance?'bio-plasma':fields.bays?'launch glands':'ducts'),...fields})}
   s.brood1387=true;s.claws5=[3,0,0,2][i];s.thoraxFeed467=+(i===3);s.tendrils5=[2,2,1,2][i]
   if(i<2){s.ld=s.crew80=u.ld=9-i;add('bays','front',{bays:n*2,loaded:true,decks45:{port:n,starboard:n}})}
   if(i===0)add('thorax','front',{fp:8,range:45})
   if(i===1){add('prow','front',{fp:8,range:45});add('thorax','front',{lance:4,bio:true,warp:true,range:30})}
   if(i===2){add('prow','front',{arcs:['left','front','right'],fp:4,range:30});add('thorax','front',{torp:4,loaded:true,speed:20})}
   for(const arc of ['left','right']){const m=arc==='left'?'port':'starboard';add(m,arc,{lance:i===2?4:2,bio:true,warp:true,range:15});if(i%2)add(m,arc,{fp:4,range:30})}
   s.weapons=w;if(ever&&i)s.hp=[0,9,5,3][i]
  }
  u.pts=u.ships.reduce((v,s)=>v+price(s),0)
 }
}
// Chapter II uses the chapter command pool, not Revival point buys.
const bridges1389={150:"L",143:"RL",152:"T",138:"R",136:"N",148:"RLNST",145:"LNRTS",149:"RLNST",142:'RLN',153:'TS',151:'RTS',139:'N',137:'SRT',147:'RLNST',144:'RLS'}
export function hunters1389(g,a,n,price){
 const keys=bridges1389[n];if(!keys)return
 if(n===138)a=1-a
 const pick=g.ships.filter(s=>s.team===a)
 const hunters=n===152?pick.filter(s=>s.cls==='castellan').slice(1,2):pick.filter(s=>s.cls==='protector'||(n===143||n===136||n===150)&&s.cls==='emissary');if(hunters.length!==keys.length)return
 for(const [i,q] of hunters.entries()){
  const key=keys[i],ld=key==='R'?10:'ST'.includes(key)?9:8
  q.hunter1389=key;q.ld=q.crew80=q.unit.ld=ld;q.name=q.unit.name={R:'Ry’zon',T:'Tas’ka',N:'Nua’ta',S:'Sheva’s',L:'L’ikei'}[key]
  if(n===152)for(const escort of q.unit.ships)escort.ld=escort.crew80=ld
  if(key==='S')q.sheva1386=true
  if(key==='R'){
   if(!q.ry1380)fit1380(q,n,true,true)
   q.ry1380=true;q.tiger1380=true;q.ups=[...new Set([...q.ups,'elite'])];q.upUsed??={};q.unit.pts=price(q)
  }
 }
 const s=hunters[Math.max(0,keys.indexOf('R'))];s.cmd={title:'Hunter cadre',pts:0,ld:s.ld,rerolls:Math.ceil(keys.length/2),aboard:s.name};g.fleets[a].cmd=s.cmd;g.cmd[a]={...s.cmd,ship:s}
}
