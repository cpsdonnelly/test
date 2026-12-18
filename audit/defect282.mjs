import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {limit282,checkReserve,stores63,torpCost,critRoll,launch,launchCraft,PRESETS,bayN,releaseTB,torpReady,thrustDice,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
function muster(cls,up=[],team=0){const U={ships:[[cls,cls]],up};a.musterUnit({team,list:'renegades',units:[U]},team,U);const s=g.ships.at(-1);a.placeUnit(s.unit,{spots:[{s,x:0,z:team?-1:1}],yaw:0});return s}
const pool=a.reservePool({list:'renegades'});console.log(pool);for(const c of ['mars','dictator','nova','gladius','hunter','emperor','dauntless'])assert(!pool.includes(c));assert(pool.includes('lunar'));for(const cap of [749,750,999,1000,1499,1500,2000])for(let i=0;i<=3;i++)for(let j=0;j<=13;j++){const all=[...Array(i).fill('lunar'),...Array(j).fill('sword'),'murder'];assert.equal(!a.limit282(all,cap),Math.max(i,Math.ceil(j/6))*750<=cap);n++}
const old=Math.random;Math.random=()=>0;for(const c of pool){const s=muster(c);if(['bast499','cit499'].includes(c)){assert.equal(s.faction,'demiurg');continue}assert.equal(s.faction,'chaos');assert.equal(s.ld,s.escort?6:5);assert(s.boardTorp)}Math.random=old;console.log(n,'thresholds')
