import {passed} from '../draftTally.js'
import {wave} from '../drill.js'
import assert from 'node:assert/strict'
const g={rocks1048:[],ships:[{hp:8,maxHp:8}],drillKills:1}
for(g.turn=1;g.turn<=6;g.turn++){wave(g,()=>3,()=>1);assert.equal(g.rocks1048.length,g.turn*6);assert.equal(!!passed(g),g.turn===6)}
g.ships[0].hp--;assert(!passed(g));g.ships[0].hp++;g.drillKills=0;assert(!passed(g));console.log('six waves and result gates passed')
