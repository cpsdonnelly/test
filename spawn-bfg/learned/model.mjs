// The learned evaluation's forward pass in plain JavaScript: what the game runs (no TensorFlow in its download).
// train.mjs builds the same network in TensorFlow.js; test.mjs checks the two give the same outputs on the same
// positions. Any change here must be made there too, and the reverse.
//
// The network (learned/DESIGN.md, Part 3):
//   entity rows (features.encode) -> relu(x W_in + b) + the global vector g
//   g = relu([global row, scenario code] W_g + b), the scenario code a learned row per scenario
//   L pre-norm attention layers: scores q.k / sqrt(dh) plus a bias per head from the pair relations (features.pairs,
//   a 2-layer MLP shared by all layers), then a 2-layer feed-forward, both residual
//   final layer norm, then pooled: mean and max over our pieces (ships and ordnance), and over theirs
//   head: relu([pools, g] W_h + b) -> margin (one number) and win/draw/loss logits (three)
// With L = 0 it is a pooled per-entity network without attention: baseline (c) of the design.
import { pairs as pairRelations, PAIR_N, T_SHIP, T_SALVO, T_WAVE } from './features.mjs'

export const PAIR_HIDDEN = 16

// group of each entity for pooling: 0 ours, 1 theirs, -1 neither (blast markers and terrain)
export function groups(ents) { return ents.map(r => (r[0] === T_SHIP || r[0] === T_SALVO || r[0] === T_WAVE) ? (r[1] ? 0 : 1) : -1) }

const dense = (x, W, b, rows, cols) => { const o = new Float64Array(cols); for (let j = 0; j < cols; j++) o[j] = b ? b[j] : 0; for (let i = 0; i < rows; i++) { const v = x[i]; if (!v) continue; const off = i * cols; for (let j = 0; j < cols; j++) o[j] += v * W[off + j] } return o }
const relu = a => { for (let i = 0; i < a.length; i++) if (a[i] < 0) a[i] = 0; return a }
function norm(x, g, b) { const n = x.length; let m = 0; for (const v of x) m += v; m /= n; let s = 0; for (const v of x) s += (v - m) ** 2; s = 1 / Math.sqrt(s / n + 1e-5); const o = new Float64Array(n); for (let i = 0; i < n; i++) o[i] = (x[i] - m) * s * g[i] + b[i]; return o }

// net: { cfg: {F, GLOB_N, D, H, L, E, SCEN}, w: { name: Float32Array } } as loaded by load()
export function evaluate(net, ents, glob, scen, rel = null) {
  const { F, GLOB_N, D, H, L, E } = net.cfg, w = net.w, n = ents.length, dh = D / H
  const gin = new Float64Array(GLOB_N + E); for (let i = 0; i < GLOB_N; i++) gin[i] = glob[i]; for (let i = 0; i < E; i++) gin[GLOB_N + i] = w.scen_E[scen * E + i]
  const g = relu(dense(gin, w.g_W, w.g_b, GLOB_N + E, D))
  let e = ents.map(r => { const o = relu(dense(r, w.in_W, w.in_b, F, D)); for (let j = 0; j < D; j++) o[j] += g[j]; return o })
  if (L > 0 && n) {
    rel ??= pairRelations(ents)
    const bias = new Float64Array(n * n * H)
    for (let p = 0; p < n * n; p++) { const h1 = relu(dense(rel.subarray(p * PAIR_N, (p + 1) * PAIR_N), w.pair_W1, w.pair_b1, PAIR_N, PAIR_HIDDEN)); const h2 = dense(h1, w.pair_W2, w.pair_b2, PAIR_HIDDEN, H); for (let h = 0; h < H; h++) bias[p * H + h] = h2[h] }
    for (let l = 0; l < L; l++) {
      const P = k => w['l' + l + '_' + k], hN = e.map(x => norm(x, P('ln1_g'), P('ln1_b')))
      const q = hN.map(x => dense(x, P('Wq'), null, D, D)), k = hN.map(x => dense(x, P('Wk'), null, D, D)), v = hN.map(x => dense(x, P('Wv'), null, D, D))
      const att = Array.from({ length: n }, () => new Float64Array(D))
      for (let h = 0; h < H; h++) for (let i = 0; i < n; i++) {
        const s = new Float64Array(n); let mx = -Infinity
        for (let j = 0; j < n; j++) { let d = 0; for (let c = h * dh; c < (h + 1) * dh; c++) d += q[i][c] * k[j][c]; s[j] = d / Math.sqrt(dh) + bias[(i * n + j) * H + h]; if (s[j] > mx) mx = s[j] }
        let z = 0; for (let j = 0; j < n; j++) { s[j] = Math.exp(s[j] - mx); z += s[j] }
        for (let j = 0; j < n; j++) { const a = s[j] / z; for (let c = h * dh; c < (h + 1) * dh; c++) att[i][c] += a * v[j][c] }
      }
      e = e.map((x, i) => { const o = dense(att[i], P('Wo'), null, D, D); const y = new Float64Array(D); for (let j = 0; j < D; j++) y[j] = x[j] + o[j]; return y })
      e = e.map(x => { const h2 = norm(x, P('ln2_g'), P('ln2_b')), f = dense(relu(dense(h2, P('f1_W'), P('f1_b'), D, 2 * D)), P('f2_W'), P('f2_b'), 2 * D, D); const y = new Float64Array(D); for (let j = 0; j < D; j++) y[j] = x[j] + f[j]; return y })
    }
  }
  e = e.map(x => norm(x, w.lnf_g, w.lnf_b))
  const grp = groups(ents), pool = new Float64Array(5 * D)
  for (const side of [0, 1]) {
    const mine = e.filter((_, i) => grp[i] === side), base = side * 2 * D
    if (!mine.length) continue
    for (let j = 0; j < D; j++) { let s = 0, m = -Infinity; for (const x of mine) { s += x[j]; if (x[j] > m) m = x[j] } pool[base + j] = s / mine.length; pool[base + D + j] = m }
  }
  for (let j = 0; j < D; j++) pool[4 * D + j] = g[j]
  const z = relu(dense(pool, w.h_W, w.h_b, 5 * D, D)), margin = dense(z, w.m_W, w.m_b, D, 1)[0], logits = dense(z, w.r_W, w.r_b, D, 3)
  const mx = Math.max(...logits), ex = Array.from(logits, v => Math.exp(v - mx)), sum = ex.reduce((a, b) => a + b, 0)
  return { margin, logits: Array.from(logits), probs: ex.map(v => v / sum) }   // probs: win, draw, loss for the side to act
}

// a saved network (train.mjs writes { cfg, w: { name: { shape, data } } }) ready for evaluate()
export function load(json) { const o = typeof json === 'string' ? JSON.parse(json) : json; return { cfg: o.cfg, w: Object.fromEntries(Object.entries(o.w).map(([k, v]) => [k, Float32Array.from(v.data)])) } }
