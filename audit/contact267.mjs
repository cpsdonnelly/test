import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {revealEcho,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
Object.assign(g,{scen:'hidden',atk:0,waves:[],ships:[{team:1,hp:5,x:2,z:0,base:.16}],echo:[{id:1,x:0,z:0,lit:true,team:0,type:'Attack craft',tag:{}}],auto:false,turn:1});const p=a.revealEcho(false);for(let i=0;i<50;i++){await Promise.resolve();if(g.prompt)g.prompt.res(!g.prompt.title.startsWith('Wave'))}await p;console.log(g.waves.map(w=>w.sq));assert(g.waves.length>=2)
for(let atk of [0,1])for(let saved of [0,1,2,3,4,5,6])for(let cleared of [false,true]){Object.assign(g,{atk,cleared266:cleared,ships:Array.from({length:6},(_,i)=>({team:1-atk,transport:1,escaped:i<saved,dead:i>=saved&&!cleared}))});assert.equal(a.vp(1-atk)>a.vp(atk),cleared||saved>=2)}console.log('28 scores')
