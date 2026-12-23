import {marine127,secondment} from '../musterRules.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {commandMenu,kindOf,POINTS,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
g.auto=false
const source=fs.readFileSync('online.js','utf8'),mine=await import('../mineFits.js');const {options,roster,pools,encode,unpack,inspect}=Function('allowed46','fee46','limit46',source.slice(source.indexOf('const options'),source.indexOf('let edit=null'))+';return {options,roster,pools,encode,unpack,inspect}')(mine.allowed46,mine.fee46,mine.limit46)
const {kindOf,LISTS,POINTS}=a;const h={marine127,secondment:(b,m)=>secondment(b,m,c=>!!a.CLASSES[c].escort,()=>false),commandMenu:a.commandMenu,classes:a.CLASSES,points:POINTS,quota:B=>{const n={cls:{},cr:0,lc:0,bc:0,hc:0,gc:0,bb:0,esc:0};for(const u of B.units)for(const c of u.ships){n[kindOf(c)]++;n.cls[c]=(n.cls[c]||0)+1}return LISTS[B.list].rule(n,1000,B)}};let checked=0,legal=0
for(let id=1;id<=options.length;id++){
const base=roster(0,id);console.log(id,inspect(h,base));for(const rank of [0,1])for(let j=0;j<5;j++)for(const cls of pools[base.list])for(const up of [[],['mineSwap']]){
 const B=roster(0,id);B.rank=rank;B.units[j]={ships:[cls],up};checked++;if(inspect(h,B).error)continue;const fit=encode(B);const copy=unpack(h,{list:id,fit},1);assert(copy);assert.deepEqual(encode(copy),fit);assert.equal(inspect(h,copy).total,1000);legal++}}
console.log({checked,legal})
let one=0;for(let id=1;id<=options.length;id++){const b=roster(0,id);for(const c of pools[b.list].filter(x=>h.classes[x].escort))for(const rank of [0,1])for(const capital of pools[b.list].filter(x=>!h.classes[x].escort)){b.rank=rank;b.units[4]={ships:[c],up:[]};b.units[0]={ships:[capital],up:[]};if(!inspect(h,b).error){if(!one)console.log('single accepted',id,c,capital,rank);one++}}}console.log('singles',one)
for(let id=1;id<=5;id++){
const B=roster(0,id),caps=pools[B.list].filter(x=>!h.classes[x].escort),esc=pools[B.list].filter(x=>h.classes[x].escort);let single=0,valid=0
function visit(j,from,total){if(j===4){for(const e of esc)for(const n of [1,2,6])for(const rank of [0,1]){if(total+n*POINTS[e]+50+rank*25!==1000)continue;B.rank=rank;B.units[4]={ships:Array(n).fill(e),up:[]};if(inspect(h,B).error)continue;if(n===1){if(!single)console.log('solo',B.list,B.units.map(u=>u.ships[0]),rank);single++}else{valid++;assert(unpack(h,{list:id,fit:encode(B)},1))}}return}for(let z=from;z<caps.length;z++){const c=caps[z];B.units[j]={ships:[c],up:[]};visit(j+1,z,total+POINTS[c])}}
visit(0,0,0);assert.equal(single,0);console.log(B.list,{single,valid})}
for(const id of [1,3,4])for(const c of ['firestorm','sword']){
 const B=roster(0,id);B.rank=1;B.units=['mars','dictator','dictator','dictator',c].map(x=>({ships:[x],up:[]}));const o={list:id,fit:encode(B),foe:0};assert(!unpack(h,o,0));assert(!unpack(h,o,0,true));o.foe=77;assert(!unpack(h,o,0));assert(unpack(h,o,0,true));o.fit[0]=1;assert(!unpack(h,o,0,true))}
console.log('6 legacy lists: locked only, points still enforced')
let file;const library=Function('storage',source.slice(source.indexOf('let shelf109='),source.indexOf('function agreed109')).replace("if(typeof storage!=='undefined')read109()",'')+';return {read109,save109,get:()=>shelf109.duels}')({read:async()=>file,write:async(k,s)=>{file=new TextEncoder().encode(s)}});await library.read109();for(let id=1;id<=10;id++){const B=roster(0,id);assert(!inspect(h,B).error);await library.save109('duels',{id,B})}await library.read109();assert.equal(library.get().length,10);for(const {id,B} of library.get()){const fit=encode(B),remote=unpack(h,{list:id,fit},1);assert.equal(remote.adm.u,B.adm.u);const F=a.fleetOf(remote);console.log(id,remote.adm.u,F.cmd.pts,F.cmd.ld,F.cmd.aboard);assert.equal(F.cmd.aboard,F.units[B.adm.u].ships[0][1])}
let moved=0
for(let id=1;id<=10;id++)for(let slot=1;slot<4;slot++){
 const B=roster(0,id);[B.units[slot],B.units[0]]=[B.units[0],B.units[slot]];assert(!inspect(h,B).error);const copy=JSON.parse(JSON.stringify(B));const remote=unpack(h,{list:id,fit:encode(copy)},1);assert(remote);assert.equal(remote.adm.u,B.adm.u);const f=a.fleetOf(remote);assert.equal(f.cmd.aboard,f.units[B.adm.u].ships[0][1]);assert.equal(f.cmd.pts,50+25*B.rank);assert.equal(f.cmd.ld,8+B.rank);if(remote.adm.u!==0)moved++}
console.log('30 shuffled rosters, flags not in first slot',moved)
let mixed=0;const bySize={};for(let id=1;id<=5;id++){
const B=roster(0,id),caps=pools[B.list].filter(x=>!h.classes[x].escort),esc=pools[B.list].filter(x=>h.classes[x].escort),byPoints=new Map()
function collect(codes){if(codes.length>=2&&new Set(codes).size>1){const pts=codes.reduce((p,c)=>p+POINTS[c],0);if(!byPoints.has(pts))byPoints.set(pts,[]);byPoints.get(pts).push(codes)}if(codes.length<6)for(const c of esc)collect([...codes,c])}
collect([]);for(const rank of [0,1])for(const x of caps)for(const y of caps){B.rank=rank;B.units[0]={ships:[x],up:[]};B.units[1]={ships:[y],up:[]};const budget=950-rank*25-POINTS[x]-POINTS[y]-POINTS[B.units[2].ships[0]]-POINTS[B.units[3].ships[0]];for(const ships of byPoints.get(budget)||[]){B.units[4]={ships,up:[]};if(inspect(h,B).error)continue;const fit=encode(B);const foe=unpack(h,{list:id,fit},1);assert.deepEqual(foe.units[4].ships,ships);assert.equal(inspect(h,foe).total,1000);mixed++;bySize[ships.length]=(bySize[ships.length]||0)+1}}}console.log({mixed,bySize})
for(const id of [3,8])for(const n of [1,2,3]){const b=roster(0,id);b.units[4].ships.fill('falchion',0,n);const fit=encode(b);assert(!inspect(h,b).error);const o=unpack(h,{list:id,fit},1);assert.deepEqual(o.units[4].ships,b.units[4].ships);assert.equal(inspect(h,o).total,1000)}console.log('6 Falchion fittings')
// Include mixed pairs at exactly 1000: vary all four capitals and conversions.
let pairs=0
for(let id=1;id<=5;id++){
 const b=roster(0,id),fleet=pools[b.list],esc=fleet.filter(x=>h.classes[x].escort),caps=fleet.filter(x=>!h.classes[x].escort).flatMap(c=>[[],['mineSwap']].map(up=>({ships:[c],up})).filter(u=>!u.up.length||!mine.allowed46(b.list,u,'mineSwap')));let tally=0
 function seek(j,start,total){if(j===4){for(const e of esc)for(const f of esc)if(f!==e)for(const rank of [0,1]){if(total+50+rank*25+POINTS[e]+POINTS[f]!==1000)continue;b.rank=rank;b.units[4]={ships:[e,f],up:[]};if(inspect(h,b).error)continue;const copy=unpack(h,{list:id,fit:encode(b)},1);assert(copy);assert.deepEqual(copy.units[4].ships,[e,f]);assert.deepEqual(encode(copy),encode(b));tally++}return}
 for(let k=start;k<caps.length;k++){const u=caps[k],c=u.ships[0];b.units[j]=u;seek(j+1,k,total+POINTS[c]+(u.up.length?mine.fee46(c,u.up,'mineSwap'):0))}}
 seek(0,0,0);pairs+=tally;console.log(b.list,'mixed pairs',tally)
}console.log('mixed pairs total',pairs)
