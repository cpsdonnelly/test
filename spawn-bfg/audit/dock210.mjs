import assert from 'node:assert/strict'
import {dock} from '../docks.js'
for(let mask=0;mask<128;mask++)for(let lost=186;lost<=189;lost++){
 const ships=['station','station','dock','inner','inner','inner','inner'].map((dockRole,i)=>({dockRole,dead:!!(mask&(1<<i))}));ships.push({dockCost:lost,dead:true},{dockCost:750-lost,disengaged:true});const g={ships,atk:0};dock.finish(g,String);assert.equal(g.result==='VICTORY',mask===127&&lost>=188)
}console.log('512 dock quota boundaries passed')
