import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {kindOf,POINTS,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
g.auto=false
const source=fs.readFileSync('online.js','utf8'),mine=await import('../mineFits.js');const {options,roster,pools,encode,unpack,inspect}=Function('allowed46','fee46','limit46',source.slice(source.indexOf('const options'),source.indexOf('let edit=null'))+';return {options,roster,pools,encode,unpack,inspect}')(mine.allowed46,mine.fee46,mine.limit46)
const {kindOf,LISTS,POINTS}=a;const h={classes:a.CLASSES,points:POINTS,quota:B=>{const n={cls:{},cr:0,lc:0,bc:0,hc:0,gc:0,bb:0,esc:0};for(const u of B.units)for(const c of u.ships){n[kindOf(c)]++;n.cls[c]=(n.cls[c]||0)+1}return LISTS[B.list].rule(n,1000,B)}};let checked=0,legal=0
// XR 01:61–66; points, defences and mount profiles. Duel consumes these same classes.
for(const [k,p,s,b,l,t,f] of [['sword',35,25,4,0,0,0],['firestorm',35,25,2,1,0,0],['nhavoc',35,25,3,0,0,2],['falchion',35,25,3,0,1,0],['viper',35,30,0,0,3,0],['cobra',30,30,1,0,2,0]]){
const c=h.classes[k];assert.deepEqual([POINTS[k],c.hp,c.speed,c.shields,c.turrets,c.armor,c.turn],[p,1,s,1,s===25?2:1,s===25?5:4,90]);const w=c.weapons;assert.equal(w.find(x=>x.arcs)?.fp||0,b);assert.equal(w.find(x=>x.arc==='front'&&x.fp)?.fp||0,f);assert.equal(w.find(x=>x.lance)?.lance||0,l);assert.equal(w.find(x=>x.torp)?.torp||0,t);for(const x of w){assert.equal(x.range||x.speed,30);assert.deepEqual(x.arcs||[x.arc],x.arcs?['left','front','right']:['front'])}console.log(k,Object.keys(pools).filter(id=>pools[id].includes(k)))}
