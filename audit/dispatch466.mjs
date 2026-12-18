import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {muster91,rate66,braceLd43,invasion455,encounter235,chanceList235,shipPts,alienCrit,circuit442,torpReady,prepareCraft,loadChoices,share411,fallen79,unitLd,local263,commandMenu,cmdOf,rollPackages100,thrustDice,PRESETS,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {dispatch465} from '../orders465.js'
for(const atk of [0,1])for(const kind of [1,3])for(let i=1;i<=6;i++){
 const dice=[kind,i];g.scen=dispatch465(1,1,false,null,()=>dice.shift()).key;g.atk=atk;g.auto=false;g.phase='build';g.build={side:0,lists:[a.defaultBuild(0),a.defaultBuild(1)]};const choices=Object.keys(a.LISTS).filter(l=>a.allowed236(1,l)),bad=[];for(const id of choices){const b=a.muster91(id);if(!b||a.buildWhy(b))bad.push(id)}assert.deepEqual(bad,[]);console.log(atk,g.scen,choices.length)}
g.scen='escalation';for(const team of [0,1])for(const list of ['harvest','dynasty']){const b=a.defaultBuild(team,list,true);assert.equal(a.buildWhy(b),'');assert.equal(b.units.length,5);assert(a.buildPts(b)<=1000)}
