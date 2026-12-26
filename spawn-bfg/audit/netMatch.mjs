// The learned evaluation's match: a finished game's worth, the verdict's arithmetic, and left-out pairs.
import assert from 'node:assert/strict'
import { worth, verdict, position } from '../learned/leaf.mjs'
assert(worth(1, 0, -5) > worth(0, 0, 5) && worth(0, 0, 5) > worth(0, 1, 5))
const rows = (n, score) => Array.from({ length: n }, (_, i) => ({ score: score(i), margin: 10, netMs: 120, handMs: 100 }))
assert.equal(verdict(rows(100, i => i % 4 ? 1 : .5)).result, 'network stronger')
assert.equal(verdict(rows(100, i => i % 4 ? 0 : .5)).result, 'network weaker')
assert.equal(verdict(rows(100, i => i % 2)).result, 'not settled')
assert.equal(verdict(rows(10, () => 1)).result, 'too few pairs')
const v = verdict([...rows(40, () => .5), { score: .5, margin: 0, runaway: 1 }])
assert(v.pairs === 40 && v.leftOut === 1 && v.networkTime === 1.2 && v.networkScore === 50)
assert.deepEqual(position({ terrain: [1] }, null, { scen: 'raid', minds: ['search', 'search'] }).minds, ['sharp', 'sharp'])
console.log('network match verdict holds')
