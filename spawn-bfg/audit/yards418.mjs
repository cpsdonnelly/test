import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {ldNow,scars23,hurt,withdraw24,return24,raidDocks287,repairs23,chief80,swapLead73,transfer80,lose79,fallen79,shipPts,limit282,checkReserve,stores63,torpCost,critRoll,launch,launchCraft,PRESETS,bayN,releaseTB,torpReady,thrustDice,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
g.service='gothic';let tests=0
for(const [tier,renown] of [1,6,11,21,31,51].entries())for(let d=1;d<=6;d++)for(let i=0;i<7;i++)for(const [grade,v] of Object.entries({Forge:[3,3,4,5,6,12][tier],Hive:[3,3,4,5,6,12][tier],Agri:[1,1,1,2,2,3][tier],Mining:[2,2,2,2,3,4][tier],Penal:tier?Math.max(1,d-5+tier):1,Civilised:tier+1,Uninhabited:1})){assert.equal(a.docks23({renown,own:[i],grades61:{[i]:grade}},()=>d),v);tests++}console.log(tests)