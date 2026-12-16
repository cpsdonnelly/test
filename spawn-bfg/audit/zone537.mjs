import {loadGame} from './loadgame.mjs';import assert from 'node:assert/strict';const a=await loadGame(['zone537','flagship538']);assert.deepEqual([1,2,3,4,5,6].map(a.zone537),[4,4,4,5,5,5]);console.log('six rolls')
assert.deepEqual([0,1].map(a.flagship538),[3,-3])
