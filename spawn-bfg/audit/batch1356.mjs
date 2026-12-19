import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
const a=await loadGame(['newGame','G','planet504','LISTS','defenceOptions','POINTS']);globalThis.bfgBench={left:true};let bought=0,skips=0,none=[],fail=0
for(const list of Object.keys(a.LISTS)){
 const setup=()=>{a.newGame();const g=a.G;Object.assign(g,{scen:'fan50202',atk:1,auto:false,ships:[],units:[],fleets:[{list},{list:'kabal5'}],terrain:[],defPts:250});const P={kind:'planet',r:1,x:0,z:0,well:1.5,size:'medium'};g.terrain.push(P);return P};setup();const stock=a.defenceOptions(list).filter(o=>!o.where.includes('LOW ORBIT')&&o.max>0&&a.POINTS[o.cls]<=250);if(!stock.length)none.push(list)
 for(let i=-1;i<stock.length;i++)try{const P=setup();let index=0;await a.planet504(P,750,false,q=>{if(!q.yes.startsWith('BUY'))return false;if(index>stock.length+1)throw Error('loop');return i<0||index>i?'alt':index++===i});const r=a.G.receipt504;assert.equal(r.left+r.spent,250);if(i<0){assert.equal(r.spent,0);skips++}else{const c=stock[i].cls;assert.equal(r.spent,a.POINTS[c]);assert.equal(r.buy[c],1);assert(a.G.units.every(u=>u.placed&&u.team===0));bought++}}catch(e){fail++;console.log(list,stock[i]?.cls,e.stack.slice(0,250))}
}console.log({bought,skips,none,fail});assert.equal(fail,0)
