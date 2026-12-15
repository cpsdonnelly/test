import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src.replace('const ask =','const ask=async q=>globalThis.answerTest?globalThis.answerTest(q):true,unusedQuestion=')+`\nexport {fitted1002,migrate205,fitMines46,baseMix,torpAim,launch,launchCraft,lay5,torpReady,baysReady,reload46,needsLoad46,unspent181,haul167,take4,treasureOwner,applyHits,afterDamage,settleAA,hullLoss,UPS,kustom,upWhy,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
const b=a.defaultBuild(0,'kororvesh',true);console.log(a.buildPts(b),a.buildWhy(b),b.units.map(u=>u.up));console.log(a.CLASSES.emissary.weapons[0]);
for(const up of [[],['ion62'],['mineSwap'],['mineSwap','ion62'],['ion62','mineSwap'],['defl62'],['mineSwap','defl62','ion62'],['mine5']]){
 const u={ships:['emissary'],up};const B={...b,units:[u]};a.migrate205(B);let s=a.fitted1002(B,u,0);console.log(up,u.up.map(k=>a.upWhy(B,0,k)),s.pts,s.mine5,s.armorFront,s.weapons.map(w=>w.name));assert.equal(s.mine5||0,2*Number(u.up.includes('mineSwap')));assert.equal(s.weapons.filter(w=>w.lance).length,u.up.includes('ion62')?2:0);assert.equal(s.armorFront,u.up.includes('defl62')?6:5);assert.deepEqual(a.baseMix(2,s),[['F','F']]);assert(a.upWhy(B,0,'mine5'))
}
for(const up of [[],['grav62'],['grav62','ion62','defl62'],['mineSwap'],['mineSwap','ion62']]){
 const u={ships:['emissary'],up},B={...b,units:[u]},s=a.fitted1002(B,u,0)
 for(const k of up)assert.equal(a.upWhy(B,0,k),'')
 const has=k=>up.includes(k);assert.equal(s.weapons.reduce((v,w)=>v+(w.torp||0),0),has('grav62')?3:0);assert.equal(s.weapons.reduce((v,w)=>v+(w.bays||0),0),has('mineSwap')||has('grav62')?0:2);if(has('grav62'))assert(a.upWhy(B,0,'mineSwap'));if(has('mineSwap'))assert(a.upWhy(B,0,'grav62'))
}
console.log('S3 missiles vs S2 fighter vs mines passed')
for(const up of [[],['mineSwap'],['ion62'],['mineSwap','ion62'],['defl62','mineSwap'],['grav62']]){
 const B={...b,units:[{ships:['emissary'],up},{ships:['warden5','warden5'],up:[]}]};const rule=a.LISTS.kororvesh.rule({bb:0,cls:{emissary:1,warden5:2}},240,B);console.log(up,rule);assert.equal(/hook/i.test(rule||''),up.includes('ion62'))
}
for(const up of [[],['grav62'],['ion62','mineSwap'],['mineSwap','ion62'],['mine5'],['defl62']]){
 const B=JSON.parse(JSON.stringify(b)),u=B.units.find(u=>u.ships.includes('emissary'));u.up=up;const points=a.buildPts(B);const F=a.fleetOf(JSON.parse(JSON.stringify(B)));const U=F.units.find(u=>u.ships.some(v=>v[0]==='emissary'));const deployed=a.musterUnit(F,0,U).ships[0],preview=a.fitted1002(B,u,0);for(const k of ['pts','mine5','armorFront'])assert.equal(deployed[k],preview[k]);assert.deepEqual(deployed.weapons.map(w=>[w.bays,w.lance,w.torp]),preview.weapons.map(w=>[w.bays,w.lance,w.torp]));console.log('mustered',up,points)
}
g.phase='shoot';g.log=[];g.mines=[];g.waves=[];const craft={team:0,x:0,z:0,yaw:0,cls:'emissary',name:'Emissary',hp:4,maxHp:4,base:.16,crit:{},ups:[],faction:'tau',weapons:a.CLASSES.emissary.weapons.map(w=>({...w}))};craft.unit={ships:[craft]};g.ships=[craft];const wave=a.launchCraft(craft,['F','F'],{x:0,z:-2});assert.deepEqual(wave.sq,['F','F']);assert(!a.baysReady(craft));a.reload46(craft);assert(a.baysReady(craft));console.log('S2 Barracuda launched and reloaded')
g.waves=[];assert(!a.launchCraft(craft,['B'],{x:0,z:-2}));assert(a.baysReady(craft));console.log('Emissary bomber rejected without spending bay')
for(const list of ['kororvesh','merchantfleet']){
const fleet=a.defaultBuild(0,list,true),prior=a.buildPts(fleet),u={ships:['emissary']};fleet.units.push(u);assert.equal(a.buildPts(fleet)-prior,110);assert.equal(a.fitted1002(fleet,u,0).pts,110);console.log(list,'110')}
console.log(Object.keys(a.SCENS))
