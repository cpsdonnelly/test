import assert from 'node:assert/strict'
import fs from 'node:fs'
import {project,capture} from '../chronicle.js'
const s=fs.readFileSync('game.js','utf8');const draw=Function(s.slice(s.indexOf('function hullBoxes('),s.indexOf('function hullTrack('))+';return hullBoxes')();
for(const cls of ['citadel304','cloister304','haven292','tormentor290','infidel','lunar']){const maxHp=cls==='infidel'?1:cls==='lunar'?8:cls.endsWith('304')?48:10;const n=Math.min(maxHp,3);const r={meta:[{cls,maxHp,team:0,name:'Test',size:[.3,.2,.9]}],snaps:[0,1,2].map(turn=>({turn,who:'TURN',log:[],pending:turn===1?n:0,losses:[turn===1?n:0],ships:new Float32Array([0,0,0,turn===2?maxHp-n:maxHp,9]),blasts:[]}))};capture(r,{result:'Victory'},'Test','Test');const p=project(JSON.parse(JSON.stringify(r.film)),{}, {[cls]:{}});assert.deepEqual(p.snaps.map(q=>draw(q.ships[3],maxHp,q.losses[0])),['■'.repeat(maxHp),'■'.repeat(maxHp-n)+'☒'.repeat(n),'■'.repeat(maxHp-n)+'□'.repeat(n)]);console.log(cls)}
