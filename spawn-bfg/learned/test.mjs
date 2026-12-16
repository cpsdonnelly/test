// Parity test: the game's forward pass (model.mjs, plain JavaScript) against the trainer's (train.mjs, TensorFlow.js)
// on the same positions with the same weights. They must agree to float precision, or the game is not running the
// network that was trained.
//   node learned/test.mjs <exportDir> [net.json]     (without net.json: a freshly initialised network)
import { readFileSync } from 'node:fs'
import { loadAll } from './data.mjs'
import { SCENARIOS } from './features.mjs'
import { evaluate, load } from './model.mjs'
import { makeNet, batch, forward, save } from './train.mjs'
const tf = await import(process.env.BACKEND && process.env.BACKEND !== 'node' ? '@tensorflow/tfjs' : '@tensorflow/tfjs-node')

const [root, file] = process.argv.slice(2), D = loadAll(root), S = D.val ?? D.train
let failed = 0
for (const L of file ? [null] : [0, 2]) {
  const net = file ? load(readFileSync(file, 'utf8')) : null
  const tnet = file ? { cfg: net.cfg, w: Object.fromEntries(Object.entries(net.w).map(([k, v]) => [k, tf.tensor(Float32Array.from(v), JSON.parse(readFileSync(file, 'utf8')).w[k].shape)])) }
    : makeNet({ F: D.meta.ENT_N, GLOB_N: D.meta.GLOB_N, D: 32, H: 4, L, E: 8, SCEN: SCENARIOS.length + 1 }, 7)
  const jnet = net ?? load(save(tnet))
  // positions of different sizes in one batch, so padding and masks are exercised
  const idx = Array.from({ length: Math.min(24, S.n) }, (_, i) => Math.floor(i * S.n / Math.min(24, S.n)))
  const t = batch(S, idx, tnet.cfg), o = forward(tnet, t), m = o.margin.dataSync(), lg = o.logits.dataSync()
  let worst = 0
  idx.forEach((i, b) => {
    const r = evaluate(jnet, S.rows(i), S.globRow(i), S.scen[i], null, S.ctxRow(i))
    worst = Math.max(worst, Math.abs(r.margin - m[b]), ...r.logits.map((v, c) => Math.abs(v - lg[b * 3 + c])))
  })
  const ok = worst < 1e-3; if (!ok) failed++
  console.log(JSON.stringify({ net: file || 'fresh L=' + L, positions: idx.length, maxEntities: t.N, worstDifference: +worst.toExponential(2), ok }))
  t.dispose()
}
process.exit(failed ? 1 : 0)
