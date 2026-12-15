import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace('const sleep = (s) =>','const sleep = (s) => true ? (clock+=.3,Promise.resolve()) :').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {aiTurn,teleports,step385,mindOf,muster,afterDamage,finish, target384,blessings384,strike384,patrol238,raiders242,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
import {settings181} from '../controls181.js'
const tap=k=>settings181(id=>id==='layout'+k,{play(){},g});tap('play385');tap('assist385');tap('learnYes');g.auto=false
const side=(team,list,cls)=>({team,list,units:[0,1].map(i=>({name:'ship'+i,ships:[[cls,'test'+i]]}))});a.muster([side(0,'gothic','lunar'),side(1,'incursion','murder')]);assert(g.practice385);g.ships.forEach((s,i)=>Object.assign(s,{x:i%2,z:s.team?-1:1,yaw:s.team?Math.PI:0,off:false,moved:false}));g.units.forEach(u=>u.placed=true);g.phase='move';g.busy=false;globalThis.bfgBench=null;console.log('start');const p=a.step385();assert.equal(a.mindOf(0),'sharp');console.log('moving');await a.step385();await p;assert.equal(g.ships.filter(q=>q.moved).length,1);assert.equal(a.mindOf(0),'heur');await a.step385();assert.equal(g.ships.filter(q=>q.moved).length,2);console.log('two moves')
g.phase='shoot';g.ships.forEach((s,i)=>Object.assign(s,{x:i%2,z:s.team?-1:1,yaw:Math.PI/2,order:null}));await a.step385();console.log(g.log);assert.equal(g.ships.filter(q=>q.weapons.some(w=>w.fired)).length,1);console.log('one volley');
g.phase='end';g.auto=true;g.ships[0].bless384=true;g.ships[2].shields=0;await a.teleports(0);assert.equal(g.ships[0].last384,1);console.log(g.log.map(l=>l.line));
import {citations} from '../citations.js'
const slot=citations.indexOf('magician');globalThis.bfgBench=null;for(const delta of [-1,0,1]){
 const r={splitWins:true,flags:new Uint8Array(256),factions:Array(12).fill(0),wins:0,soloWins:0,duelWins:0};globalThis.having=k=>k==='ribbons'?[{player:me,ribbons:r}]:[];
 Object.assign(g,{scen:'clash',auto:false,credited:false,phase:'end',opening363:[500+delta,500],ships:[{team:0,hp:8,maxHp:8},{team:1,hp:0,maxHp:8,dead:true}]});a.finish(false);assert.equal(!!r.flags[slot],false);assert(!r.wins&&!r.flags.some(Boolean));console.log(delta,g.result,!!r.flags[slot])}
