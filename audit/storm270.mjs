import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {prepareCraft,bayN,teleports,canPort,portTargets,dice268,capacity75,capOf,elite,raidMod,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
import {flySpeed,intercepts,interceptLoss} from '../flights.js'
for(const cls of ['devastation','styx','despoiler']){const B={team:0,list:'renegades',units:[{ships:[cls],up:[]}]};assert(a.upWhy(B,0,'storm270'));B.units[0].up.push('csm265');assert(!a.upWhy(B,0,'storm270'),a.upWhy(B,0,'storm270'));const u={ships:[[cls,cls]],up:['csm265','storm270']};a.musterUnit({...B,units:[u]},0,u);const s=g.ships.at(-1);s.off=false;assert.equal(a.bayN(s),{devastation:2,styx:3,despoiler:4}[cls]);assert.deepEqual(a.prepareCraft(s,['T']),[]);for(const k of 'FBA'){assert(intercepts(k,s));assert.equal(flySpeed(k,s),20);for(let d=1;d<=6;d++)assert.equal(!!interceptLoss({sq:[k],from:s},0,1,()=>d),d<4)}}console.log('3 carriers 54 save checks')
