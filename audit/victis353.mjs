import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {thrustDice,PRESETS,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(let team of [0,1])for(let [cls,pts,turrets] of [['victis353',330,5],['dominion',260,3],['cardinal',200,3],['endurance',115,3],['siluria',100,1]])for(let up of cls==='dominion'?[[],['tbay']]:[[]]){
 const B={team,list:'bakka',units:[{ships:[cls],up}]};assert(a.LISTS.bakka.ships.includes(cls));if(up.length)assert(!a.upWhy(B,0,'tbay'));assert.equal(a.buildPts(B),pts+40*up.length)
 const F={list:'bakka',units:[{name:cls,up,ships:[[cls,cls]]}]};a.musterUnit(F,team,F.units[0]);let s=g.ships.at(-1);a.placeUnit(s.unit,{spots:[{s,x:1,z:1}],yaw:0});assert(s.thing[cls]);assert.equal(s.turrets,turrets);assert.equal(a.thrustDice(s,[s]).length,cls==='siluria'?5:4);assert.equal(s.pts,pts+40*up.length);if(up.length)console.log(a.PRESETS(4,s));n++
}console.log(n,'Bakka profiles passed')
const b={list:'bakka',team:0,cmd:true,adm:{u:0,s:0},units:[{ships:['victis353']},{ships:['victis353']}]};assert.match(a.buildWhy(b),/unique/);const s=g.ships.find(s=>s.cls==='victis353');assert.deepEqual(s.weapons.map(w=>w.lance||w.fp||w.torp),[4,4,6,6,6]);assert.equal(s.base,.30)
