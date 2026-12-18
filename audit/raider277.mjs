import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {tour89,raid91,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const faction of ['ork','chaos','dark'])for(const result of ['VICTORY','DEFEAT','DRAW']){Object.assign(g,{scen:'raid',raider91:faction,result,majorRaid128:false,atk:1});const w={player:9,rival:31,games:0,cursor:0,raiderRenown277:{other:8}},R={war91:w,own:[0],rivals66:[6]};a.tour89(R,100,500,0);assert.equal(w.rival,31);assert.equal(w.raiderRenown277.other,8);assert(w.raiderRenown277[faction]>1);assert.deepEqual(R.rivals66,[6]);assert.equal(w.cursor,1)}console.log('9 raider campaigns')
