import fs from 'node:fs'
import {compile} from '../scenarios/parts531.mjs'
import assert from 'node:assert/strict'
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),queue=read('audit/missionQueue984.json'),book=read('scenarios/codes.json').scenarios,maps=read('audit/blueprintMaps991.json').sheets
for(const id of ['tv-bbgm-convoy','tv-bbgm-blockade-run','tv-bbgm-raiders']){
 const q=queue.find(z=>z.id===id),m=maps[id],b=book[id];assert.equal(q.approved,false);assert.equal(m.approved,false)
 const r={...b,id,approved:false,reviewOnly:true,source:m.pages,text:q.url,sheet:m.sheet,table:m.frame,illustrativeTable:true,map:m.drawing,terrain:'roll',... (m.sheet===193?{
  stated:[20,30],sides:{a:{points:750},d:{points:1000}},order:{deploy:['d','a'],first:'a'},turns:8,
  objectives:[],outcome:{side:'a',type:'transport',count:'maskedCargo'},special:['alert:d:-1Ld:d6'],
  transport:{rolls:3,escort:[['ordinary','ordinary','ordinary'],['armed','armed','armed'],['ordinary','ordinary','q'],['armed','armed','q']],capital:['heavy','fuel','repair','high'],ork:['ordinary','landa'],tau:['tau','merchant'],eldar:6,decoyOn:5,real:{ordinary:1,armed:1,heavy:2,fuel:2,repair:2,high:4,landa:2,tau:1,merchant:2,eldar:1,q:0,decoy:0},disguise:{q:1,decoy:2}},
  code_rules:['attackerEntryEdge','commonFacingAndSeparation','tauHooksException','hideUntilFire','fleetDisengaged']
 }:m.sheet===187?{
  stated:[45],sides:{a:{points:750},d:{points:300}},order:{deploy:['a','d'],first:'d'},turns:0,
  objectives:[{side:'d',kind:'exit',edge:'opposite',units:'transport',vp:1}],outcome:{side:'d',edge:'opposite',type:'transport',count:'ships',bands:[{min:0,winner:'a',grade:'full'},{min:1,winner:'a',grade:'marginal'},{min:2,winner:'d',grade:'marginal'},{min:3,winner:'d',grade:'full'}]},
  convoy:{squadrons:2,shipsPerSquadron:3,leadership:6,eldarTauLeadership:7,clearance:45,lastTurn:2},
  contactsRule:{spacing:30,margin:30,trigger:30,voluntary:1,onOrders:2},
  code_rules:['randomAttackerHandAndFallback','stackWhenFull','entryRollAndLostInWarp','revealAfterMovement','ordnanceFromFleetList','endOnLastTransport']
 }:{stated:[15,60],sides:{a:{points:750},d:{points:1000}},order:{deploy:['d','a'],first:'choice'},turns:8,
 objectives:[{side:'a',kind:'exit',edge:'top',vp:'50%',crippledVP:'25%'}],
 code_rules:['rollThirdPerSquadron','normalVPAndDisengagement','fleetGone','outerOrDeepSpace']})}
 r.rulings=['Claude ruling R-1'];r.compactDimensions=({185:[60,15],187:[45],193:[30]})[m.sheet];const c=compile(r);assert(c.hooks.length);fs.writeFileSync(`scenarios/data/${b.code}-${id}.json`,JSON.stringify(r,null,1)+'\n')
}
