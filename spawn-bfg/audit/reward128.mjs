import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {tour89,raid91,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let tests=0;for(const majorRaid128 of [false,true])for(const scen of ['raid','blockade','convoy','rear','navigate','docks'])for(const atk of [0,1])for(const result of ['VICTORY','DEFEAT','DRAW']){Object.assign(g,{majorRaid128,scen,atk,result,ships:[],units:[]});const R={own:[0],rivals66:[1],war91:{games:0,player:10,rival:10}};const n=result==='VICTORY'?1:result==='DEFEAT'?-1:0;a.tour89(R,0,0,n);assert.equal(R.war91.player,10+n+Number(majorRaid128&&n===1));assert.equal(R.war91.rival,10-n+Number(majorRaid128&&n===-1));assert.deepEqual(R.own,[0]);assert.deepEqual(R.rivals66,[1]);tests++}console.log(tests,'raid results')
