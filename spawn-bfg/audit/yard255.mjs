import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {price46,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
import {base253} from '../fittings253.js'
import {draw253} from '../fittings253.js'
import {hulls255,decode255,valid255} from '../fittings253.js'
for(const [i,cls] of hulls255.entries())for(const [up,tk,yard,expected] of i<3?[[[], 'tube',null,1],[['zzP70'],null,null,2],...(i===1?[[[],'double',null,3],[['zzS70'],'tube',null,4]]:[])]:[[[],null,[0,1,0,0,3,4,0,0]],...(i===3?[[['rtfish','rtbay']],[['rtguns']],[['rtfish']]]:[])]){
 const unit={up,tk,yard,name:cls,ships:[[cls,cls]]},F={list:i<3?'greentide':'expedition',units:[unit]};a.musterUnit(F,0,unit);const s=g.ships.at(-1);a.placeUnit(s.unit,{spots:[{s,x:0,z:2}],yaw:0});const fit255=s.fit255;assert(valid255(cls,fit255));assert.deepEqual(s.thing.yardFit255,{kind:i,fit:fit255});if(expected)assert.equal(fit255,expected);if(yard)assert.deepEqual(decode255(fit255),yard);if(expected===2){const u={ships:[cls],up:[]};assert.equal(a.upWhy({team:0,list:F.list,units:[u]},0,'zzP70'),'');assert.equal(s.pts,[120,160,180][i]);assert.equal(a.price46(u,'zzP70'),i?5:10);assert(s.weapons.some(w=>w.zz70))}
 let r={meta:[{cls,fit255,maxHp:s.maxHp,team:0,name:cls,size:s.thing.size}],snaps:[0,1].map(turn=>({turn,who:'TURN',log:[],ships:new Float32Array([turn,0,0,s.hp,9]),blasts:[]}))};capture(r,{result:'Victory'},'Fleet Battle',F.list);const m=project(JSON.parse(JSON.stringify(r.film)),{},a.CLASSES).meta[0];assert.deepEqual(draw253(m.cls,null,m.fit255).yardFit255,s.thing.yardFit255);n++
}console.log(n,'yard deployments and replay projections')
