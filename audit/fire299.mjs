import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {fire,reach,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(const list of ['crusade13','renegades'])for(const cls of ['retaliator','nephilim','executor','desecrator','relictor','hecate'])for(const side of [-1,1]){
 a.newGame();g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,actor:0,phase:'shoot',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null],failed:[false,false]});
 function mk(c,team,x){let u=a.musterUnit({list:team?'gothic':list},team,{name:c,ships:[[c,c]],up:!team&&['retaliator','nephilim','executor'].includes(c)?['fish280']:[]});let s=u.ships[0];a.placeUnit(u,{spots:[{s,x,z:0}],yaw:0});return s}
 const s=mk(cls,0,0),t=mk('emperor',1,side*2.5);assert(s.weapons.some(w=>a.reach(s,w,t)),cls);await a.fire(s,t);assert(s.weapons.some(w=>w.fired),cls);n++
}console.log(n,'broadside combats')
