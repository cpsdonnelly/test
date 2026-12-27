/* The learned evaluation as the search's end-of-line judge, for `sharpbench.mjs match`. Bench only.
   A position is encoded exactly as the trainer saw it: after the other side's turn, from the side about to act. */
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import * as F from './features.mjs'
import { evaluate, load } from './model.mjs'

export const MARGIN = .2   // how much the predicted VP margin counts beside win minus loss
export const worth = (win, loss, margin) => win - loss + MARGIN * Math.max(-1, Math.min(1, margin))

export function readNet(file) {
  const text = readFileSync(file, 'utf8'), net = load(text), c = net.cfg
  if (c.F !== F.ENT_N || c.GLOB_N !== F.GLOB_N || c.SCEN !== F.SCENARIOS.length + 1) throw Error('this network was trained on other features: ' + JSON.stringify(c))
  const knows = JSON.parse(text).knows || ['sharp', 'heur']
  return { net, as: knows.includes('search') ? 'search' : 'sharp', id: createHash('sha256').update(text).digest('hex').slice(0, 12) }
}

/* A search copy flies the tuned mind for both sides, so a network trained on tuned games is told so. One that has learned from searched games is asked about those. */
export function position(snap, first, rec, as = 'sharp') { return { ...rec, minds: [as, as], terrain: snap.terrain, vp: [0, 0], result: '', snaps: [first ?? snap, snap] } }
/* [win, draw, loss, margin] for the side about to act */
export function guess(net, rec) {
  const e = F.encode(rec, rec.snaps.length - 1), o = evaluate(net, e.ents, e.glob, e.scen, null, e.ctx)
  const q = [...o.probs, o.margin]
  if (!q.every(Number.isFinite)) throw Error('the network gave no answer on ' + rec.scen)
  return q
}
export const value = q => worth(q[0], q[2], q[3])

/* A pair is one battle played from both seats; both minds use the same seed, fleets, search and dice. */
export function verdict(rows) {
  const ok = rows.filter(r => !r.runaway), n = ok.length
  const stat = v => { const m = v.reduce((a, b) => a + b, 0) / v.length; return [m, Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length * Math.max(1, v.length - 1)))] }
  if (!n) return { pairs: 0, leftOut: rows.length }
  const [m, se] = stat(ok.map(r => r.score * 100)), [vp, vpse] = stat(ok.map(r => r.margin)), sum = k => ok.reduce((a, r) => a + (r[k] || 0), 0), fix = v => +v.toFixed(2)
  const lo = m - 1.96 * se, hi = m + 1.96 * se
  return { pairs: n, games: 2 * n, leftOut: rows.length - n, networkScore: fix(m), se: fix(se), range95: [fix(lo), fix(hi)], vpMargin: fix(vp), vpSe: fix(vpse),
    networkTime: fix(sum('netMs') / Math.max(1, sum('handMs'))),   // 1 = both sides thought equally long
    result: n < 30 ? 'too few pairs' : lo > 50 ? 'network stronger' : hi < 50 ? 'network weaker' : 'not settled' }
}

/* Is the challenger the new champion? Looked at after 200, 400 and 600 pairs, so each look needs more than the usual 1.96
   standard errors (Pocock's limit for three looks, 2.5% one-sided). */
export const LOOKS = [200, 400, 600], LIMIT = 2.289
export function decide(rows, last = false) {
  const v = verdict(rows); if (!v.pairs) return { ...v, say: 'more' }
  const z = v.se ? (v.networkScore - 50) / v.se : Math.sign(v.networkScore - 50) * 99
  return { ...v, z: +z.toFixed(2), say: z > LIMIT ? 'promote' : v.networkScore <= 50 || last ? 'keep' : 'more' }
}

/* Self-play: which pilots meet, how hard a squadron thinks, and when it tries another move. */
export const FULL = .25, TRY = .4   // together one move in ten
export function pilots(u, older) { return u < .7 ? ['net', 'net'] : u < .9 ? ['net', older && u < .8 ? 'old' : 'search'] : ['net', 'heur'] }
const mean = v => v.reduce((a, b) => a + b, 0) / v.length
/* Another candidate that the shared dice can't tell from the best one, or null. */
export function another(list, best, r) {
  const near = list.filter(c => {
    if (c === best) return false
    const n = Math.min(c.vals?.length || 0, best.vals?.length || 0); if (n < 2) return false
    const d = Array.from({ length: n }, (_, i) => c.vals[i] - best.vals[i]), m = mean(d)
    return m > -Math.sqrt(d.reduce((a, x) => a + (x - m) ** 2, 0) / (n - 1) / n)
  })
  return near.length ? near[Math.floor(r() * near.length)] : null
}
export { mean }

/* The missions of the next generation: every one at least once, more often where the network predicts worst. */
export function missionList(all, byScen) {
  const seen = Object.values(byScen || {}), n = seen.reduce((a, x) => a + x[1], 0); if (!n) return all
  const avg = seen.reduce((a, x) => a + x[0] * x[1], 0) / n
  return all.flatMap(s => { const [l, k] = byScen[s] || [avg, 0], loss = (l * k + avg * 40) / (k + 40); return Array(Math.max(1, Math.min(5, Math.round(2 * (loss / avg) ** 2)))).fill(s) })
}

/* Tuned games fade: half of them in generation 1, a quarter in 2, and so on. The files kept later are among those kept earlier. */
export function tunedShare(file, gen) { return parseInt(createHash('sha256').update(file).digest('hex').slice(0, 8), 16) / 2 ** 32 < .5 ** gen }
