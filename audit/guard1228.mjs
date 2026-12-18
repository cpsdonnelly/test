import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
globalThis.bfgBench={}
const a=await loadGame('G newGame musterUnit fleetOf muster fleet1071 position1071 required1202 ldNow lose79 fallen79 graph1056 pack385 unpack385'.split(' '));let n=0
for(const atk of [0,1]){
 for(const ord of ['Hereticus','Malleus','Xenos'])for(const lord of [0,1])for(const rr of [0,1,2]){
 a.newGame();const g=Object.assign(a.G,{scen:'fleet',atk,actor:atk,turn:1,auto:true,phase:'move',fleets:[{},{}]})
 const u={name:'visitor',ships:[['lunar','Test']],up:['attach411'+ord+lord,...(rr?['pool411'+rr]:[])]},s=a.musterUnit({team:atk,list:'gothic',units:[u]},atk,u).ships[0];s.off=false
 assert.equal(s.elite333.rerolls,rr);assert.equal(a.ldNow(s),9+lord);assert.equal(a.fallen79(s),0);s.crew80=6;a.lose79(s);assert.equal(a.ldNow(s),6);assert.equal(s.elite333.rerolls,0);assert.equal(a.fallen79(s),50+25*(lord+rr));n++
 }
 a.newGame();const g=Object.assign(a.G,{scen:'fan30202',atk,actor:atk,turn:1,auto:true,phase:'move'});a.muster([0,1].map(a.fleet1071).map(a.fleetOf));a.position1071()
 for(const members of [g.ships.filter(s=>s.infiltrate1071),...g.units.filter(u=>u.route1071!=null).map(u=>u.ships)]){
 for(const [i,s] of members.entries()){assert.equal(!!a.required1202(s),i===members.length-1);if(i<members.length-1)s.dead=true;n++}}
 const q=a.unpack385(JSON.parse(JSON.stringify(a.pack385(g))),[]);q.scen='fan60003';const s=q.ships.find(t=>!t.dead);s.sol1044=true
 for(const r of [0,1,6,7,-1,.5]){s.reserve983=r;assert.equal(a.graph1056(q),[0,1,6].includes(r)?'':'Check Solblade reserves');n++}
}
console.log(n,'visiting command, successive Cadia removals and reserve bounds')
