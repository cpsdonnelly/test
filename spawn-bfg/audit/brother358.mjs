import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {hand256} from '../eligibility249.js'
g.scen='hidden';for(const team of [0,1])for(const list of ['banisher','banishergk'])for(const n of [3,4,5]){
 const h=hand256(list,a.raiders242(list,team),Array(n).fill(6));const F={list,units:[]};g.fleets=[F,F];
 const ships=h.map(e=>a.musterUnit(F,team,{name:'hunter',ships:[[e.c,'hunter']],up:e.officer357?['brother333']:[]}).ships[0]);
 assert.equal(ships.filter(s=>s.elite333).length,Number(n>3));if(n>3){assert.equal(ships[0].elite333.rerolls,1);assert.equal(ships[0].ld,9);assert.equal(ships[0].pts,195)}console.log(team,list,n,ships[0].pts)
}