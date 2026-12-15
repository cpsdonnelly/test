import assert from 'node:assert/strict'
import {project,capture} from '../chronicle.js'
for(const cls of ['dauntless','dauntfish235','lunarNova244','tyrantNova244','other']){
 const r={meta:[{cls,maxHp:6,team:0,name:'Prow',size:[.3,.2,.9]}],snaps:[0,1].map(turn=>({turn,who:'TURN',log:[],ships:new Float32Array([turn,0,0,6,9]),blasts:[]}))};capture(r,{result:'Victory'},'Cruiser Clash','Prow');const film=JSON.parse(JSON.stringify(r.film));const load=()=>project(film,{}, {dauntless:{},lunar:{},tyrant:{}});if(cls==='other')assert.throws(load,/Unknown hull/);else assert.equal(load().meta[0].cls,cls)
}console.log('Both Dauntless prows round-trip. Unknown rejected.')
