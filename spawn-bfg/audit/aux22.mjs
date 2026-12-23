import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
const g=await loadGame(['points751','track22'],{simulation:true})
for(const scen of ['fan10103','fan90041','fan10061','fan90056','fan10171']){
 const ships=[0,1].map(team=>({team,cmd:{},ld:9,aux22:true,hp:5})),G={scen,ships,aux22:{blood:0,claim:[true,false]},wreck844:[]};g.setup(G)
 const points=()=>{const {x,y}=g.points751(0,0);return [x,y]}
 const n=scen==='fan10171'?10:9;assert.deepEqual(points(),[n,n]);if(n===10){g.track22(G,s=>s.ld);ships[0].ld--;g.track22(G,s=>s.ld);ships[0].ld++;assert.deepEqual(points(),[9,10]);ships[1].exposed843=true;assert.deepEqual(points(),[9,9])}
}
console.log('all five BP tests passed')
