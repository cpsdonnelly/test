import assert from 'node:assert/strict'
import {loadGame} from './loadgame.mjs'
import {fan678} from '../fan678.js'
const c=fan678.fan50202
assert(c.atkFirst&&c.defFirst&&!c.defMoves&&!c.atkDeploy);assert.equal(c.limits.atk,c.limits.def*.75)
const a=await loadGame(['G','newGame','LIMIT_']);a.newGame();a.G.scen='fan50202';for(const side of [0,1]){a.G.atk=side;assert.equal(a.LIMIT_(side),750);assert.equal(a.LIMIT_(1-side),1000)}console.log('Murder both cap assignments and deployment/first turn flags passed')
