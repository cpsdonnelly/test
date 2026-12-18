import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {hullTrack, hullLoss, settleAA, disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const ship=(team,x)=>{const u={team,ships:[],pts:200},s={tag:{},team,x,z:0,unit:u,base:.16,cls:'lunar',pts:200,faction:'imperial',name:'ship',hp:8,maxHp:8,ups:[],upUsed:{},crit:{fire:0,engine:2},bridge:false,ld:9,shields:2,weapons:[]};u.ships.push(s);g.ships.push(s);g.units.push(u);return s}
const p=ship(0,0),q=ship(1,4);for(let mode=0;mode<4;mode++)for(let n=1;n<=3;n++){
 g.mode=mode;g.pending=mode?new Map():null;p.hp=8;a.hullLoss(p,n);assert.equal(p.hp,mode?8:8-n);assert.equal(a.hullTrack(p),'■'.repeat(8-n)+(mode?'☒':'□').repeat(n));if(mode)await a.settleAA();assert.equal(p.hp,8-n);assert.equal(a.hullTrack(p),'■'.repeat(8-n)+'□'.repeat(n))}console.log('12 damage tracks')
