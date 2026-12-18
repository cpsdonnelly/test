import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {briefing375,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let checks=0;for(const atk of [0,1])for(const goal of [1,2,4,5])for(const cut11 of [0,90])for(const barren of [true,false]){
 const R={own:[0,1],rivals66:[6],war91:{bases:{ork:3}},cut11,grades61:Array(7).fill(barren?'Uninhabited':'Agri')};const b={goal};let r=a.briefing375(R,b,null,atk);assert.equal(r.dest,atk?4:2);assert.deepEqual(r.cuts,[10+(barren&&atk?100:0),cut11+(barren&&!atk?100:0)]);r=a.briefing375(R,b,'ork',atk);assert.equal(r.dest,3);assert.equal(r.cuts[0]+r.cuts[1],cut11+(barren?100:0));checks+=2
}console.log(checks,'supply checks')
