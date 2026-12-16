import fs from 'node:fs';import assert from 'node:assert/strict'
import {reserve570,pursuit570} from '../scenarios/edges570.mjs'
import {compile} from '../scenarios/parts531.mjs'
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),queue=read('audit/missionQueue984.json'),book=read('scenarios/codes.json').scenarios,maps=read('audit/blueprintMaps991.json').sheets
const q=k=>{const id='tv-bbgm-'+k,m=maps[id],src=queue.find(s=>s.id===id);assert(!m.approved&&!src.approved);return {...book[id],id,approved:false,reviewOnly:true,sheet:m.sheet,source:m.pages,text:src.url,map:m.drawing,table:m.frame??[180,120],illustrativeTable:true}}
const esc={...q('escalating-engagement'),stated:[30,60,10],sides:{a:{points:null},d:{points:null}},agreeEqual:true,order:{first:'choice'},turns:0,reserve:{divisions:5,edges:['left','top','top','bottom','bottom','right'],friendly:30,enemy:60,firstRadius:10},objectives:[{kind:'destroy',side:'a',vp:'100%'},{kind:'destroy',side:'d',vp:'100%'}],code_rules:['agreeOnEqualPoints','drawFiveDivisions','rollFirstMarker','deployFromMarker','endPhaseEdgeChoice','arrivalFacingAndTiming','normalVP','fleetGone']}
const bait={...q('the-bait'),stated:[60,30],order:{first:'roll',deploy:['a','d']},sides:{a:{points:1000},d:{points:750}},turns:8,firstD6:['a','a','a','a','a','d'],reserve:{perTurn:30},objectives:[{kind:'destroy',side:'a',vp:'100%'},{kind:'destroy',side:'d',vp:'100%'}],code_rules:['centreFlagship','pursuersBehind','outerOrDeepSpace','reinforcementEntry','immediate25PercentAttacker','normalVP','fleetGone']}
for(const s of [esc,bait]){s.rulings=['Claude ruling R-1',s===esc?'Claude ruling R-5':'Claude ruling R-6'];s.compactDimensions=[];const r=compile(s);assert(r.hooks.length&&r.preview.includes('<svg'));fs.writeFileSync(`scenarios/data/${s.code}-${s.id}.json`,JSON.stringify(s,null,1)+'\n')}
let n=0
for(let d=1;d<=6;d++){
 const {point,edge}=reserve570(esc,d,[],[]),len=['left','right'].includes(edge)?120:180
 const groups=[[[],[]],[[],[point(60),point(180<=len?180:120)]],[[],Array.from({length:len/30+1},(_,i)=>point(i*30))],[[point(60)],[point(60)]],[[{x:90,y:60}],[point(10)]]]
 for(const [friends,enemies] of groups){const t=reserve570(esc,d,friends,enemies),dist=(j,u)=>Math.hypot(point(j).x-u.x,point(j).y-u.y),indices=Array.from({length:len+1},(_,k)=>k),near=j=>friends.some(u=>dist(j,u)<=30),ok=j=>!enemies.some(u=>dist(j,u)<60),any=indices.some(near),allBlocked=!indices.some(ok)
 for(const i of indices){assert.equal(t.legal(i),any?near(i):allBlocked?(i===0||i===len):ok(i));n++}}
}
for(const front of ['left','right'])for(let t=1;t<=8;t++){const r=pursuit570(bait,front,t);for(let x=0;x<=180;x++)for(const y of [0,1,119,120]){const dist=front==='left'?x:180-x;assert.equal(r.legal(x,y),dist===0||(y===0||y===120)&&dist<=(t-1)*30);n++}}
console.log(n,'reinforcement probes')
