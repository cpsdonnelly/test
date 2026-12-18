import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {settle91,briefing375,targets91,appeals25,aftermath,repairs23,maul5,disabled,organs464,torpStr,braceLd43,invasion455,encounter235,chanceList235,shipPts,alienCrit,circuit442,torpReady,prepareCraft,loadChoices,share411,fallen79,unitLd,local263,commandMenu,cmdOf,rollPackages100,thrustDice,PRESETS,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let count=0
for(const atk of [0,1])for(const scen of ['fleet','raid'])for(const result of ['VICTORY','DEFEAT','DRAW'])for(const list of Object.keys(a.LISTS)){
 Object.assign(g,{atk,scen,result,service:list,raider91:null,second66:null,hunt314:null,target278:null});const r={own:[0],rivals66:[6],war91:{games:0},hulls:{}};g.dest=a.briefing375(r,{},null,atk).dest;assert(a.targets91(atk?r.rivals66:r.own).includes(g.dest));a.settle91(r);assert.equal(r.own.length,1+Number(result==='VICTORY'&&scen==='fleet'));assert.equal(r.rivals66.length,1+Number(result==='DEFEAT'&&scen==='fleet'));assert.equal(r.war91.games,1);count++
}console.log(count,'sandbox outcomes, defenders can advance')
