import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {teleports,canPort,portTargets,dice268,capacity75,capOf,elite,raidMod,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(const [cls,cost] of [['smstrike',145],['smbarge',440]]){const b={team:0,list:'renegades',units:[{ships:[cls],up:[]}]};assert(a.LISTS.renegades.ships.includes(cls));assert.equal(a.buildPts(b),cost);assert(a.upWhy(b,0,'csm265'));for(const k of ['term268','storm270','khorne'])assert(!a.upWhy(b,0,k),a.upWhy(b,0,k));const u={ships:[[cls,cls]],up:['term268','storm270']};a.musterUnit({...b,units:[u]},0,u);const s=g.ships.at(-1);assert.equal(s.pts,cost+25);assert(s.storm270&&s.renegade274&&a.elite(s));console.log(cls,s.pts)}
