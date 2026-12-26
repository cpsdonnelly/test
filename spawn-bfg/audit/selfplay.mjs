// Self-play: who meets whom, which moves get tried, when a champion changes, what the next generation plays, and saved judgements.
import assert from 'node:assert/strict'
import { pilots, another, decide, missionList, tunedShare, LIMIT } from '../learned/leaf.mjs'
import { packGame, unpackGame } from '../learned/packing.mjs'
const many = Array.from({ length: 1000 }, (_, i) => (i + .5) / 1000), share = (k, older) => many.filter(u => pilots(u, older)[1] === k).length
assert.deepEqual(['net', 'old', 'search', 'heur'].map(k => share(k, true)), [700, 100, 100, 100])
assert.deepEqual(['net', 'old', 'search', 'heur'].map(k => share(k, false)), [700, 0, 200, 100])
const best = { vals: [1, 1.1, .9, 1] }, near = { vals: [1.1, .9, 1, .95] }, bad = { vals: [0, .1, 0, .1] }, thin = { vals: [1] }
assert.equal(another([best, near, bad, thin], best, () => .99), near)
assert.equal(another([best, bad, thin], best, () => 0), null)
const rows = (n, f) => Array.from({ length: n }, (_, i) => ({ score: f(i), margin: 0, netMs: 1, handMs: 1 }))
assert.equal(decide(rows(200, i => i % 4 ? .5 : 1)).say, 'promote')
assert.equal(decide(rows(200, i => i % 2)).say, 'keep')
const close = rows(200, i => i < 112 ? 1 : 0), v = decide(close); assert(v.z > 0 && v.z < LIMIT && v.say === 'more' && decide(close, true).say === 'keep')
const list = missionList(['a', 'b', 'c'], { a: [1.2, 400], b: [.3, 400] }); assert(['a', 'b', 'c'].every(s => list.includes(s)) && list.filter(s => s === 'a').length > list.filter(s => s === 'b').length)
assert.deepEqual(missionList(['a', 'b'], null), ['a', 'b'])
const files = Array.from({ length: 2000 }, (_, i) => 'f' + i), kept = g => files.filter(f => tunedShare(f, g)); assert(Math.abs(kept(1).length - 1000) < 90 && kept(2).every(f => tunedShare(f, 1)))
const game = { key: 'k', snaps: [{ g: { turn: 1 }, raw: [{ x: 1 }], ships: [{ x: 1 }], judged: [.5, .1, .4, .02], search: [[0, 1, 1, 1, [[1, 2, 3, 0, .5, 4]]]] }, { g: { turn: 2 }, raw: [{ x: 1 }], ships: [{ x: 1 }] }] }
assert.deepEqual(unpackGame(packGame(game)), game)
console.log('self-play rules hold')
