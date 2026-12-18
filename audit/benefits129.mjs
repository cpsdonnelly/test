import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const [f,list,cls] of [['marines','crusade','smstrike'],['necrons','harvest','scythe'],['tyranids','hivefleet','charybdis']])for(const n of [1,6,11,21,31,51]){const cmd={...a.promote111(f,n,list),aboard:'Test'};const U={name:'Test',ships:[[cls,'Test']]};const t=a.musterUnit({list,cmd,units:[U]},0,U).ships[0];assert.equal(t.ld,cmd.ld);if(f==='necrons')assert.equal(t.ups.includes('nightField'),n>=21);if(f==='tyranids')assert.equal(t.syn,cmd.syn);if(f==='marines')assert.equal(t.guard111,n===51?3:n>=21?2:undefined);console.log(f,n,t.ld,t.syn,t.ups,t.guard111)}
