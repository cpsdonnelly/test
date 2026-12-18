import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const ship=(team,x)=>{const u={team,ships:[],pts:200},s={tag:{},team,x,z:0,unit:u,base:.16,cls:'lunar',pts:200,faction:'imperial',name:'ship',hp:8,maxHp:8,ups:[],upUsed:{},crit:{fire:0,engine:2},bridge:false,ld:9,shields:2,weapons:[]};u.ships.push(s);g.ships.push(s);g.units.push(u);return s}
const p=ship(0,0),q=ship(1,4);g.auto=false;g.undiv=[];Object.assign(p,{faction:'orks',cmd:{ld:8},ld:8,disengage:true});assert.equal(a.boss51(p),p);const dice=[6,6,1,1,1];Math.random=()=>((dice.shift()??2)-.5)/6;let run=a.disengageTests(0);for(let i=0;i<10&&!g.prompt;i++)await Promise.resolve();console.log(g.prompt?.title);assert(g.prompt.title.includes('DISENGAGE'));g.prompt.res(true);await run;assert(p.disengaged);assert.equal(g.boss51,1);console.log('boss reroll OK');
for(const [choice,first,again] of [[false,6,1],[true,6,6],[true,1,1]]){
 g.boss51=0;Object.assign(p,{disengage:true,off:false,disengaged:false,noAct:null,solo:false,out:false});dice.length=0;dice.push(first,first,again,again,1);const r=a.disengageTests(0);for(let i=0;i<10&&!g.prompt;i++)await Promise.resolve();if(first===6){assert(g.prompt);g.prompt.res(choice)}else assert(!g.prompt);await r;assert.equal(g.boss51,Number(choice&&first===6));assert.equal(p.disengaged,first===1);if(!p.disengaged)assert.equal(p.noAct,a.turnKey());}
console.log('decline, failed reroll, first success OK')
