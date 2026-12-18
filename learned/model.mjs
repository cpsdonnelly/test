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
import { pairs as pairRelations, PAIR_N, T_SHIP, T_SALVO, T_WAVE, T_MINE, ruleIndex } from './features.mjs'

export const PAIR_HIDDEN = 16

// group of each entity for pooling: 0 ours, 1 theirs, -1 neither (blast markers and terrain)
export function groups(ents) { return ents.map(r => (r[0] === T_SHIP || r[0] === T_SALVO || r[0] === T_WAVE || r[0] === T_MINE) ? (r[1] ? 0 : 1) : -1) }

// dense layer over n rows: out[n x b] = X[n x a] W[a x b] (+ bias). Rows of the entity inputs are mostly zeros
// (one-hot slots), so zero inputs are skipped. Sums run in the same order as a plain row-by-row product
function matmul(X, n, a, W, b, bias, out) {
  for (let i = 0; i < n; i++) {
    const o = i * b; if (bias) for (let j = 0; j < b; j++) out[o + j] = bias[j]; else out.fill(0, o, o + b)
    for (let k = 0; k < a; k++) { const v = X[i * a + k]; if (v === 0) continue; const r = k * b; for (let j = 0; j < b; j++) out[o + j] += v * W[r + j] }
  }
  return out
}
// the same product with W given transposed (WT[b x a]), each output summed in one running total: faster for dense
// inputs. The sum order over k is the same as matmul's, so results match it exactly
function matmulT(X, n, a, WT, b, bias, out) {
  for (let i = 0; i < n; i++) {
    const xo = i * a, o = i * b
    for (let j = 0; j < b; j++) { const wo = j * a; let acc = bias ? bias[j] : 0; for (let k = 0; k < a; k++) acc += X[xo + k] * WT[wo + k]; out[o + j] = acc }
  }
  return out
}
const transposed = new WeakMap()
function T(W, a, b) { let t = transposed.get(W); if (!t) { t = new Float64Array(a * b); for (let k = 0; k < a; k++) for (let j = 0; j < b; j++) t[j * a + k] = W[k * b + j]; transposed.set(W, t) } return t }
function relu(a, n = a.length) { for (let i = 0; i < n; i++) if (a[i] < 0) a[i] = 0; return a }
function norm(X, n, D, g, b, out) {
  for (let i = 0; i < n; i++) {
    const o = i * D; let m = 0; for (let j = 0; j < D; j++) m += X[o + j]; m /= D
    let s = 0; for (let j = 0; j < D; j++) s += (X[o + j] - m) ** 2; s = 1 / Math.sqrt(s / D + 1e-5)
    for (let j = 0; j < D; j++) out[o + j] = (X[o + j] - m) * s * g[j] + b[j]
  }
  return out
}

// net: { cfg: {F, GLOB_N, D, H, L, E, SCEN}, w: { name: Float32Array } } as loaded by load()
export function evaluate(net, ents, glob, scen, rel = null, ctx = null) {
  const { F, GLOB_N, D, H, L, E } = net.cfg, w = net.w, n = ents.length, dh = D / H, sq = Math.sqrt(dh)
  // the context (train.mjs makeNet): global row + scenario code + rule-combination code, two layers with a skip
  // ctx (features.mjs context): [family, sub-family, our faction, our list, their faction, their list]; nested codes add
  const c = ctx ?? [0, 0, 0, 0, 0, 0], combo = ruleIndex(glob), gin = new Float64Array(GLOB_N + 4 * E); for (let i = 0; i < GLOB_N; i++) gin[i] = glob[i]
  for (let i = 0; i < E; i++) {
    gin[GLOB_N + i] = w.fam_E[c[0] * E + i] + w.sub_E[c[1] * E + i] + w.scen_E[scen * E + i]; gin[GLOB_N + E + i] = w.combo_E[combo * E + i]
    gin[GLOB_N + 2 * E + i] = w.fac_E[c[2] * E + i] + w.list_E[c[3] * E + i]; gin[GLOB_N + 3 * E + i] = w.fac_E[c[4] * E + i] + w.list_E[c[5] * E + i]
  }
  const g = relu(matmul(gin, 1, GLOB_N + 4 * E, w.g_W, D, w.g_b, new Float64Array(D))), g2 = relu(matmul(g, 1, D, w.g2_W, D, w.g2_b, new Float64Array(D)))
  for (let j = 0; j < D; j++) g[j] += g2[j]
  const gate = matmul(g, 1, D, w.gate_W, D, null, new Float64Array(D)); for (let j = 0; j < D; j++) gate[j] = 1 + Math.tanh(gate[j])
  const X = new Float64Array(n * F); for (let i = 0; i < n; i++) for (let j = 0; j < F; j++) X[i * F + j] = ents[i][j]
  const e = relu(matmul(X, n, F, w.in_W, D, w.in_b, new Float64Array(n * D)))
  for (let i = 0; i < n; i++) for (let j = 0; j < D; j++) e[i * D + j] = e[i * D + j] * gate[j] + g[j]
  if (L > 0 && n) {
    rel ??= pairRelations(ents)
    const pc = matmul(g, 1, D, w.pair_C, PAIR_HIDDEN, null, new Float64Array(PAIR_HIDDEN)), pb = Float64Array.from(w.pair_b1, (v, j) => v + pc[j])
    const nn = n * n, hid = relu(matmul(rel, nn, PAIR_N, w.pair_W1, PAIR_HIDDEN, pb, new Float64Array(nn * PAIR_HIDDEN)))
    const bias = matmul(hid, nn, PAIR_HIDDEN, w.pair_W2, H, w.pair_b2, new Float64Array(nn * H))
    const h = new Float64Array(n * D), q = new Float64Array(n * D), k = new Float64Array(n * D), v = new Float64Array(n * D), att = new Float64Array(n * D)
    const o = new Float64Array(n * D), f1 = new Float64Array(n * 2 * D), s = new Float64Array(n)
    const qh = new Float64Array(n * dh), kh = new Float64Array(n * dh), vh = new Float64Array(n * dh), oh = new Float64Array(dh)
    for (let l = 0; l < L; l++) {
      const P = x => w['l' + l + '_' + x]
      norm(e, n, D, P('ln1_g'), P('ln1_b'), h); matmulT(h, n, D, T(P('Wq'), D, D), D, null, q); matmulT(h, n, D, T(P('Wk'), D, D), D, null, k); matmulT(h, n, D, T(P('Wv'), D, D), D, null, v)
      att.fill(0)
      for (let hd = 0; hd < H; hd++) {
        const c0 = hd * dh
        // this head's columns, gathered so the inner loops run over contiguous memory
        for (let i = 0; i < n; i++) for (let c = 0; c < dh; c++) { qh[i * dh + c] = q[i * D + c0 + c]; kh[i * dh + c] = k[i * D + c0 + c]; vh[i * dh + c] = v[i * D + c0 + c] }
        for (let i = 0; i < n; i++) {
          let mx = -Infinity; const qi = i * dh, bi = i * n * H + hd
          for (let j = 0; j < n; j++) { const kj = j * dh; let d = 0; for (let c = 0; c < dh; c++) d += qh[qi + c] * kh[kj + c]; const z = d / sq + bias[bi + j * H]; s[j] = z; if (z > mx) mx = z }
          let z = 0; for (let j = 0; j < n; j++) { s[j] = Math.exp(s[j] - mx); z += s[j] }
          oh.fill(0); for (let j = 0; j < n; j++) { const a = s[j] / z, vj = j * dh; for (let c = 0; c < dh; c++) oh[c] += a * vh[vj + c] }
          const ai = i * D + c0; for (let c = 0; c < dh; c++) att[ai + c] = oh[c]
        }
      }
      matmulT(att, n, D, T(P('Wo'), D, D), D, null, o); for (let i = 0; i < n * D; i++) e[i] += o[i]
      norm(e, n, D, P('ln2_g'), P('ln2_b'), h); relu(matmulT(h, n, D, T(P('f1_W'), D, 2 * D), 2 * D, P('f1_b'), f1)); matmulT(f1, n, 2 * D, T(P('f2_W'), 2 * D, D), D, P('f2_b'), o)
      for (let i = 0; i < n * D; i++) e[i] += o[i]
    }
  }
  const eN = norm(e, n, D, w.lnf_g, w.lnf_b, new Float64Array(n * D))
  // per side: mean, max and sum / 10 of its pieces (the sum lets fleet totals through: salvo strength, bays, mines); then the context
  const grp = groups(ents), pool = new Float64Array(7 * D)
  for (const side of [0, 1]) {
    let cnt = 0; const base = side * 3 * D
    for (let j = 0; j < D; j++) pool[base + D + j] = -Infinity
    for (let i = 0; i < n; i++) if (grp[i] === side) { cnt++; for (let j = 0; j < D; j++) { const x = eN[i * D + j]; pool[base + j] += x; if (x > pool[base + D + j]) pool[base + D + j] = x } }
    for (let j = 0; j < D; j++) { pool[base + 2 * D + j] = pool[base + j] / 10; pool[base + j] = cnt ? pool[base + j] / cnt : 0; if (!cnt) pool[base + D + j] = 0 }
  }
  for (let j = 0; j < D; j++) pool[6 * D + j] = g[j]
  const z = relu(matmul(pool, 1, 7 * D, w.h_W, D, w.h_b, new Float64Array(D))), margin = matmul(z, 1, D, w.m_W, 1, w.m_b, new Float64Array(1))[0], logits = matmul(z, 1, D, w.r_W, 3, w.r_b, new Float64Array(3))
  const mx = Math.max(...logits), ex = Array.from(logits, v => Math.exp(v - mx)), sum = ex.reduce((a, b) => a + b, 0)
  return { margin, logits: Array.from(logits), probs: ex.map(v => v / sum) }   // probs: win, draw, loss for the side to act
}

// a saved network (train.mjs writes { cfg, w: { name: { shape, data } } }) ready for evaluate()
export function load(json) { const o = typeof json === 'string' ? JSON.parse(json) : json; return { cfg: o.cfg, w: Object.fromEntries(Object.entries(o.w).map(([k, v]) => [k, Float64Array.from(v.data)])) } }
