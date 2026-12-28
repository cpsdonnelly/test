// Trains the learned evaluation in TensorFlow.js (learned/DESIGN.md). The network is the one in model.mjs, built
// here for training; test.mjs checks the two agree. Offline only: `cd learned && npm i` first.
//   node learned/train.mjs <exportDir> <outDir>
// Env: D (width, 96), H (heads, 4), L (attention layers, 4; 0 = the no-attention baseline), E (scenario code, 16),
// EPOCHS (10), CHUNKS (1: saves a pass), DECAY (1), BATCH (64), LR (0.001), SEED, BACKEND (node, the default, else wasm or cpu), CODE_L2 (0.01: how hard the
// codes below a parent are pulled to 0: a rule combination, a sub-family, a scenario, a fleet list. A level with few
// games leans on its parent: the axes' main effects, the family, the faction).
// Writes <outDir>/net.json (the best epoch on validation, for model.mjs) and <outDir>/report.json.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { loadAll } from './data.mjs'
import { pairs as pairRelations, PAIR_N, SCENARIOS, COMBOS, ruleIndex, CTX_SIZES } from './features.mjs'
import { groups, PAIR_HIDDEN } from './model.mjs'

const BACKEND = process.env.BACKEND || 'node'
const tf = BACKEND === 'node' ? await import('@tensorflow/tfjs-node') : await import('@tensorflow/tfjs')
if (BACKEND === 'wasm') { await import('@tensorflow/tfjs-backend-wasm'); await tf.setBackend('wasm') } else if (BACKEND === 'cpu') await tf.setBackend('cpu')
await tf.ready()

export function makeNet(cfg, seed = 1) {
  const { F, GLOB_N, D, H, L, E, SCEN } = cfg, w = {}
  let s = seed >>> 0 || 1; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) ^ Math.imul(s ^ (s >>> 13), 3266489917); return ((s >>> 0) + .5) / 4294967296 }
  const normal = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd())
  const mat = (name, r, c, scale = 1 / Math.sqrt(r)) => { w[name] = tf.variable(tf.tensor2d(Float32Array.from({ length: r * c }, () => normal() * scale), [r, c]), true) }
  const vec = (name, n, v = 0) => { w[name] = tf.variable(tf.fill([n], v), true) }
  mat('in_W', F, D); vec('in_b', D)
  // nested codes (features.mjs context): parents start random, children at 0 and stay near it under CODE_L2
  const zeros = (name, r) => { w[name] = tf.variable(tf.zeros([r, E]), true) }
  mat('fam_E', CTX_SIZES.fam, E, .1); zeros('sub_E', CTX_SIZES.sub); zeros('scen_E', SCEN); zeros('combo_E', COMBOS)
  mat('fac_E', CTX_SIZES.fac, E, .1); zeros('list_E', CTX_SIZES.list)
  // the context: the global row (which holds each rule axis's slots), the scenario's code and the rule combination's code,
  // through two layers, so it can learn interactions (this scenario under these rules), not only the sum of main effects
  mat('g_W', GLOB_N + 4 * E, D); vec('g_b', D); mat('g2_W', D, D, .5 / Math.sqrt(D)); vec('g2_b', D)
  // the context also steers how pairs of pieces are read (pair_C) and gates each piece's features (gate_W)
  mat('pair_C', D, PAIR_HIDDEN, .1 / Math.sqrt(D)); mat('gate_W', D, D, .1 / Math.sqrt(D))
  mat('pair_W1', PAIR_N, PAIR_HIDDEN); vec('pair_b1', PAIR_HIDDEN); mat('pair_W2', PAIR_HIDDEN, H, .1); vec('pair_b2', H)
  for (let l = 0; l < L; l++) {
    const p = 'l' + l + '_'; vec(p + 'ln1_g', D, 1); vec(p + 'ln1_b', D)
    for (const k of ['Wq', 'Wk', 'Wv']) mat(p + k, D, D); mat(p + 'Wo', D, D, .5 / Math.sqrt(D))
    vec(p + 'ln2_g', D, 1); vec(p + 'ln2_b', D); mat(p + 'f1_W', D, 2 * D); vec(p + 'f1_b', 2 * D); mat(p + 'f2_W', 2 * D, D, .5 / Math.sqrt(2 * D)); vec(p + 'f2_b', D)
  }
  vec('lnf_g', D, 1); vec('lnf_b', D); mat('h_W', 7 * D, D); vec('h_b', D); mat('m_W', D, 1, .1 / Math.sqrt(D)); vec('m_b', 1); mat('r_W', D, 3, .1 / Math.sqrt(D)); vec('r_b', 3)
  return { cfg, w }
}

// a batch of positions as tensors: rows padded to the batch's largest position, with masks
/* JUDGED (0 to 1): how much of the lesson is the search's own judgement of the position, where self-play saved one. The rest is how the game ended. */
const JUDGED = +(process.env.JUDGED || 0)
function lesson(S, i, share) {
  const r = [0, 0, 0]; r[S.result[i]] = 1; const q = share && S.judged && Number.isFinite(S.judged[i * 4]) ? S.judged.subarray(i * 4, i * 4 + 4) : null
  return q ? { r: r.map((v, k) => (1 - share) * v + share * q[k]), m: (1 - share) * S.margin[i] + share * q[3] } : { r, m: S.margin[i] }
}
export function batch(S, idx, cfg, share = 0) {
  const T = idx.map(i => lesson(S, i, share))
  const B = idx.length, R = idx.map(i => S.rows(i)), N = Math.max(1, ...R.map(r => r.length)), F = cfg.F
  const x = new Float32Array(B * N * F), real = new Float32Array(B * N), ours = new Float32Array(B * N), theirs = new Float32Array(B * N), pr = new Float32Array(B * N * N * PAIR_N)
  R.forEach((rows, b) => {
    const gp = groups(rows), rel = pairRelations(rows), n = rows.length
    rows.forEach((r, i) => { x.set(r, (b * N + i) * F); real[b * N + i] = 1; ours[b * N + i] = gp[i] === 0 ? 1 : 0; theirs[b * N + i] = gp[i] === 1 ? 1 : 0 })
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) pr.set(rel.subarray((i * n + j) * PAIR_N, (i * n + j + 1) * PAIR_N), ((b * N + i) * N + j) * PAIR_N)
  })
  const glob = new Float32Array(B * cfg.GLOB_N); idx.forEach((i, b) => glob.set(S.globRow(i), b * cfg.GLOB_N))
  return {
    B, N, x: tf.tensor3d(x, [B, N, F]), real: tf.tensor2d(real, [B, N]), ours: tf.tensor2d(ours, [B, N]), theirs: tf.tensor2d(theirs, [B, N]),
    pairs: tf.tensor4d(pr, [B, N, N, PAIR_N]), glob: tf.tensor2d(glob, [B, cfg.GLOB_N]), scen: tf.tensor1d(Int32Array.from(idx, i => S.scen[i]), 'int32'),
    combo: tf.tensor1d(Int32Array.from(idx, i => ruleIndex(S.globRow(i))), 'int32'), ctx: tf.tensor2d(Int32Array.from(idx.flatMap(i => S.ctxRow(i))), [B, 6], 'int32'),
    margin: tf.tensor2d(Float32Array.from(T, t => t.m), [B, 1]), result: tf.tensor2d(Float32Array.from(T.flatMap(t => t.r)), [B, 3]),
    dispose() { for (const k of ['x', 'real', 'ours', 'theirs', 'pairs', 'glob', 'scen', 'combo', 'ctx', 'margin', 'result']) this[k].dispose() },
  }
}

const norm = (x, g, b) => { const { mean, variance } = tf.moments(x, -1, true); return x.sub(mean).mul(tf.rsqrt(variance.add(1e-5))).mul(g).add(b) }
const lin = (x, W, b) => { const s = x.shape, o = tf.matMul(x.reshape([-1, s[s.length - 1]]), W); return (b ? o.add(b) : o).reshape([...s.slice(0, -1), W.shape[1]]) }

// the same network as model.mjs evaluate(), for a batch
export function forward(net, t) {
  const { D, H, L } = net.cfg, w = net.w, dh = D / H, { B, N } = t
  const col = k => tf.gather(t.ctx, k, 1).reshape([-1]), E_ = (tab, ix) => tf.gather(w[tab], ix)
  const sc = E_('fam_E', col(0)).add(E_('sub_E', col(1))).add(E_('scen_E', t.scen))
  const us = E_('fac_E', col(2)).add(E_('list_E', col(3))), them = E_('fac_E', col(4)).add(E_('list_E', col(5)))
  const g1 = tf.relu(lin(tf.concat([t.glob, sc, tf.gather(w.combo_E, t.combo), us, them], 1), w.g_W, w.g_b))
  const g = g1.add(tf.relu(lin(g1, w.g2_W, w.g2_b)))
  let e = tf.relu(lin(t.x, w.in_W, w.in_b)).mul(tf.tanh(lin(g, w.gate_W)).add(1).expandDims(1)).add(g.expandDims(1))
  if (L > 0) {
    const pc = lin(g, w.pair_C).reshape([B, 1, 1, -1])
    const bias = lin(tf.relu(lin(t.pairs, w.pair_W1, w.pair_b1).add(pc)), w.pair_W2, w.pair_b2).transpose([0, 3, 1, 2])
    const keyMask = t.real.sub(1).mul(1e9).reshape([B, 1, 1, N]), heads = x => x.reshape([B, N, H, dh]).transpose([0, 2, 1, 3])
    for (let l = 0; l < L; l++) {
      const P = k => w['l' + l + '_' + k], h = norm(e, P('ln1_g'), P('ln1_b'))
      const q = heads(lin(h, P('Wq'))), k = heads(lin(h, P('Wk'))), v = heads(lin(h, P('Wv')))
      const a = tf.softmax(tf.matMul(q, k, false, true).div(Math.sqrt(dh)).add(bias).add(keyMask))
      e = e.add(lin(tf.matMul(a, v).transpose([0, 2, 1, 3]).reshape([B, N, D]), P('Wo')))
      e = e.add(lin(tf.relu(lin(norm(e, P('ln2_g'), P('ln2_b')), P('f1_W'), P('f1_b'))), P('f2_W'), P('f2_b')))
    }
  }
  e = norm(e, w.lnf_g, w.lnf_b)
  const pool = m => { const m3 = m.expandDims(2), n = m.sum(1, true), sum = e.mul(m3).sum(1), mean = sum.div(n.maximum(1)), mx = e.add(m3.sub(1).mul(1e9)).max(1); return [mean, tf.where(n.greater(0).tile([1, D]), mx, tf.zerosLike(mx)), sum.div(10)] }
  const z = tf.relu(lin(tf.concat([...pool(t.ours), ...pool(t.theirs), g], 1), w.h_W, w.h_b))
  return { margin: lin(z, w.m_W, w.m_b), logits: lin(z, w.r_W, w.r_b) }
}

const CODE_L2 = +(process.env.CODE_L2 ?? process.env.COMBO_L2 ?? .01), CHILD = ['combo_E', 'sub_E', 'scen_E', 'list_E']
export const lossOf = (o, t, net) => { const l = tf.losses.huberLoss(t.margin, o.margin, undefined, .25).add(tf.losses.softmaxCrossEntropy(t.result, o.logits)); return net && CODE_L2 ? CHILD.reduce((a, k) => a.add(net.w[k].square().sum().mul(CODE_L2 / net.w[k].shape[0])), l) : l }

export function save(net) { return { cfg: net.cfg, w: Object.fromEntries(Object.entries(net.w).map(([k, v]) => [k, { shape: v.shape, data: Array.from(v.dataSync()) }])) } }

/* Once enough self-play games are held out, passes are judged on those alone: that is the play the network will see. */
const ENOUGH = 500
function exam(S) { const all = Array.from({ length: S.n }, (_, i) => i), own = S.own ? all.filter(i => S.own[i]) : []; return own.length >= ENOUGH ? own : all }
function measure(net, S, size, missions = null) {
  const on = exam(S)
  let se = 0, ll = 0, ok = 0; const by = {}
  for (let s = 0; s < on.length; s += size) {
    const idx = on.slice(s, s + size), t = batch(S, idx, net.cfg)
    const [m, lp] = tf.tidy(() => { const o = forward(net, t); return [o.margin.dataSync(), tf.logSoftmax(o.logits).dataSync()] })
    idx.forEach((i, b) => { se += (m[b] - S.margin[i]) ** 2; ll -= lp[b * 3 + S.result[i]]; const m0 = by[S.scen[i]] ??= [0, 0]; m0[0] -= lp[b * 3 + S.result[i]]; m0[1]++; const p = lp.slice(b * 3, b * 3 + 3); if (p.indexOf(Math.max(...p)) === S.result[i]) ok++ })
    t.dispose()
  }
  if (missions) for (const [k, [l, n]] of Object.entries(by)) missions[SCENARIOS[k]] = [+(l / n).toFixed(4), n]
  return { rmse: +Math.sqrt(se / on.length).toFixed(4), logloss: +(ll / on.length).toFixed(4), acc: +(ok / on.length).toFixed(3) }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [root, out] = process.argv.slice(2)
  if (!root || !out) { console.error('usage: node learned/train.mjs <exportDir> <outDir>'); process.exit(1) }
  mkdirSync(out, { recursive: true })
  const Dd = loadAll(root), env = k => process.env[k]
  const cfg = { F: Dd.meta.ENT_N, GLOB_N: Dd.meta.GLOB_N, D: +(env('D') || 96), H: +(env('H') || 4), L: +(env('L') ?? 4), E: +(env('E') || 16), SCEN: SCENARIOS.length + 1 }
  const EPOCHS = +(env('EPOCHS') || 10), BATCH = +(env('BATCH') || 64), seed = +(env('SEED') || 1)
  const restore = o => { if (JSON.stringify(o.cfg) !== JSON.stringify(cfg)) throw Error('that network has another shape: ' + JSON.stringify(o.cfg)); for (const [k, v] of Object.entries(net.w)) { const t = tf.tensor(Float32Array.from(o.w[k].data), v.shape); v.assign(t); t.dispose() } }
  /* INIT=net.json carries on from a trained network. Each finished pass is saved, so a stopped run resumes with the same command. */
  const done = existsSync(out + '/report.json') && existsSync(out + '/last.json') ? JSON.parse(readFileSync(out + '/report.json', 'utf8')) : null
  const net = makeNet(cfg, seed), opt = tf.train.adam(+(env('LR') || 1e-3)), report = done ?? { cfg, backend: tf.getBackend(), init: env('INIT') || null, epochs: [] }
  if (done) restore(JSON.parse(readFileSync(out + '/last.json', 'utf8'))); else if (env('INIT')) restore(JSON.parse(readFileSync(env('INIT'), 'utf8')))
  const knows = Dd.meta.selfplay || env('INIT') && JSON.parse(readFileSync(env('INIT'), 'utf8')).knows?.includes('search') ? ['sharp', 'heur', 'search'] : ['sharp', 'heur']
  report.judged = JUDGED
  let s = seed; const rnd = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) ^ Math.imul(s ^ (s >>> 13), 3266489917)) >>> 0) / 4294967296
  // PART (0 to 1) trains on that share of the training games, whole games at a time; val and test never change
  const PART = +(env('PART') || 1), inPart = i => ((Math.imul(Dd.train.game[i] + 1, 2654435761) >>> 0) / 4294967296) < PART
  const pool = Array.from({ length: Dd.train.n }, (_, i) => i).filter(inPart); report.part = PART; report.positions = pool.length
  /* The starting network is scored first, on the same games as every pass after it. */
  if (!done && env('INIT')) { report.start = { val: measure(net, Dd.val, 128), ...(Dd.test?.n ? { test: measure(net, Dd.test, 128) } : {}) }; console.log('start', JSON.stringify(report.start)) }
  let best = Math.min(Infinity, ...report.epochs.map(e => e.val.rmse ** 2 + e.val.logloss))
  /* CHUNKS=4 saves and scores the network four times a pass. DECAY=0.1 brings the learning rate down in a straight line to a tenth by the end. */
  const CHUNKS = +(env('CHUNKS') || 1), DECAY = +(env('DECAY') || 1), rate = opt.learningRate, steps = Math.ceil(pool.length / BATCH) * EPOCHS
  let order, pass = -1; report.chunks = CHUNKS; report.decay = DECAY
  for (let ep = report.epochs.length; ep < EPOCHS * CHUNKS; ep++) {
    const now = Math.floor(ep / CHUNKS), t0 = Date.now(), share = k => Math.round(order.length / BATCH * k / CHUNKS) * BATCH; let sum = 0, nb = 0
    if (now !== pass) { pass = now; s = seed + pass * 7919; order = pool.slice().sort(() => rnd() - .5) }
    for (let k = share(ep % CHUNKS), end = ep % CHUNKS === CHUNKS - 1 ? order.length : share(ep % CHUNKS + 1); k < end; k += BATCH) {
      opt.learningRate = rate * (1 - (1 - DECAY) * Math.min(1, (pass * order.length + k) / BATCH / steps))
      const t = batch(Dd.train, order.slice(k, k + BATCH), cfg, JUDGED)
      const l = opt.minimize(() => lossOf(forward(net, t), t, net), true); sum += l.dataSync()[0]; l.dispose(); t.dispose(); nb++
    }
    const missions = {}, val = measure(net, Dd.val, 128, missions), row = { epoch: ep, trainLoss: +(sum / nb).toFixed(4), val, secs: +((Date.now() - t0) / 1000).toFixed(1) }
    const v = val.rmse ** 2 + val.logloss
    if (v < best) { best = v; writeFileSync(out + '/net.json', JSON.stringify({ ...save(net), knows })); row.saved = true; report.missions = missions; if (Dd.test?.n) report.test = row.test = measure(net, Dd.test, 128) }
    report.epochs.push(row); console.log(JSON.stringify(row))
    writeFileSync(out + '/last.json', JSON.stringify(save(net))); writeFileSync(out + '/report.json', JSON.stringify(report, null, 1))
  }
  writeFileSync(out + '/report.json', JSON.stringify(report, null, 1))
}
