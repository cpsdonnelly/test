import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {tour89,raid91,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let n=0;for(const scen of ['raid','blockade','convoy','rear','navigate','docks'])for(const majorRaid128 of [true,false])for(const result of ['VICTORY','DEFEAT','DRAW'])for(const atk of [0,1]){Object.assign(g,{scen,result,majorRaid128,atk});const w={player:10,rival:10,games:0};a.tour89({war91:w,own:[0],rivals66:[6]},0,0,result==='VICTORY'?1:result==='DEFEAT'?-1:0);let v=majorRaid128?2:1;assert.equal(w.player,10+(result==='VICTORY'?v:result==='DEFEAT'?-1:0));assert.equal(w.rival,10+(result==='DEFEAT'?v:result==='VICTORY'?-1:0));n++}console.log(n,'staged raid renown checks')
