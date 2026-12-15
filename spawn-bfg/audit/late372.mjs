import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {muster,hold372,enter372,addFreight,cargoReport,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let count=0;for(const dir of [-1,1])for(const list of Object.keys(a.LISTS)){
 a.newGame();g=a.G;Object.assign(g,{scen:'hidden',atk:1,auto:false,turn:1,runDir:dir,terrain:[],echo:[]});let b=a.patrol238(0,list);if(!b)continue;
 a.muster(a.addFreight([a.fleetOf(b),{list:'incursion',units:[]}],0,600,['1','2','3','4','5','6']));const p=a.hold372(0,dir);while(g.prompt){g.prompt.res(true);await Promise.resolve()}await p;const n=g.ships.length,k=a.enter372(false);assert(k>=n/2&&k<n,list);assert.equal(a.cargoReport(g).live,6);g.turn=2;assert.equal(a.enter372(true),n-k);assert.equal(a.enter372(true),0);assert(g.ships.every(s=>!s.off&&s.x*dir<0));count++
}console.log(count,'entry checks')
