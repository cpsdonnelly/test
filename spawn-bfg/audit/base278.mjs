import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {settle91,tour89,raid91,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {findBase277,orderBase277} from '../sectorAssets267.js'
for(const scen of ['assault','purge'])for(const result of ['VICTORY','DEFEAT','DRAW']){const war91={games:2,picks:['ork'],outposts:{ork:{system:3,owner:'ork',renown:30}}},R={war91,own:[0],rivals66:[6]};assert(findBase277(war91,'ork','player',21,2,null,()=>1).includes(scen));assert(orderBase277(war91,'ork',2,scen));Object.assign(g,{scen,result,target278:'ork',raider91:'ork'});a.settle91(R);assert.equal(!!war91.outposts.ork.lost,result==='VICTORY');assert.deepEqual(R.own,[0]);assert.deepEqual(R.rivals66,[6]);assert.equal(war91.picks.length,result==='VICTORY'?0:1)}console.log('6 hidden base results')
