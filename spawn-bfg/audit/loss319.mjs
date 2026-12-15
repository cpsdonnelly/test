import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {dock297,assets295,available295,labels34,appeals25,stationEnd295,stash33,resume33,chief80,swapLead73,transfer80,lose79,fallen79,shipPts,limit282,checkReserve,stores63,torpCost,critRoll,launch,launchCraft,PRESETS,bayN,releaseTB,torpReady,thrustDice,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const list of ['gothic','crusade','corsair','craftworld','kabal5'])for(const lost of [true,false])for(const [renown,income] of [[5,3],[6,3],[11,4],[21,5],[31,6],[51,12]]){
 const R={turn:1,hulls:{},own:[],renown};g.service=list;g.result='DRAW';const b=a.assets295(R,list);if(!b.posts.length)b.posts.push({kind:b.kind});g.ships=[{team:0,hp:lost?0:5,base295:0}];a.stationEnd295(R);assert.equal(a.docks23(R),lost?0:income)}console.log('60 survival income cases')
