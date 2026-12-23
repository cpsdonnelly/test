import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {settle91,side91,targets91,fitted1002,migrate205,fitMines46,baseMix,torpAim,launch,launchCraft,lay5,torpReady,baysReady,reload46,needsLoad46,unspent181,haul167,take4,treasureOwner,applyHits,afterDamage,settleAA,hullLoss,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',atk:0,turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {citations} from '../citations.js'
let r={flags:new Uint8Array(256)};globalThis.having=()=>[{player:me,ribbons:r}];delete globalThis.bfgBench;const ids=new Set()
for(const id of Object.keys(a.LISTS)){
 const side=a.side91(id);if(ids.has(side))continue;ids.add(side);g.service=id;g.raider91=null;g.second66=null;g.dest=a.targets91([0])[0];g.result='VICTORY';g.scen='raid';let R={own:[0],rivals66:[g.dest],war91:{games:0}};a.settle91(R);assert.equal(R.rivals66.length,1);g.scen='fleet';R=JSON.parse(JSON.stringify(R));a.settle91(R);assert.equal(R.war91.verdict,'WON');assert(r.flags[citations.indexOf('campaign_'+side)]);console.log(id,side)
}assert.equal(ids.size,12)
for(const id of Object.keys(a.LISTS)){
 let R={own:[0],rivals66:[6],war91:{games:0}},turn=0;g.service=id;g.scen='fleet';g.result='VICTORY';r.flags.fill(0)
 while(!R.war91.verdict&&turn++<10){const targets=a.targets91(R.own);g.dest=targets.includes(6)?6:targets[0];a.settle91(R);R=JSON.parse(JSON.stringify(R))}
 assert.equal(R.war91.verdict,'WON',id);assert.equal(r.flags[citations.indexOf('campaign_'+a.side91(id))],1)
}console.log(Object.keys(a.LISTS).length,'serialized multi-system campaigns using staged victories')
