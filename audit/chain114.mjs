import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
const dir=fs.mkdtempSync('/tmp/career-')
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{},storage:{async read(k){if(fs.existsSync(dir+'/'+k))return fs.readFileSync(dir+'/'+k)},async write(k,v){fs.writeFileSync(dir+'/'+k,v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const f=dir+'/game.mjs';fs.writeFileSync(f,src+'\nexport {G,newGame,hullTrack,hullLoss,aaShadow,aaLive,settleAA}')
const a=await import(f);a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',auto:false,atk:0,pending:new Map(),mode:1});const make=team=>({team,name:'trial',cls:'lunar',hp:8,maxHp:8,crit:{engine:1},weapons:[],x:team*3,z:0});const [x,y]=g.ships=[make(0),make(1)];
a.hullLoss(x,1);assert.equal(a.hullTrack(x),'■■■■■■■☒');a.hullLoss(y,2);a.hullLoss(x,2);assert.equal(a.hullTrack(x),'■■■■■☒☒☒');assert.equal(a.hullTrack(y),'■■■■■■☒☒');assert.equal(x.hp,8);assert.equal(y.hp,8);assert.equal(a.aaLive({ships:[x]},false).length,1);a.aaShadow(x).crit.engine++;x.crit.engine=0;await a.settleAA();assert.equal(x.crit.engine,1);assert.deepEqual([x.hp,y.hp],[5,6]);assert.equal(g.pending,null);assert.equal(a.hullTrack(x),'■■■■■□□□');g.mode=0;a.hullLoss(x,1);assert.equal(x.hp,4);assert.equal(a.hullTrack(x),'■■■■□□□□');fs.rmSync(dir,{recursive:true});console.log('shared End: 5/6; engine repair retained; standard: 4')
