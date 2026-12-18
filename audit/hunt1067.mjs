import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {ports1067,start1067,rim1067,score1067,bonus1067,initiative1067,approach1067,multiplier1067} from '../corsairs1067.js'
globalThis.bfgBench={};const a=await loadGame('G newGame POINTS isEsc campaign1067 forces1067 guns1067 muster fleetOf buildPts buildWhy LIMIT_ log1067'.split(' '))
const issues=[]
for(const navy of [0,1]){
 const w=start1067(navy,11,0,a.POINTS,a.isEsc),p=1-navy
 assert.deepEqual(w.rosters.map(r=>50+r.reduce((n,s)=>n+s.pts,0)),navy?[1500,2000]:[2000,1500]);assert.deepEqual(rim1067(w),[1,4]);assert.equal(bonus1067(w),2)
 for(let i=1;i<12;i++){const j=approach1067(w);assert(rim1067(w).includes(j));w.own.push(j)}assert.equal(approach1067(w),null)
 w.known=true;assert.equal(bonus1067(w),1);assert.equal(initiative1067(w,()=>2).atk,p);assert.deepEqual([24,25,39,40].map(multiplier1067),[1,2,2,3])
 for(const atk of [0,1])for(const k of ['raid','rear','convoy','blockade','navigate','docks','purge','assault','clashline']){
 a.newGame();const g=Object.assign(a.G,{auto:true,atk,scen:k,hunt1067:w});w.siege=k==='purge'||k==='assault';w.divert=w.siege?90:0;w.forces=a.forces1067(w)
 for(const b of w.forces){const why=a.buildWhy(b);if(why||a.buildPts(b)>a.LIMIT_(b.team))issues.push([k,b.list,a.buildPts(b),why])}
 a.muster(w.forces.map(a.fleetOf));assert(g.practice385&&g.ships.every(s=>s.id1067));assert.equal(new Set(g.ships.map(s=>s.id1067)).size,g.ships.length)
 }
 w.renown[p]=40;w.divert=90;a.guns1067(w,910,()=>4);assert.equal(a.G.defPts,330)
 const loss=w.rosters[p][0].id;w.renown[p]=49;score1067(w,null,[0,0],[loss],false,false);assert(!w.rosters[p].some(s=>s.id===loss));assert(!w.end);score1067(w,null,[0,0],[],false,false);assert.equal(w.renown[p],50);assert(!w.end);score1067(w,null,[0,0],[],false,false);assert.match(w.end,/king/)
 for(let face=1;face<=6;face++){a.newGame();Object.assign(a.G,{auto:true,atk:navy,scen:'fan50501'});await a.campaign1067(null,null,()=>face);assert.equal(a.G.scen,['raid','blockade','convoy','rear','navigate','docks'][face-1]);assert.equal(a.G.hunt1067.kind,face>=5?'Major raid':'Raid')}
}
console.log('12 rolls, 36 musters',issues);assert.deepEqual(issues,[])
const {locate1084}=await loadGame(['locate1084']);for(const navy of [0,1])for(const renown of [20,21])for(const pirate of [30,31])for(const owned of [false,true])for(const known of [false,true])for(const atk of [0,1]){const w={navy,base:1,own:owned?[1]:[],renown:navy?[pirate,renown]:[renown,pirate],known};let rolls=0;const ok=locate1084(w,atk,()=>{rolls++;return 3});assert.equal(rolls,Number(!known&&atk===navy&&renown>=21));assert.equal(w.known,known||!!rolls&&pirate>30);assert.equal(ok,w.known&&owned&&atk===navy)}console.log('64 initiative and hidden base gates')
const {relief1087,taskforce1067}=await import('../corsairs1067.js');for(const navy of [0,1])for(let v=2;v<=12;v++){
 const w=start1067(navy,11,0,a.POINTS,a.isEsc);w.games=1;const dice=[5,Math.min(6,v-1),Math.max(1,v-6)];relief1087(w,a.POINTS,()=>dice.shift());const added=w.rosters[navy].filter(s=>s.marine1087);assert.equal(added.length,v===3?2:v<5?1:0);assert.equal(relief1087(w,a.POINTS,()=>6),'');if(!added.length)continue
 w.rosters[navy]=added;const pts=added.reduce((n,s)=>n+s.pts,0),b=taskforce1067(w,navy,pts);assert.equal(a.buildPts(b),pts);assert(a.buildPts(taskforce1067(w,navy,pts-1))<pts);score1067(w,null,[0,0],[added[0].id],false,false);assert.equal(w.rosters[navy].length,added.length-1)
}console.log('22 Marine appeal outcomes')
