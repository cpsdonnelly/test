import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {local263,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(const list of ['incursion','renegades','crusade13'])for(let team of [0,1])for(let k of ['champ263','champR263']){
const B={team,list,cmd:true,adm:{u:0,s:0},units:[{ships:['murder']},{ships:['murder'],up:[k]}]};assert(a.upWhy(B,0,k));assert(!a.upWhy(B,1,k),a.upWhy(B,1,k));assert(!a.upWhy(B,1,'khorne'));assert(a.upWhy(B,1,'undiv'));let s={cls:'murder',weapons:[],ld:7,hp:8,team};s.unit={ships:[s]};a.applyUps(s,[k]);assert.equal(s.ld,8);assert.equal(!!a.local263(s),k==='champR263');if(s.champ263){s.champ263.rerolls--;assert(!a.local263(s))}n++}console.log(n,'champion tests')
