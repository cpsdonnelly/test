import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {HW,HD,portal294,choices294,edge294,webShop294,defenceShop,pier291,pierBonus291,flightLimit,prepareCraft,grounded,baysReady,disabled,defenceOptions,reach,portTargets,limit282,checkReserve,stores63,torpCost,critRoll,launch,launchCraft,PRESETS,bayN,releaseTB,torpReady,thrustDice,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(const list of ['kabal5','corsair','craftworld']){
 const dark=list==='kabal5',cls=dark?'tormentor290':'haven292',F={list,team:0,total294:800};Object.assign(g,{scen:'strike',auto:false,atk:1,turn:1,portalTurn294:0,units:[],ships:[],defPts:400,strike75:{},apZone:'Primary Biosphere',fleets:[F,{list:'gothic'}]});
 const add=(c,n)=>a.musterUnit(F,0,{name:c,ships:Array.from({length:n},(_,i)=>[c,c+i])});const q=add(cls,1).ships[0];add(dark?'fang5':list==='corsair'?'hemlock':'hunt4',6);
 const opts=a.choices294(0,100);assert(opts.length&&opts.every(o=>o.n===2&&o.cost<=100));let done=false;const p=a.webShop294(0,300).then(()=>done=true);for(let i=0;i<20&&!done;i++){await Promise.resolve();if(g.prompt)g.prompt.res(true)}await p;
 const u=g.units.at(-1);assert(u.reserve&&u.portal294&&u.ships.every(s=>s.off));assert.equal(u.paid,opts[0].cost);assert.equal(u.pts,2*u.paid);{const lost=u.ships.map(s=>s.dead);const base=a.vp(1,true);u.ships.forEach(s=>s.dead=true);assert.equal(a.vp(1,true)-base,u.pts);u.ships.forEach((s,i)=>s.dead=lost[i])}assert.equal(a.choices294(0,500).length,0);
 Object.assign(q,{off:false,x:5,z:0});for(const [x,z] of [[0,3],[0,-3],[-5,0],[5,0]]){const L=a.edge294({...q,x,z},u);for(const {s,x:X,z:Z} of L.spots)assert(Math.abs((x?X*Math.sign(x):Z*Math.sign(z))+s.base-(x?a.HW:a.HD))<.001)}
 await a.portal294(0,()=>6);assert(u.reserve);g.turn++;await a.portal294(0,()=>4);await a.portal294(0,()=>6);assert(u.reserve);g.turn++;await a.portal294(0,()=>5);assert(!u.reserve&&u.ships.every(s=>s.moved&&!s.off&&!s.mimic8&&!a.grounded(s)));console.log(list,u.name,'paid',u.paid,'worth',u.pts)
}
