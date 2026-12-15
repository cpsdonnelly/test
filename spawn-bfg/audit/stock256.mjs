import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
let bad=[],names=Object.keys(a.CLASSES)
for(const cls of names){try{const list=Object.keys(a.LISTS).find(l=>a.LISTS[l].ships.includes(cls))||'gothic',F={list,units:[{name:cls,ships:[[cls,cls]]}]};a.musterUnit(F,0,F.units[0]);let s=g.ships.at(-1);a.placeUnit(s.unit,{spots:[{s,x:0,z:2}],yaw:0});const art=s.skin79||cls;assert(s.thing[art]);assert(fs.existsSync(art+'.js'),art);let r={meta:[{cls:art,maxHp:s.maxHp,team:0,name:cls,size:s.thing.size}],snaps:[0,1].map(turn=>({turn,who:'TURN',log:[],ships:new Float32Array([turn,0,0,s.hp,9]),blasts:[]}))};capture(r,{result:'Victory'},'Fleet Battle',list);assert.equal(project(JSON.parse(JSON.stringify(r.film)),{},a.CLASSES).meta[0].cls,art);n++}catch(e){bad.push([cls,e.message])}}
console.log('staged deployment -> projection',n,names.length,bad);assert.equal(n,names.length)
