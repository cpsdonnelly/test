import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
for(const [id,base] of [['greentide',40],['incursion',20],['gothic',0]]){g.service=id;assert.equal(a.side55(),base);for(let i=2;i<=12;i++)assert(a.name55(base+i))}
for(const k of [24,31,32]){let s={cls:'infidel',faction:'chaos',weapons:[]};const trial={options:[{s,r:{}}]};assert.equal(a.eligible34(trial,k).length,0);s.cls='murder';assert.equal(a.eligible34(trial,k).length,1)}
console.log('33 table keys, 6 capital checks');for(const k of [44,45]){let s={cls:'onslaught',faction:'orks',weapons:[],ups:[]};const trial={options:[{s,r:{}}]};assert.equal(a.eligible34(trial,k).length,0);s.cls='killkroozer';assert.equal(a.eligible34(trial,k).length,1)}console.log('4 Ork checks')
