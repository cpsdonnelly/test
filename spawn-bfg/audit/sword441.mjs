import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {bears,torpReady,prepareCraft,loadChoices,share411,fallen79,unitLd,local263,commandMenu,cmdOf,rollPackages100,thrustDice,PRESETS,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {yard253,base253} from '../fittings253.js'
for(const team of [0,1]){g.ships=[];g.units=[];const b={team,list:'craftworld',cmd:false,units:[{ships:['hunt4','hunt4']},{ships:['eldanesh4']}]};assert.equal(a.buildWhy(b),'');assert.equal(a.buildPts(b),170);const f=a.fleetOf(b),s=a.musterUnit(f,team,f.units[1]).ships[0];assert.equal(s.hp,1);assert.equal(s.weapons[0].range,45);b.units.push(b.units[1]);assert(a.buildWhy(b));b.units.pop();b.units[1].ships.push('hunt4');assert(a.buildWhy(b));console.log(team,'solo only')}
for(const s of g.ships.filter(s=>s.cls==='eldanesh4')){a.placeUnit(s.unit,{spots:[{s,x:0,z:0}],yaw:0});for(const w of s.weapons)for(const [x,z,ok] of [[0,-4,true],[0,-5,false],[3,0,false],[0,3,false]])assert.equal(!!a.bears(s,w,{x,z,team:1-s.team,base:.16}),ok)}
