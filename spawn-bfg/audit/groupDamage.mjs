// Reconstruct both Standard seats from the same orders. Use the actual Gothic
// roster from the six-group muster test. No dice, profiles or HP are mocked.
import {loadGame} from './loadgame.mjs'
import {writeGroup,groupPick} from '../orderGroups.js'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const a=await loadGame(['G','newGame','sharedCheck','buildPts','fit1328','fleetOf','CLASSES','LISTS','commandMenu','chief80','POINTS','SIZES','buildWhy','arcOf','bearing','arcsOf','gunDice','marine127','kindOf'])
a.newGame();a.G.scen='fleet';globalThis.time={now:20}
const h={classes:a.CLASSES,lists:a.LISTS,sizes:a.SIZES,commandMenu:a.commandMenu,chief1328:a.chief80,points:a.POINTS,sharedCheck:a.sharedCheck,buildPts:a.buildPts,fit1328:a.fit1328,fleet:a.fleetOf,arc:a.arcOf,bearing:a.bearing,arcs:a.arcsOf,dice:a.gunDice,play(){},marine127:a.marine127,quota:b=>{const n={cls:{},cr:0,lc:0,bc:0,hc:0,gc:0,bb:0,esc:0};for(const u of b.units)for(const c of u.ships){n[a.kindOf(c)]++;n.cls[c]=(n.cls[c]||0)+1}return a.LISTS[b.list].rule(n,1000,b)}}
const src=fs.readFileSync('online.js','utf8').replace(/^import .*?chronicle.*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
const d=fs.mkdtempSync('/tmp/groupdamage-')
fs.writeFileSync(d+'/a.mjs',src+`\nexport function pairedStart(books,side,h){seat=books[side];turn=0;const b=make(...books,h);return b} export function phase(b,h){resolve(h,b);turn++}`)
const {pairedStart,phase}=await import(d+'/a.mjs');fs.rmSync(d,{recursive:true})
const formation=[1,0,0,0,6,1,2,0,1,4,0,1,4,0,3,12,12,12,0,3,12,12,12,0,3,12,12,12,0]
function run(side,salt){const books=[101,salt].map((n,i)=>{const online={list:1,fit:[255,...Array(10).fill(0)],formation:[...formation],rules391:5,untimed:true,count:6,salt:n,foe:i?101:salt,orders:new Uint16Array(100),limit1407:10,groups:[],sweep208:new Uint16Array(70)};for(const k of [0,12])online.orders.fill(3,k,k+6);for(const k of [6,18])online.orders.fill(192,k,k+6);for(const k of [6,18])writeGroup(online,k+5,groupPick(5),0,1);return {online,player:{name:'seat'+i}}})
 const B=pairedStart(books,side,h),g=B.units[1][5],shots=[]
 for(let k=0;k<6;k++){B.shots=[];const before=g.map(s=>s.hp);phase(B,h);shots.push({k,before,hp:g.map(s=>s.hp),score:[...B.score],log:B.log,fire:B.shots.filter(q=>q.t?.j===5&&q.t.team===1).map(q=>[q.s.j,Math.round(10*Math.hypot(q.s.x-q.t.x,q.s.z-q.t.z))])})}
 return shots}
let n=0;for(let salt=102;salt<142;salt++){const a=run(0,salt);assert.deepEqual(run(1,salt),a);const hit=a.find(r=>r.fire.some(q=>q[0]===5)&&r.before.some((v,i)=>v>r.hp[i]));if(hit&&!n++)console.log({salt,hit},JSON.stringify(hit))}assert(n);console.log(n,'matched group 6 damage cases / 40')
