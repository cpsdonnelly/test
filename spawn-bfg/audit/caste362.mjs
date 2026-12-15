import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {rollPackages100,commandMenu,pride354,unitLd,local263,chief80,swapLead73,transfer80,lose79,fallen79,shipPts,limit282,checkReserve,stores63,torpCost,critRoll,launch,launchCraft,PRESETS,bayN,releaseTB,torpReady,thrustDice,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const team of [0,1])for(const list of ['kororvesh','merchantfleet']){
 const b={list,team,cmd:true,adm:{u:0,s:0},units:[{ships:['custodian'],up:['searle356']},{ships:['protector']},{ships:['protector']},{ships:['warden5','warden5']}]};let count=0
 for(const [rank,c] of a.commandMenu(b).entries())if(c.mesme356){g.cmd=[null,null];g.units=[];g.ships=[];b.rank=rank;assert.equal(a.buildWhy(b),'');assert.equal(a.buildPts(b),930+25*count);const f=a.fleetOf(b),s=a.musterUnit(f,team,f.units[0]).ships[0];assert.equal(s.cmd.rerolls,2+count);assert.equal(a.shipPts(s),510+25*count);assert(s.ups.includes('ace'));count++}assert.equal(count,3);console.log(list,team,count)
}