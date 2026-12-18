import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const {capture,project}=await import('../chronicle.js');let n=0
for(let team of [0,1])for(let fish of [0,1])for(let range of [0,1]){
 const cls='mercury',up=[...(fish?['mercuryTorp257']:[]),...(range?['mercuryReach257']:[])],unit={ships:[cls],up},B={team,list:'bakka',units:[unit]};for(const k of up)assert(!a.upWhy(B,0,k),k);assert.equal(a.buildPts(B),255-20*fish+10*range);assert.equal(a.stores63(B,unit).includes('guided'),!!fish)
 const F={list:'bakka',units:[{name:cls,up,ships:[[cls,cls]]}]};a.musterUnit(F,team,F.units[0]);let s=g.ships.at(-1);a.placeUnit(s.unit,{spots:[{s,x:1,z:1}],yaw:0});const skin=fish?'mercuryFish257':cls;assert(s.thing[skin]);assert.equal(s.turrets,3);assert.equal(s.pts,255-20*fish+10*range);assert.equal(s.weapons.filter(w=>w.fp===4&&w.range===(range?60:45)).length,2);assert.equal(s.weapons.filter(w=>fish?w.torp===6:w.nova).length,1)
 let r={meta:[{cls:skin,maxHp:s.maxHp,team,name:cls,size:s.thing.size}],snaps:[0,1].map(turn=>({turn,who:'TURN',log:[],ships:new Float32Array([turn,0,0,s.hp,9]),blasts:[]}))};capture(r,{result:'Victory'},'Fleet Battle','Bakka');assert.equal(project(JSON.parse(JSON.stringify(r.film)),{},a.CLASSES).meta[0].cls,skin);n++
}
for(let i=0;i<216;i++){const d=[i%6+1,1+Math.floor(i/6)%6,1+Math.floor(i/36)];for(let cls of ['mercury','mars']){const dice=d.slice(0,cls==='mars'?2:3);let k=0;assert.deepEqual(a.catastrophe257(cls,()=>d[k++]),{dice,v:Math.min(12,dice.reduce((a,b)=>a+b))})}}
console.log(n,'fits to replay, 432 rolls')
