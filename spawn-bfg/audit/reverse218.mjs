import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace('=>typeof id===','=>id.units?id:typeof id===').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {SHARP,tuned193,scenarioPhase,fitted1002,migrate205,fitMines46,baseMix,torpAim,launch,launchCraft,lay5,torpReady,baysReady,reload46,needsLoad46,unspent181,haul167,take4,treasureOwner,applyHits,afterDamage,settleAA,hullLoss,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {dock} from '../docks.js';let won=0,results=[];const pilot=process.argv[2];if(pilot==='hard')Object.assign(a.SHARP,a.tuned193)
for(let seed=1;seed<=90;seed++){
 let x=seed;Math.random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296)
 globalThis.bfgMind=['heur',pilot==='normal'?'heur':'sharp'];globalThis.bfgAtk=1;globalThis.bfgBench={scen:'docks',left:1,lists:[dock.fleet(0,1),dock.fleet(1,1)],trials:[0,0]};a.newGame();a.G.atk=1;await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));assert(globalThis.bfgBench.done);const res=dock.report(a.G);if(seed===1||res.won)console.log(seed,res);results.push(res);if(res.won)won++
}console.log('docks victory found',won)

fs.writeFileSync('/tmp/reverse218'+pilot,JSON.stringify(results))
