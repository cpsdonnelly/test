import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const [cls,cost] of [['nova',45],['hunter',40],['gladius',40]]){
 const b=a.defaultBuild(0,'armageddon',true),i=b.units.findIndex(u=>u.ships.includes('sword'));b.units[i].ships=[cls,cls];assert.equal(a.buildPts(b),895+2*cost);assert(!a.buildWhy(b),a.buildWhy(b));assert(a.buildWhy({...b,adm:{u:i,s:0}}));const f=a.fleetOf(b);a.musterUnit(f,0,f.units[i]);const t=g.ships.at(-1);assert.equal(t.faction,'marines');assert(t.ld>=8&&t.ld<=10);assert(t.ally66);assert(!a.rerollOK(0,t));g.cmd[0]={ship:{team:0,hp:8},rerolls:2};assert(!a.rerollOK(0,t));const wrong=structuredClone(b);wrong.units[i].ships.push("sword");assert(a.buildWhy(wrong));assert(!a.reservePool({...b,list:"gothic"}).includes(cls));console.log(cls,t.ld)}
