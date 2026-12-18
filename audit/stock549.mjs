// Source-specific configured stock checks for the 13 aggregate parser discrepancies. Never silence the raw audit.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const {CLASSES,POINTS}=await loadGame(['CLASSES','POINTS'])
const check=(id,p,s)=>{assert.equal(POINTS[id],p,id);assert.equal(CLASSES[id].weapons.map(w=>(w.fp?'f'+w.fp:w.lance?'l'+w.lance:w.bays?'b'+w.bays:'t'+w.torp)+(w.range||w.speed?'@'+(w.range||w.speed):'')).join(' '),s,id)}
// XR12:86–88. Cutting beam starts at one. Bastion alternatives, not simultaneous fire.
check('strong499',350,'f12@30 l3@60 f12@30 l3@60 f14@45 l1@15 t6@30 b3')
check('bast499',255,'f6@30 l2@60 f6@30 l2@60 f8@45 b2 t4@30')
check('cit499',185,'f6@30 f6@30 f8@45 l1@15 t4@30')
// XR11:153 and XR13:163,206–210,244,250,258
check('savage',25,'f2@30');check('duct5',30+10,'t2@20');check('kraken',30+15,'f6@30')
check('proteus506',600,'f12@45 l3@30 f12@45 l3@30 b12 t10@20')
check('charybdis',165+30+20+20,'f8@45 b2 f4@30 f4@30');check('vdrone',30,'f4@30');check('edrone',20,'f4@30')
// XR09:196–197,205
check('dragon4',270,'f12@30 t8');check('wraith4',180,'f8@30 t4');check('hunt4',45,'f3@30')
console.log('13 stock comparisons passed')
// 31 configured or named vessels without exact name matches in the raw parser. XR01:116,11:152
check('astra354',365,'f6@60 f6@60 f5@60 f5@60 b8');check('zzons',30,'f2@30 l1@30')
// XR05 examples
check('rtbrig',115,'f4@45 f4@45 l3@30');check('rtgalleon',250,'f6@45 f6@45 l2@45 l2@45 l2@60 t6@30');check('rtgcarrier',260,'b6 l2@60 t6@30');check('rtgrandbay',225,'b6 f6@60');check('rtgrand',295,'l2@45 l2@45 f8@60 f8@60 f6@60');check('rtline',350,'l2@45 l2@45 f6@45 f6@45 f4@60 f4@60 l2@60 f6@60')
// XR08:117-171. b totals include Impaler modules here.
for(const [p,b,variants] of [[300,16,{iron5:'b6',rose5:'l3@30',moon5:'t6@30',dying5:'b3'}],[230,12,{fiend5:'b4',flayed5:'l2@30',claw5:'t4@30',bleak5:'b2'}],[140,6,{scale349:'b2',burn5:'b2',mirror5:'l2@30',lotus5:'t4@30',gaze5:'b2'}],[60,2,{hook5:'b1',thorn5:'t2@30',shade5:'l1@30'}],[40,1,{fang5:'t2@30'}]])for(const [k,v] of Object.entries(variants))check(k,p+(['iron5','fiend5'].includes(k)?20:k==='burn5'?30:p===140&&k!=='mirror5'?10:0),`f${b}@30 ${v}`)
check('blade5',60,'f5@30');check('spike5',40,'f4@30')
// XR13:216-238
check('scylla',70+15+10+10+20+5,'f4@30 l2@30 f4@30 f4@30');check('prowler',70+20+10+10,'f4@30 f4@30');check('carnivore',70+25+15+10+10,'t4@20 l2@30 f4@30');check('guardian',70+10+20,'f4@30 l2@15 l2@15')
console.log('31 named and variant signatures passed')
