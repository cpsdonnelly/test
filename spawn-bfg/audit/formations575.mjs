import {plates575,matchup,subplots575,chanceExit575} from '../scenarios/formations575.mjs'
import {svg} from '../atlas/draw.mjs'
import {compile} from '../scenarios/parts531.mjs'
import fs from 'node:fs';import assert from 'node:assert/strict'
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),maps=read('audit/blueprintMaps991.json').sheets,book=read('scenarios/codes.json').scenarios,q=read('audit/missionQueue984.json')
let count=0;const forms=['sphere','wedge','cross'];for(let a of forms)for(let d of forms)for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)for(let v=0;v<8;v++){
 const p={die:i,fastest:20+(v&1),command:9+((v>>1)&1),escorts:(v>>2)},t={die:j,fastest:20,command:9,escorts:0};const x=matchup(a,d,[p,t]),y=matchup(d,a,[t,p]);assert.deepEqual(x.choices.map(k=>k[0]),y.choices.map(k=>k[0]));if(x.scores){const score=i+v.toString(2).replaceAll('0','').length;assert.equal(x.choiceBy,score===j?null:score>j?'a':'d');assert.deepEqual(x.scores,y.scores.reverse())}count++}
for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let vp of [0,10,20]){const t=subplots575({a:{done:i,requiresWin:1,vp},d:{done:j,requiresWin:1,vp:10}});assert.equal(t.a,i+Number(vp>10));assert.equal(t.d,j+Number(vp<10));assert.equal(t.winner,t.a===t.d?'draw':t.a>t.d?'a':'d')}
assert(!chanceExit575(3).ld&&chanceExit575(3).offTableDestroyed&&chanceExit575(4).ld&&!chanceExit575(4).offTableDestroyed)
for(const [key,drawing] of Object.entries(plates575))fs.writeFileSync(`atlas/bbgm575-${key}.svg`,svg({plate:key,drawing},`BBGM 46 / 53   ·   SET-UP ${key}   /   APPROACH ANGLES`,[]))
for(const id of ['tv-bbgm-chance-encounter','tv-bbgm-fleet-engagement']){
 const chance=id.endsWith('encounter'),p=chance?750:null,m=maps[id],row=q.find(x=>x.id===id);assert(!m.approved&&!row.approved)
 const r={...book[id],id,reviewOnly:true,approved:false,sheet:m.sheet,table:m.frame,map:m.drawing,illustrativeTable:true,source:m.pages,text:row.url,sides:{a:{points:p},d:{points:p}},agreeEqual:!chance,order:{first:'choice'},turns:chance?6:0,formations:plates575,objectives:chance?[]:['a','d'].map(side=>({side,kind:'destroy',vp:'100%'})),code_rules:['mutualTerrain','unresolvedShading','divisionOccupancy','lowestRollAlternates','higherRollChoosesTurn','normalVP','fleetGone',...(chance?['subplotTable','extraSubplots','earlyEdgeLoss']:['agreeOnEqualPoints'])],...(chance?{subplots:2,tie:'draw'}:{})};assert(compile(r).hooks.length);fs.writeFileSync(`scenarios/data/${r.code}-${id}.json`,JSON.stringify(r,null,1)+'\n')
}console.log(count,'matchups; 27 subplot states; 4 plates')
