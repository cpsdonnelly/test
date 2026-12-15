import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {revealEcho,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const type of ['Deadfall','Cobra'])for(let k=0;k<8;k++){
 const theta=k*Math.PI/4,x=Math.cos(theta),z=Math.sin(theta)
 Object.assign(g,{scen:'hidden',atk:0,fleets:[{list:'gothic',units:[]},{list:'incursion',units:[]}],ships:[{team:1,hp:5,x:2,z:0,base:.16}],units:[],salvos:[],echo:[{id:1,x:0,z:0,lit:true,team:0,type,U:type==='Deadfall'?null:{name:'Cobra',ships:[['cobra','One'],['cobra','Two']]},tag:{}}],auto:false,turn:1});const p=a.revealEcho(false);assert(g.prompt);g.prompt.res(false);await Promise.resolve();assert(g.dockTap);g.dockTap([x,z]);await p;assert(!g.dockTap&&!g.echo.length);const group=type==='Deadfall'?g.salvos:g.ships.slice(1);assert(group.length);for(const o of group){assert(Math.abs(-Math.sin(o.yaw)-x)<.001);assert(Math.abs(-Math.cos(o.yaw)-z)<.001)}
}console.log('16 contact orientations')