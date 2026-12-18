import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace("await sleep(0);\n    const goalNow", "clock+=globalThis.delta; if(++globalThis.frames>500) throw Error('timeout');\n    const goalNow").replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {moveWave,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let count=0; Math.random=()=>.99;g.actor=0;g.auto=false
for(const delta of [1/60,.25,2,1/30,1/12,1/7])for(const type of ['blast','mine','patrol'])for(const x of [.11,.37,.83,1.13,1.31,1.67,1.71,1.99])for(const eps of [-.00001,0,.00001]){
Object.assign(globalThis,{delta,frames:0});const from={team:0,faction:'imperial',cls:'mars',ups:[],weapons:[]},w={x:0,z:0,sq:['F'],saved:[false],parts:[{}],from,team:0,goal:{x:2,z:0}},o={x,z:({blast:.12,mine:.2,patrol:.221})[type]+eps,team:1,base:.16,hp:8,maxHp:8,cls:'mars',ups:[],faction:'imperial'};g.waves=[w];g.blasts=[];g.ships=[];g.mines=[];if(type==='blast')g.blasts.push(o);if(type==='mine')g.mines.push(o);if(type==='patrol')g.waves.push({...w,cap:o,sq:['F'],team:1,from:o,parts:[{}],saved:[false]});await a.moveWave(w,true);assert.ok(globalThis.frames>0);assert.equal(w.sq.length,eps>0?1:0,JSON.stringify({delta,type,x,eps,end:w.x}));count++}
console.log(count,'contact cases')
