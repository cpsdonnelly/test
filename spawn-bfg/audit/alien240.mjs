import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {wings240,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
g.scen='alien135';let n=0;const fac=l=>a.LISTS[l].fac||(a.LISTS[l].side?'chaos':'imperial');for(g.atk of [0,1]){for(let t of [0,1])assert.equal(a.buildWhy(a.defaultBuild(t)),'');for(let list in a.LISTS){let b={list,team:1-g.atk},pool=a.wings240(b);assert.equal(!!pool.length,!['harvest','dynasty','hivefleet','vanguard4','gestating','banisher','banishergk'].includes(list));for(let q of pool){assert.notEqual(fac(q.list),fac(list));assert(a.buildPts(q)<=250);assert.equal(a.buildWhy(q),'');n++}}}console.log(n,'allies')
