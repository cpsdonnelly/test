import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {teleports,canPort,portTargets,dice268,capacity75,capOf,elite,raidMod,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
const U={ships:['desolator'],up:['csm265']},B={team:0,list:'renegades',units:[U]};assert(!a.upWhy(B,0,'term268'));const pts=a.buildPts(B);U.up.push('term268');assert.equal(a.buildPts(B),pts+25);
for(const team of [0,1]){const F={team,list:team?'gothic':'renegades'},cls=team?'lunar':'desolator',u={ships:[[cls,cls]],up:team?[]:U.up,name:cls};F.units=[u];a.musterUnit(F,team,u)}
const [s,t]=g.ships;for(const q of g.ships){q.off=false;q.z=q.team*.8;q.shields=0};assert(a.canPort(s));assert(a.portTargets(s).includes(t));g.auto=false;g.pending=null;t.braceTried.add(0);let done=false;const prompts=[];const p=a.teleports(0).then(()=>done=true);for(let i=0;i<200&&!done;i++){await Promise.resolve();if(g.prompt){prompts.push(g.prompt.title);g.prompt.res(true)}}await p;console.log(prompts,t.crit);assert(prompts.some(x=>x.includes('discard')))
