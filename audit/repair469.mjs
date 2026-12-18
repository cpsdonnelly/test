import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {appeals25,aftermath,repairs23,maul5,disabled,organs464,torpStr,braceLd43,invasion455,encounter235,chanceList235,shipPts,alienCrit,circuit442,torpReady,prepareCraft,loadChoices,share411,fallen79,unitLd,local263,commandMenu,cmdOf,rollPackages100,thrustDice,PRESETS,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let cases=0
for(const list of ['dynasty','harvest'])for(let x=1;x<=6;x++)for(let y=1;y<=6;y++){
 g.service=list;g.campaignReport181='';const r={damage:4,earned:[]},R=a.records[list]={renown:11,hulls:{r},own:[0],rivals66:[6]};let plan=g.appeals=a.appeals25(R,[]);plan.p=plan.plans.findIndex(([n,m])=>n===2&&!m);assert(plan.p>=0);let dice=[x,y];a.resolve33('roll',()=>dice.shift());assert.equal(r.damage,4-Number(x>=4)-Number(y>=4));assert(!r.earned.length);assert(!g.appeals);cases++
}console.log(cases,'Necron repair appeals')
