import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {capacity75,capOf,elite,raidMod,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(const team of [0,1])for(const cls of ['murder','slaughter','devastation']){
const k='csm265',u={ships:[cls],up:[k]},B={team,list:'renegades',units:[u,{ships:[cls]}]};assert(!a.upWhy(B,0,k),a.upWhy(B,0,k));assert(!a.upWhy(B,0,'khorne'));assert(a.upWhy(B,0,'undiv'));assert(a.upWhy(B,1,k));assert(a.upWhy({...B,list:'incursion'},0,k));const base={cls,ld:6,team,weapons:[],faction:'chaos'},s={...base};a.applyUps(s,[k]);assert(s.ld>=8&&s.ld<=10);assert(a.elite(s));assert.equal(a.capOf(s),1);assert.equal(a.capacity75(s),1);assert.equal(a.raidMod(s,base),1);assert.equal(a.raidMod(base,s),-1);n++}console.log(n,'Renegade crew profiles')
