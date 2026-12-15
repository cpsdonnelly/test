import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {warning256,hand256} from '../eligibility249.js'
g.scen='hidden';for(const team of [0,1]){g.atk=team;let checked=0,held=[];for(const list of Object.keys(a.LISTS)){
const pool=a.raiders242(list,team),why=warning256(list,pool);let failed=0;
for(let k=0;k<7776;k++){
 const faces=Array.from({length:5},(_,i)=>1+Math.floor(k/6**i)%6),out=hand256(list,pool,faces);if(!out){failed++;continue}
 const tally={};for(const [i,e] of out.entries()){
 if(!e){assert(faces[i]<4);continue}assert(faces[i]>=4&&e.pts<=[100,150,200][faces[i]-4]);assert(a.LISTS[list].ships.includes(e.c));assert.equal(!!a.isEsc(e.c),faces[i]!==6);tally[e.c]=(tally[e.c]||0)+e.n;
 if(list==='kororvesh'||list==='merchantfleet')assert(!['orca4','warden5','messenger4'].includes(e.c));assert(e.c!=='rtconveyor')}
 if(list==='harvest')assert(!(tally.shroud>3));if(['banisher','banishergk'].includes(list))assert.equal(out.filter(q=>q?.officer357).length,Number(tally.gkstrike>3));if(['harvest','dynasty'].includes(list))assert(!(tally.dirge>12||tally.jackal>12));checked++}
 assert.equal(!!failed,!!why);if(!why)assert.equal(failed,0);if(why)held.push([list,failed])}assert.deepEqual(held,[["harvest",26],["vanguard4",4651]]);console.log({team,checked,held})}
