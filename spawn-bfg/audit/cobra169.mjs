import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {haul167,take4,treasureOwner,applyHits,afterDamage,settleAA,hullLoss,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let tests=0
for(let n=2;n<=6;n++)for(const fit of [false,true])for(const order of [false,true]){
 const b=a.defaultBuild(0,'gothic');const u=b.units[4];u.ships=Array(n).fill('cobra');u.ships[0]='sword';assert(a.upWhy(b,4,'array83'));u.ships[0]='cobra';assert.equal(a.upWhy(b,4,'array83'),'');if(fit)u.up=['array83'];const f=a.fleetOf(b);g.ships=[];g.units=[];const team=a.musterUnit(f,0,f.units[4]);const foe=a.musterUnit(f,1,f.units[2]).ships[0];foe.off=false;foe.order=order?'lock':null;for(const s of team.ships){s.ld=6;s.off=false;assert.equal(s.pts,30);assert.equal(s.weapons.some(w=>w.fp),!fit);assert(s.weapons.some(w=>w.torp===2))}for(const s of team.ships){assert.equal(a.cmdLd(s),6+(order?fit?2:1:0));tests++}}
console.log(tests,'Cobra fittings and leadership')
