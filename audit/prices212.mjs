import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {costOf,POINTS,hookLine212,fitted1002,migrate205,fitMines46,baseMix,torpAim,launch,launchCraft,lay5,torpReady,baysReady,reload46,needsLoad46,unspent181,haul167,take4,treasureOwner,applyHits,afterDamage,settleAA,hullLoss,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const out=['# All fleet list prices · 17 Dec','Base list cost, fleet increment and stats price. Excludes upgrades and special scenario overrides. Internal comparisons, not external rule confirmation.','List | Ship | price | increment | stats | hook display','---|---|---:|---:|---:|---'];let n=0,bad=0
for(const [list,L] of Object.entries(a.LISTS))for(const cls of L.ships){const u={ships:[cls]},B={list,units:[],team:0,cmd:false};try{const prior=a.buildPts(B);B.units.push(u);const cost=a.costOf(B,cls),inc=a.buildPts(B)-prior,prev=a.fitted1002(B,u,0).pts;out.push([list,cls,cost,inc,prev,a.hookLine212(cls)].join(' | '));n++;if(cost!==inc||cost!==prev||!Number.isFinite(cost)){console.log(out.at(-1));bad++}}catch(e){console.log('failed',cls,e.message);bad++}}
assert(!('snake' in a.SCENS||'conquest' in a.SCENS));console.log(n,bad);fs.writeFileSync('audit/prices212.md',out.join('\n'))
assert.equal(bad,0);console.log('scenario count',Object.keys(a.SCENS).length)
for(const id of ['custodian','explorer4','trader62','emissary'])assert(a.hookLine212(id).includes('hooks'))
