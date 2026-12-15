import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {maul5,disabled,organs464,torpStr,braceLd43,invasion455,encounter235,chanceList235,shipPts,alienCrit,circuit442,torpReady,prepareCraft,loadChoices,share411,fallen79,unitLd,local263,commandMenu,cmdOf,rollPackages100,thrustDice,PRESETS,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {genes253} from '../fittings253.js'
import {capture,project} from '../chronicle.js'
let n=0
for(const team of [0,1])for(const c of ['guardian','carnivore']){
 const jaw=c==='carnivore'
 for(const p of (jaw?['','claws5','feedC57']:['','ga467','gg467']))for(const t of (jaw?['','ad467','pd467','at467','pt467','dt467']:['','gp467','ctube57'])){
 g.ships=[];g.units=[];g.cmd=[null,null];const up=[p,t].filter(Boolean),b={team,list:'hivefleet',cmd:false,units:[{ships:[c],up},{ships:['charybdis']},{ships:Array(9).fill('edrone')}]};assert.equal(a.buildWhy(b),'',up.join());const f=a.fleetOf(b),q=a.musterUnit(f,team,f.units[0]),s=q.ships[0];a.placeUnit(q,{spots:[{s,x:0,z:0}],yaw:0});const w=s.weapons
 assert.equal(s.pts,jaw?130+(p==='claws5'?-5:p?-10:0)+(['ad467','pd467'].includes(t)?5:['at467','pt467'].includes(t)?-5:0):100+(t==='ctube57'?5:0));assert.equal(w.filter(x=>x.torp).length,Number(jaw&&!p)+Number(t==='ctube57'||t.includes('d')))
 if(jaw){assert.equal(s.claws5,p==='claws5'?4:2);assert.equal(s.tendrils5||0,Number(p==='feedC57')+Number(t.includes('t')));let rolls=0;const enemy={...s,team:1-team,armor:6};await a.maul5(s,enemy,()=>{rolls++;return 1});await a.maul5(s,enemy,()=>{rolls++;return 1});assert.equal(rolls,s.claws5+(s.tendrils5||0));for(const i of [5,6]){s.crit={};a.alienCrit(s,i);assert(s.crit[i===5?'prow':'thorax']);rolls=0;s.maulTurn=null;await a.maul5(s,enemy,()=>{rolls++;return 1});assert.equal(rolls,i===5?Number(t.includes('t')):s.claws5+Number(p==='feedC57'));for(const w of s.weapons)assert.equal(!!a.disabled(s,w),i===5?w.mount==='prow':w.mount!=='prow')}}
 else if(p==='gg467'){assert.equal(w.find(x=>x.bays).bays,2);assert(!a.upWhy(b,0,'phage46'));up.push('phage46');assert.equal(a.buildPts(b)-a.buildPts({...b,units:b.units.map((u,i)=>i?u:{...u,up:up.slice(0,-1)})}),10)}else assert.equal(w.filter(x=>x.arc==='left'||x.arc==='right').length,2)
 const r={meta:[{cls:c,genes253:s.genes253||undefined,maxHp:s.maxHp,team,name:c,size:s.thing.size}],snaps:[0,1].map(turn=>({turn,who:'TURN',log:[],ships:new Float32Array([turn,0,0,s.hp,9]),blasts:[]}))};capture(r,{result:'Victory'},'Fleet Battle',f.list);assert.equal(project(JSON.parse(JSON.stringify(r.film)),{},a.CLASSES).meta[0].genes253||0,s.genes253||0);n++
 }}console.log(n,'deployments')
