import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {track379,climbOut,wellOf,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let n=0;for(const x of [-3,-1,1,3])for(const z of [-2,0,2])for(const turn of [1,2,5]){
 const h={x,z,base:.35},p={x:0,z:0,r:.35,well:.5,pirate326:true};Object.assign(g,{pirate326:h,apl:p,turn});const s={x:x+.8,z,base:.14,team:0,low:false};assert.equal(a.wellOf(s),p);s.x=x+1.1;assert.notEqual(a.wellOf(s),p);s.low=true;s.x=20;a.climbOut(s);assert(!s.low&&s.moved);assert(Math.abs(Math.hypot(s.x-x,s.z-z)-.52)<.0001);assert.equal(s.upT,turn+':0');n++
}console.log(n,'moving base returns')
