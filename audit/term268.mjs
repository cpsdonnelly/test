import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {dice268,capacity75,capOf,elite,raidMod,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)for(let z=1;z<=6;z++)for(const [i,choice] of [true,false,'alt'].entries()){let dice=[x,y,z];assert.deepEqual(await a.dice268(()=>dice.shift(),()=>choice,1),[x,y,z].filter((_,j)=>i!==j).map(v=>v+1));n++}
for(const cls of ['desolator','repulsive','murder']){const B={team:0,list:'renegades',units:[{ships:[cls],up:['csm265']}]};assert.equal(!a.upWhy(B,0,'term268'),cls!=='murder');B.list='crusade13';assert(!a.upWhy(B,0,'csm265'));assert(a.upWhy(B,0,'term268'))}console.log(n,'terminator choices')
