import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
const dir=fs.mkdtempSync('/tmp/career-')
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{},storage:{async read(k){if(fs.existsSync(dir+'/'+k))return fs.readFileSync(dir+'/'+k)},async write(k,v){fs.writeFileSync(dir+'/'+k,v)}}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const f=dir+'/game.mjs';fs.writeFileSync(f,src+'\nexport {G,newGame,vp,chief80,promote111}')
const a=await import(f);a.newGame();const g=a.G;Object.assign(g,{scen:'blockade',auto:false,atk:0});let cases=0;
for(let n=2;n<=6;n++)for(let dead=0;dead<=n;dead++)for(let through=0;through<=n-dead;through++){
 g.ships=Array.from({length:n},(_,j)=>({team:0,hp:j<dead?0:1,maxHp:1,pts:120/n,dead:j<dead,escaped:j>=dead&&j<dead+through,off:j<dead+through}));g.units=[{ships:g.ships,team:0,pts:120,escort:true}];assert.equal(a.vp(0),dead*2>=n?Math.floor(30*through/n):120*through/n);cases++}
for(const fac of ['eldar','darkeldar','orks','imperial','mechanicus','chaos','inquisition','necrons','marines','rogue','tau','tyranids'])for(const [tier,r] of [5,6,11,21,31,51].entries()){const c=a.promote111(fac,r,'');assert.equal(c.pts,0);assert.equal(c.tier,tier);const ship={ld:9,cmd:c,ups:[]};const code=src.slice(src.indexOf('if(s.cmd.career){if(!s.cmd.ld)'),src.indexOf('else if(s.shadow5)s.cmd.ld=Math.min(10,s.ld+2);'));new Function('s','hasUp',code)(ship,()=>false);assert(c.ld>=7&&c.ld<=10);assert.equal(a.chief80({faction:fac,crew80:9},c),['eldar','darkeldar','orks'].includes(fac)?Math.min(10,9+c.add):c.ld)}
fs.rmSync(dir,{recursive:true});console.log(cases,'Blockade combinations, 72 promotion checks')
