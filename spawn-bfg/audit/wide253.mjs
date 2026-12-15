import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {touches,arcsOf,writeMarks,critRoll,bears,gunArcs195,torpAim,launch,launchCraft,lay5,torpReady,baysReady,reload46,needsLoad46,unspent181,haul167,take4,treasureOwner,applyHits,afterDamage,settleAA,hullLoss,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
Object.assign(globalThis,{marks:new Float32Array(512),tmarks:new Float32Array(512),gpu:{writeBuffer(){}},pointer:{touch:true}})
const s={team:0,name:'test',cls:'lunar',faction:'imperial',hp:8,maxHp:8,x:0,z:0,yaw:0,base:.16,crit:{port:0,starboard:0,prow:0,dorsal:0},ups:[],weapons:a.CLASSES.lunar.weapons.map(w=>({...w}))};s.unit={ships:[s]};const t={...s,team:1,x:-1};Object.assign(g,{sel:0,ships:[s,t],log:[],phase:'shoot',auto:false,busy:false,arcs:true});let n=0

for(const cls of ['schismatic','pk102']){
 s.cls=cls;s.faction='chaos';s.weapons=a.CLASSES[cls].weapons.map(w=>({...w}));g.auto=true;g.first=1;g.turn=2
 for(const [x,z,pass] of [[-1,0,true],[1,0,true],[0,-1,true],[0,1,false]]){
 t.x=x;t.z=z;assert.equal(!a.torpAim(s,[x,z],false).why,pass);assert.equal(a.arcsOf(a.torpReady(s)).length,3)
 }
 assert(a.launch(s,[1,0],false));let sv=g.salvos.pop();assert(sv.arcs61[0].wide120);sv.x=t.x=1;sv.z=t.z=0;assert(a.touches(sv,t));sv.x=t.x=0;sv.z=t.z=1;assert(!a.touches(sv,t));console.log(cls,'LFR, rear rejection, first pass')
}
