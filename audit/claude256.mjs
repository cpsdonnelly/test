// Read-only diagnostic, not a parity test. Only the fixtures are synthetic.
import fs from 'node:fs';import {pathToFileURL} from 'node:url';
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/c256-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {through921,inBlast,newGame,G,cmdLd,test111,disengageLd,vp,POINTS,runs61}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();const g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
function hull(team,x,ld=9){const u={team,ships:[],pts:180},s={team,x,z:0,unit:u,base:.16,cls:'lunar',pts:180,faction:'imperial',name:'ship',hp:8,maxHp:8,ups:[],upUsed:{},crit:{},bridge:false,ld,weapons:[]};u.ships.push(s);g.ships.push(s);g.units.push(u);return s}
const p=hull(0,0),q=hull(1,1.5);for(const x of [-.22,.22,.75,1.28,1.72]){g.blasts=[{x,z:0}];console.log('x, on firer, on target, shift',x,a.inBlast(p),a.inBlast(q),a.through921(p,q))}
g.blasts=[];p.ld=10;p.cls='emperor';q.ups=['slaanesh'];console.log('10 +1 Emperor -1 Slaanesh',a.cmdLd(p));console.log('cap', (await a.test111(p,'Cap',2,()=>12,false,()=>6)).ld);console.log('missile lengths',a.runs61({fresh:false}).join(','));console.log('charybdis, scylla',a.POINTS.charybdis,a.POINTS.scylla)
Object.assign(g,{scen:'blockade',atk:0});for(const dead of [0,1,2,3,4]){g.ships=Array.from({length:4},(_,i)=>({team:0,hp:+(i>=dead),maxHp:1,dead:i<dead,escaped:i>=dead,off:true,escort:true,cls:'cobra',pts:30}));g.units=[{ships:g.ships,team:0,pts:120,escort:true}];console.log('dead, vp, escaped face value',dead,a.vp(0),30*(4-dead))}
