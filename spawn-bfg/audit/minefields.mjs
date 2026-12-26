// Minefields within 15cm of the planet, placed by their player; the charging template goes where its player says.
import assert from 'node:assert/strict'
import { loadGame } from './loadgame.mjs'
import { outerGap, innerGap, spots, REACH } from '../minefields.js'
for (const well of [1, 1.5, 3]) for (const long of [.25, .5, .75]) for (const short of [.25, .5, .75]) if (short <= long) {
  const gap = outerGap(well, long, short)
  assert(gap - short <= REACH && gap >= long)
  assert(innerGap(long) <= gap + 1e-9)
}
assert(spots({ x: 0, z: 0, r: 1 }, .5, .6, 12, () => true)[0].x < 0)
globalThis.bfgBench = {}
const answers = [], asked = []
const a = await loadGame('newGame G placeMinefield layMinefield addPiece musterUnit mdsCentre mdsAim'.split(' '))
a.newGame()
const g = Object.assign(a.G, { turn: 1, mode: 0, scen: 'raid', auto: true, atk: 1, terrain: [], fleets: [{}, {}] })
g.apl = a.addPiece({ kind: 'planet', size: 'large', r: 1.8, well: 3, hue: 20 }, 0, 0, true)
for (const team of [0, 1]) for (const kind of ['mines', 'seeds', 'spores']) {
  const T = await a.placeMinefield(team, 0, 1, kind), d = Math.hypot(T.x, T.z)
  assert(T.mines === team && d - g.apl.r - Math.min(T.a, T.b) <= REACH + 1e-9 && d >= g.apl.r)
  g.terrain = [g.apl]
}
const F = a.musterUnit({ team: 0, list: 'thirteen' }, 0, { name: 'Fort', ships: [['blackstone', 'Fort']] }).ships[0]
Object.assign(F, { x: 0, z: 0, yaw: 0 })
const ahead = a.mdsCentre(F); F.mdsYaw = Math.PI / 2; const side = a.mdsCentre(F)
assert(Math.hypot(ahead[0] - side[0], ahead[1] - side[1]) > F.base && Math.abs(Math.hypot(...side) - F.base) < 1e-9)
console.log('minefields and the charging template hold')
