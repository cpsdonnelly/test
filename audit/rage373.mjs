import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {rate66,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const list of ['banisher','banishergk'])for(let n=0;n<=6;n++)for(let m=0;m<=6;m++){if(!n&&!m)continue;assert.equal(a.rate66({list,units:[{ships:Array(n).fill('gknova')},{ships:Array(m).fill('sword')}]}),n>=m?3:2)}console.log('96 Banisher mixes');for(const cmd of [true,false])assert.equal(a.rate66({list:'vanguard4',cmd}),cmd?3:2)
for(const team of [0,1])for(const list of Object.keys(a.LISTS)){
 const b=a.defaultBuild(team,list,true),base=a.buildPts(b),old=a.rate66(b);b.rage373=true;const on=b.list==='hivefleet';assert.equal(a.buildPts(b)-base,on?10:0);assert.equal(a.rate66(b),on?3:old);assert.equal(a.fleetOf(b).rage373,on);b.rage373=false;assert.equal(a.buildPts(b),base)
}console.log('46 roster checks')
