import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {invasion455,encounter235,chanceList235,shipPts,alienCrit,circuit442,torpReady,prepareCraft,loadChoices,share411,fallen79,unitLd,local263,commandMenu,cmdOf,rollPackages100,thrustDice,PRESETS,catastrophe257,stores63,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
g.scen='chance';for(const team of [0,1]){g.atk=team;for(const [c,n] of [['flame4',500],['wild4',535],['wyrm4',520]]){
 g.ships=[];g.units=[];g.cmd=[null,null];const b=a.chanceList235(team,'craftworld');b.units[0].ships=[c];if(c==='wyrm4')b.units[1].ships=['dragon4'];assert(a.encounter235(b).roster.includes(c));assert.equal(a.invasion455(b,c),n);assert.equal(a.buildWhy(b),'');const f=a.fleetOf(b);for(const u of f.units)a.musterUnit(f,team,u);assert.equal(a.shipPts(g.ships[0]),n);console.log(team,c,n);b.adm.u=1;assert(a.buildWhy(b))}
 const b=a.chanceList235(team,'gothic');b.units[0].ships=['lunar','lunar'];assert.match(a.buildWhy(b),/500/);}
