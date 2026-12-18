import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {assets295,available295,labels34,appeals25,stationEnd295,stash33,resume33,chief80,swapLead73,transfer80,lose79,fallen79,shipPts,limit282,checkReserve,stores63,torpCost,critRoll,launch,launchCraft,PRESETS,bayN,releaseTB,torpReady,thrustDice,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(const list of ['craftworld','corsair','kabal5','crusade','gothic']){
 const R=a.records[list]={hulls:{},renown:10};g.service=list;g.ships=[];g.campaignReport181='';const b=a.assets295(R,list),spire=b.kind.endsWith('Spire');assert.equal(b.posts.length,Number(spire));assert(!a.appeals25(R,[]).plans.some(p=>p[3]));R.renown=11;
 for(const v of [4,5,6]){g.appeals=a.appeals25(R,[]);a.resolve33('next');assert(a.labels34(g.appeals)[0].includes(b.kind));a.stash33();R.pending33=JSON.parse(JSON.stringify(R.pending33));a.resume33(list);a.resolve33('go',()=>v);assert(!g.appeals);assert.equal(b.earned,v-4)}
 g.ships=[{team:0,base295:0,hp:0}];a.stationEnd295(R);assert.equal(a.available295(b).length,1+Number(spire));assert.equal(a.appeals25(R,[]).plans.some(p=>p[3]),!spire);console.log(list,g.campaignReport181)
}
