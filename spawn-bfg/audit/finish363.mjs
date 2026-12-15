import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {finish,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {citations} from '../citations.js'
const slot=citations.indexOf('magician');globalThis.bfgBench=null;for(const delta of [-1,0,1]){
 const r={splitWins:true,flags:new Uint8Array(256),factions:Array(12).fill(0),wins:0,soloWins:0,duelWins:0};globalThis.having=k=>k==='ribbons'?[{player:me,ribbons:r}]:[];
 Object.assign(g,{scen:'clash',auto:false,credited:false,phase:'end',opening363:[500+delta,500],ships:[{team:0,hp:8,maxHp:8},{team:1,hp:0,maxHp:8,dead:true}]});a.finish(false);assert.equal(!!r.flags[slot],delta<=0);console.log(delta,g.result,!!r.flags[slot])}
