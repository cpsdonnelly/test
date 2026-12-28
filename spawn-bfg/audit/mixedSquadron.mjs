/* Capital ships of one type share a squadron whatever their class or upgrades (XR p.58; the Tau list says so outright). */
import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {joinRow,linkMark,linksWhy} from '../squadrons.js'
globalThis.bfgBench={}
const a=await loadGame(['G','newGame','SQUAD','LISTS','UPS','buildPts','buildWhy','fleetOf','muster','hasUp','upWhy','fixAdm','mates','linkRow','shipPts'])
const h=a.SQUAD,linkRow=a.linkRow
const tau=()=>({team:0,list:'kororvesh',cmd:true,rank:0,adm:{u:0,s:0},units:[{ships:['protector']},{ships:['protector'],up:['ion62']},{ships:['emissary'],up:['mineSwap','ion62']},{ships:['custodian']},{ships:['bast499']},{ships:['protector','protector']}]})
globalThis.bfgBench={};a.newGame()
{
 const B=tau();assert.equal(joinRow(B,1,h),0,'an upgraded Protector joins a plain one');linkRow(B,1,0)
 assert.equal(joinRow(B,2,h),1,'an Emissary joins them');linkRow(B,2,1)
 assert.equal(joinRow(B,3,h),-1,'a battleship does not');assert.equal(joinRow(B,4,h),-1,'nor the Demiurg')
 assert.equal(joinRow(B,5,h),-1,'four cruisers at most');assert.equal(linksWhy(B,h),'')
 assert.match(linkMark(B,B.units[2]),/^SQUADRON A/);assert.equal(linkMark(B,B.units[3]),'')
 const free=tau(),pts=a.buildPts(free);assert.equal(a.buildPts(B),pts,'a squadron costs nothing')
 assert.equal(a.buildWhy(B),a.buildWhy(free),'and is as legal as the ships apart')
 B.units[5].link=B.units[0].link;assert.match(linksWhy(B,h),/too many/)
 const mixed=tau();mixed.units[0].link=mixed.units[3].link=1;assert.match(linksWhy(mixed,h),/all cruisers/)
}
/* A second JOIN moves on to the next squadron above; a lone link is no squadron. */
{
 const B={team:0,list:'gothic',units:[{ships:['lunar']},{ships:['mars']},{ships:['dauntless'],up:['turret']}]}
 assert.equal(joinRow(B,2,h),1);linkRow(B,2,1);assert.equal(joinRow(B,2,h),0)
 linkRow(B,2,0);assert.equal(linkMark(B,B.units[1]),'','the Mars is on its own again')
}
for(const [list,x,y] of [['gothic','emperor','exorcist396'],['hivefleet','charybdis','carnivore'],['incursion','repulsive','murder']])
 assert.equal(joinRow({team:0,list,units:[{ships:[x]},{ships:[y]}]},1,h),-1,x+' and '+y)
assert.equal(joinRow({team:0,list:'banisher',units:[{ships:['inqcruiser']},{ships:['gkstrike']}]},1,h),0,'Grey Knights are part of the Inquisition')
/* On the table they are one squadron, each with its own guns, upgrades and points. */
{
 const B=tau();linkRow(B,1,0);linkRow(B,2,1);a.fixAdm(B)
 const f=a.fleetOf(B),foe=a.fleetOf({team:1,list:'incursion',cmd:false,adm:null,units:[{ships:['murder']}]}),g=a.G
 g.ships=[];g.units=[];g.cmd=[null,null];a.muster([f,foe])
 const mine=g.units.filter(u=>u.team===0),sq=mine.find(u=>u.ships.some(s=>s.cls==='emissary'))
 assert.equal(mine.length,4);assert.deepEqual(sq.ships.map(s=>s.cls),['protector','protector','emissary'])
 assert(sq.ships.every(s=>s.unit===sq));for(const s of sq.ships)s.off=false;assert.equal(a.mates(sq.ships[0]).length,3)
 assert(!a.hasUp(sq.ships[0],'ion62')&&a.hasUp(sq.ships[1],'ion62'))
 assert(sq.ships[1].weapons.some(w=>w.lance)&&sq.ships[0].pts!==sq.ships[2].pts)
 assert.equal(sq.pts,sq.ships.reduce((n,s)=>n+a.shipPts(s),0));assert.match(sq.name,/^Cruiser squadron/)
 assert.equal(g.ships.filter(s=>s.team===0).length,7)
}
console.log('Cruisers of any class or fitting share a squadron, in the builder and on the table; battleships, grand cruisers and allies keep to their own')
