// Offline, staged outcomes; each reopen gets a fresh instance of the actual solo module.
import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const disk=new Map();let fail=false
Object.assign(globalThis,{storage:{read:async k=>disk.get(k),write:async(k,v)=>{if(fail)throw Error('simulated full disk');disk.set(k,new TextEncoder().encode(v))}},time:{now:0}})
const fresh=async()=>{
 const a=await loadGame(['campaignBook','G','newGame','records','saveService','writes28','readyLog','readFailure','openCampaign','recallCampaign','campaignStarter','prepareForces','recordCampaign','fleetOf','buildWhy','buildPts','muster','bind27','aftermath','offerSpoils','decideSpoils','resume33','appealStep','labels34','briefing375','LISTS','scars23','front','side91'])
 await new Promise(resolve=>setImmediate(resolve));a.newGame();a.G.phase='scenario';a.G.scenGo=()=>{a.G.phase='build'};return a
}
let a=await fresh(),ids=Object.keys(a.LISTS),bad=[]
const open=(a,id)=>{
 assert(a.openCampaign(id));const bb=a.G.build={side:0,lists:[]};a.recallCampaign(bb,id);assert.equal(bb.chart,1);assert.equal(bb.lists[0].list,id);return bb
}
assert.equal(a.campaignBook().rows.length,ids.length)
for(const id of ids){
 a.newGame();a.G.scenGo=()=>{};const bb=open(a,id)
 for(const f of bb.lists){const why=a.buildWhy(f);if(why)bad.push([id,f.list,why])}
}
console.log('Campaign title starts',ids.length,'manual edits needed:',JSON.stringify(bad))
assert(!bad.some(x=>x[0]==='gothic'))
assert.equal(disk.size,0)
let seed=286; Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
for(const target of [1,3,4,6]){
 a=await fresh();const g=a.G,bb=open(a,'gothic');assert.equal(bb.lists[1].list,'incursion')
 if(g.service||a.records.gothic?.pending33){a.resume33('gothic');assert(a.labels34(g.appeals).length);a.appealStep('pass');a.prepareForces(bb)}
 const [b,foe]=bb.lists;const r=a.records.gothic??={renown:1,hulls:{},turn:0,own:[0],rivals66:[6],war91:{enemy:foe.list,player:1,rival:1,games:0,cursor:0,bases:{},picks:[]}}
 assert(a.front(b).includes(target));b.goal=target;const {cuts,dest}=a.briefing375(r,b,null,0);assert.equal(dest,target)
 for(const [i,f] of bb.lists.entries()){assert(!a.buildWhy(f),f.list+': '+a.buildWhy(f));assert(a.buildPts(f)<=1000-cuts[i])}
 a.bind27(b);a.recordCampaign(r,b,foe);g.roster27=structuredClone(b);const fleets=bb.lists.map(f=>a.fleetOf(f));g.build=null;a.muster(fleets);assert.equal(g.service,'gothic')
 for(const s of g.ships){s.unit.placed=true;if(s.register)a.scars23(s,r.hulls[s.register])}
 const flag=g.ships.find(s=>s.register&&!s.escort)
 if(target===1){flag.hp=1;fail=true;await a.saveService();assert(a.campaignBook().retry);fail=false}
 if(target===3)assert(flag.hp<flag.maxHp,'damage persisted')
 g.dest=target;g.result='VICTORY';g.phase='over';g.underStrength=true
 a.offerSpoils(200,0);assert.equal(g.claimOffer.site,target);assert(!r.own.includes(target));a.decideSpoils(true);a.decideSpoils(true);a.aftermath(200,0);await a.writes28
 assert(r.pending33);assert.equal(r.turn,r.war91.games);assert(r.own.includes(target));assert(!a.campaignBook().retry)
 console.log('Sector',r.own,'turn',r.turn,'points',a.buildPts(b),'limit',1000-cuts[0])
}
a=await fresh();const r=a.records.gothic;assert.equal(r.war91.games,4);assert.equal(r.war91.verdict,'WON');assert(r.pending33)
console.log('Staged Gothic campaign: fresh register → write error → repair → appeals → 4 captures → victory restored')

a=await fresh();const bb=open(a,'incursion'),[b,foe]=bb.lists,g=a.G
const rr=a.records.incursion={renown:1,hulls:{},turn:0,own:[0],rivals66:[1],war91:{enemy:foe.list,player:1,rival:1,games:0,cursor:0,bases:{},picks:[]}}
a.bind27(b);g.roster27=structuredClone(b);const fleets=bb.lists.map(f=>a.fleetOf(f));g.build=null;a.muster(fleets)
Object.assign(g,{dest:1,result:'VICTORY',phase:'over',underStrength:true});a.offerSpoils(200,0);assert.equal(g.claimOffer.site,1);a.decideSpoils(false);await a.writes28
a=await fresh();assert.equal(a.records.incursion.war91.games,1);assert(!a.records.incursion.war91.verdict);assert.deepEqual(a.records.incursion.rivals66,[1]);assert(a.records.incursion.pending33)
console.log('Declined the last enemy system: ownership held across reload, aftermath applied once')
