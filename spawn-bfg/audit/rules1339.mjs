import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
const a=await loadGame(['rules1339','rulesKeys']);for(const mode of [0,1,2,3])for(const ruleBase of [undefined,'xr','cur'])assert.equal(a.rules1339({mode,ruleBase}),a.rulesKeys({mode}).join('/'))
for(const bad of [{ruleBase:'remastered'},{mode:4},{mode:-1},{mode:1.5},{mode:'0'}])assert.throws(()=>a.rules1339(bad));console.log('12 legacy/current combinations and 5 unsupported states')
