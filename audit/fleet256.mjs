import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'},bfgBench:{}})
const src=fs.readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
const dir=fs.mkdtempSync('/tmp/reg-');fs.writeFileSync(dir+'/game.mjs',src+`\nexport {shipPts,ownerFleet,price46,UPS,stores63,torpCost,upWhy,placeUnit,eligible34,name55,side55,allowed236,turrets236,docks23,resolve33,records,perks111,promote111,rerollOK,reservePool,fleetOf,musterUnit,fitProfile,applyUps,CLASSES,disengageTests,turnKey,boss51,priorityOK,stormReturn921,through921,orkGear921,newGame,G,service54,cmdLd,checkLd111,test111,disengageLd,crippled,vp,buildWhy,buildPts,defaultBuild,SCENS,fixAdm,LISTS,isEsc,LIMIT_,maxTurns};export function setup(g){G=g}`)
const a=await import(dir+'/game.mjs');fs.rmSync(dir,{recursive:true});a.newGame();let g=a.G;Object.assign(g,{scen:'fleet',turn:1,first:0,phase:'end',auto:true,terrain:[],waves:[],salvos:[],units:[],ships:[],blasts:[],cmd:[null,null]})
// Run from root, argument: data/fleets directory in BFG 8fe350f.
const base=process.argv[2]||['/tmp/BFG-main/data/fleets','/tmp/owner337','/tmp/ships257/data/fleets'].find(p=>fs.existsSync(p+'/owner_gothic_1000.json'))||'/tmp/BFG-main/data/fleets'
const cases=[['explorator','mechanicus_1000'],['explorator','mechanicus_novas_990',2],['crusade13','chaos_1000'],['kabal5','dark_eldar_1000'],['kabal5','dark_eldar_succubi_990',2],['kabal5','dark_eldar_tortures_1000',3],['corsair','eldar_1000'],['bakka','bakka_1000'],['gothic','gothic_1000'],['dynasty','necrons_1000'],['dynasty','necrons_war_1000',2],['greentide','orks_980'],['crusade','space_marines_1000'],['merchantfleet','tau_merchant_1000'],['kororvesh','tau_protector_980'],['gestating','tyranid_gestating_990'],['hivefleet','tyranid_hive_980'],['vanguard4','tyranid_vanguard_1000']]
assert.deepEqual(fs.readdirSync(base).filter(x=>/^owner_.*json$/.test(x)).sort(),cases.map(([,f])=>`owner_${f}.json`).sort())
function muster(b){g.ships=[];g.units=[];g.cmd=[null,null];const F=a.fleetOf(b);for(const u of F.units)a.musterUnit(F,b.team,u);return g.ships}
const alias={strike:'smstrike',dethdeala:'dethdeala',onslaught:'zzons',hero:'hero4',explorer:'explorer4',messenger:'messenger4',orca:'orca4',warden:'warden5',escort:'edrone',kraken:'duct5',corsair:'hook5',subjugation:'raider',fang5:'raider',spike5:'raider',burn5:'succubus',gaze5:'succubus',fiend5:'torture',bleak5:'torture'}
function key(c){let [x,y,z]=c.toLowerCase().replace(/[()]/g,'').split(' ');if(x==='mechanicus')return y==='nova'?y:'m'+y;if(x==='tyranid')return z;return alias[x]||x}
let n=0
const sum=(s,k)=>s.weapons.reduce((v,w)=>v+(w[k]||0),0)
for(const [l,id,p] of cases){const f=JSON.parse(fs.readFileSync(`${base}/owner_${id}.json`));for(const t of [0,1]){
 const b=a.ownerFleet(t,l,p);assert.equal(a.buildWhy(b),'',id);assert.equal(a.buildPts(b),f.total_points,id)
 const ships=muster(b);n+=ships.length
 const row=(c,v,q,r)=>[key(c),v,q,r||0].join(':')
 assert.deepEqual(ships.map(s=>row(s.cls,a.shipPts(s),s.unit.ships.length,s.cmd?.rerolls)).sort(),f.ships.map(s=>row(s.ship_class,s.points_value,s.squadron_id?f.ships.filter(z=>z.squadron_id===s.squadron_id).length:1,s.rerolls_remaining)).sort(),id)
 for(const s of ships){const has=k=>s.ups.includes(k)
 if(has('novaSwap'))assert(!sum(s,'torp')&&s.weapons.some(w=>w.nova))
 if(has('dauntFish'))assert.equal(sum(s,'torp'),6)
 if(has('longT'))assert(s.weapons.filter(w=>w.fp).every(w=>w.range===45))
 if(s.cls==='smstrike')assert.deepEqual([s.shields,sum(s,'bays'),!!s.wings],[2,has('wingDeck')?4:2,true]);
 if(s.cls==='emissary')assert.deepEqual([s.mine5,sum(s,'bays'),sum(s,'lance'),s.armorFront],[2,0,2,6]);
 if(s.cls==='shroud')assert.deepEqual([s.noPylons,sum(s,'lance'),sum(s,'fp'),s.hp,s.turrets],[true,2,8,p?6:4,p?2:1]);
 if(s.cls==='scylla')assert.deepEqual([s.mine5,sum(s,'bays')],[4,4]);if(s.cls==='charybdis')assert.equal(sum(s,'bays'),8)
 }
}console.log(l,id,f.total_points)}console.log(n,'mustered records')
const unit=(cls,num,...up)=>({ships:Array(num).fill(cls),up}),build=(list,...units)=>({list,units,team:0,cmd:false})
let b=a.ownerFleet(0,'crusade');b.wings=false;assert.equal(a.buildPts(b),965);assert.equal(muster(b).reduce((n,s)=>n+a.shipPts(s),0),965)
b.units[2].up.push('wingDeck');assert.match(a.buildWhy(b),/half/i)
for(const [l,c,k,v] of [['incursion','despoiler','prow85',45],['gothic','dauntless','dauntFish',30],['bakka','victory','vicTorp250',45]]){let u=unit(c,1,k);u.tk='guided';b=build(l,u);assert(a.stores63(b,u).includes('guided'));assert.equal(a.torpCost(u),v);const s=muster(b)[0];assert.equal(sum(s,'torp'),v/5);assert.equal(s.torpBuy,'guided');assert.equal(a.shipPts(s),a.buildPts(b))}
for(const [l,c,k] of [['gothic','lunar','novaSwap'],['explorator','mretribution','forgeNova250'],['explorator','mendeavour','dorsal83']]){let u=unit(c,1,k);b=build(l,u);assert.equal(a.stores63(b,u).length,0);assert(a.upWhy(b,0,'autol'))}
for(const [l,c,k,m] of [['kabal5','gaze5','dracon5',3],['craftworld','dragon4','ghost53',3],['crusade13','murder','khorne',1],['dynasty','shroud','cryp70',2]]){b=build(l);for(let i=0;i<=m;i++){b.units.push(unit(c,1));assert.equal(!!a.upWhy(b,i,k),i===m,k);b.units[i].up.push(k)}}
for(const [l,c] of [['kororvesh','emissary'],['gothic','dictator']]){b=build(l,unit(c,2,'mineSwap'));assert.doesNotMatch(a.buildWhy(b),/converted ships/);b.units.push(unit(c,1,'mineSwap'));assert.match(a.buildWhy(b),/converted ships/)}
console.log('boundary probes passed')
