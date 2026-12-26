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
  return { net, id: createHash('sha256').update(text).digest('hex').slice(0, 12) }
}

/* Every search copy flies the tuned mind for both sides, so the network is told so. */
export function position(snap, first, rec) { return { ...rec, minds: ['sharp', 'sharp'], terrain: snap.terrain, vp: [0, 0], result: '', snaps: [first ?? snap, snap] } }
export function value(net, rec) {
  const e = F.encode(rec, rec.snaps.length - 1), o = evaluate(net, e.ents, e.glob, e.scen, null, e.ctx)
  return worth(o.probs[0], o.probs[2], o.margin)
}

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
