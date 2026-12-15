import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
let count=0;for(const team of [0,1])for(const cls of ['emperor','retribution','apocalypse','oberon','victory']){
 const b={team,list:'banisher',cmd:true,adm:{u:0,s:0},units:[cls,'inqcruiser','gkstrike','gkstrike'].map(c=>({ships:[c]}))};assert(a.LISTS.banisher.ships.includes(cls));assert.equal(a.buildPts(b),cls==='emperor'||cls==='apocalypse'?1020:1010);b.units[1]={ships:['gkstrike']};b.units.push({ships:cls==='emperor'||cls==='apocalypse'?['cobra','sword']:['cobra','gknova']});assert.equal(a.buildPts(b),1000);assert.equal(a.buildWhy(b),'');const f=a.fleetOf(b);g.units=[];g.ships=[];g.cmd=[null,null];a.musterUnit(f,team,f.units[0]);assert.equal(g.ships[0].faction,'inquisition');b.adm.u=1;assert(a.buildWhy(b));count++
}console.log(count,'Banisher battleship checks')
