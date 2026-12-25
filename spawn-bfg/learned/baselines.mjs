// The baselines the network has to beat (learned/DESIGN.md, flaw 10), fitted on train, reported on val and test:
//   const   the training mean margin and the training result frequencies
//   vp      current VP margin only (a line for the margin, a 3-way logistic for win/draw/loss)
//   scen    the training results of the same scenario and role (attacker or not): what the scenario alone predicts
//   linear  about 30 hand features per position (strength alive per side, crippled, guns, ordnance, turn, VP), plus
//           the scenario and role as indicators, so the network is not credited with knowing the scenario
//   node learned/baselines.mjs <exportDir>
import { loadAll } from './data.mjs'
import { COMBOS, SCENARIOS, ruleIndex } from './features.mjs'

const root = process.argv[2]
if (!root) { console.error('usage: node learned/baselines.mjs <exportDir>'); process.exit(1) }
const D = loadAll(root)

// entity row columns (features.mjs): type 0, ours 1, z 3, battery per arc 6-9, lances 10-13, hull fraction 18,
// crippled 20, escort 21, points share 34, torpedoes 35, bays 36
function hand(S, i) {
  const f = [], side = [[], []]
  for (const r of S.rows(i)) if (r[0] === 0) side[r[1] ? 0 : 1].push(r)
  const salvos = [0, 0]; for (const r of S.rows(i)) if (r[0] === 1 || r[0] === 2) salvos[r[1] ? 0 : 1]++
  for (const s of [0, 1]) {
    const rs = side[s], sum = g => rs.reduce((a, r) => a + g(r), 0)
    f.push(rs.length / 20, sum(r => r[34]), sum(r => r[34] * r[18]), sum(r => r[34] * r[20]), sum(r => r[6] + r[7] + r[8] + r[9]) / 5,
      sum(r => r[10] + r[11] + r[12] + r[13]) / 3, sum(r => r[35]), sum(r => r[36]), rs.length ? sum(r => r[3]) / rs.length : 0, salvos[s] / 5)
  }
  const g = S.globRow(i); f.push(...g.slice(0, 7), g[2] - g[3])
  return f
}
const vpOnly = (S, i) => { const g = S.globRow(i); return [g[2] - g[3]] }
const NSC = SCENARIOS.length + 1, scenRole = (S, i) => { const o = Array(NSC * 2).fill(0); o[S.scen[i] * 2 + (S.globRow(i)[6] ? 1 : 0)] = 1; return o }
const handScen = (S, i) => [...hand(S, i), ...scenRole(S, i)]

function solve(A, b) {                                   // Gaussian elimination with partial pivoting
  const n = b.length, M = A.map((r, i) => [...r, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]; const d = M[c][c] || 1e-12
    for (let r = 0; r < n; r++) if (r !== c) { const k = M[r][c] / d; for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j] }
  }
  return M.map((r, i) => r[n] / (r[i] || 1e-12))
}
function ridge(X, y, lam = 1e-3) {                       // least squares with a small penalty, intercept unpenalised
  const k = X[0].length + 1, A = Array.from({ length: k }, () => Array(k).fill(0)), b = Array(k).fill(0)
  for (let i = 0; i < X.length; i++) { const x = [1, ...X[i]]; for (let a = 0; a < k; a++) { b[a] += x[a] * y[i]; for (let c = 0; c < k; c++) A[a][c] += x[a] * x[c] } }
  for (let a = 1; a < k; a++) A[a][a] += lam * X.length
  return solve(A, b)
}
function logistic3(X, y, epochs = 400, lr = .5, lam = 1e-3) {   // softmax regression for win/draw/loss, by gradient descent
  const k = X[0].length + 1, W = Array.from({ length: 3 }, () => Array(k).fill(0)), n = X.length
  for (let e = 0; e < epochs; e++) {
    const G = Array.from({ length: 3 }, () => Array(k).fill(0))
    for (let i = 0; i < n; i++) {
      const x = [1, ...X[i]], p = soft(W.map(w => w.reduce((a, v, j) => a + v * x[j], 0)))
      for (let c = 0; c < 3; c++) { const d = p[c] - (y[i] === c ? 1 : 0); for (let j = 0; j < k; j++) G[c][j] += d * x[j] }
    }
    for (let c = 0; c < 3; c++) for (let j = 0; j < k; j++) W[c][j] -= lr * (G[c][j] / n + (j ? lam * W[c][j] : 0))
  }
  return W
}
function soft(z) { const m = Math.max(...z), e = z.map(v => Math.exp(v - m)), s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s) }

// RMSE of the margin, log loss and accuracy of win/draw/loss
function score(pm, pr, S) {
  let se = 0, ll = 0, ok = 0
  for (let i = 0; i < S.n; i++) {
    se += (pm[i] - S.margin[i]) ** 2; const p = pr[i]; ll -= Math.log(Math.max(1e-9, p[S.result[i]]))
    if (p.indexOf(Math.max(...p)) === S.result[i]) ok++
  }
  return { rmse: +Math.sqrt(se / S.n).toFixed(4), logloss: +(ll / S.n).toFixed(4), acc: +(ok / S.n).toFixed(3) }
}

const T = D.train, out = {}
const evalSets = ['val', 'test', 'holdout'].filter(s => D[s])
// const
{ const m = T.margin.reduce((a, b) => a + b, 0) / T.n, f = [0, 0, 0]; for (const r of T.result) f[r]++; const p = f.map(v => (v + 1) / (T.n + 3))
  out.const = Object.fromEntries(evalSets.map(s => [s, score(Array(D[s].n).fill(m), Array(D[s].n).fill(p), D[s])])) }
// scen
{ const c = {}, key = (S, i) => (S.scen[i] * 2 + (S.globRow(i)[6] ? 1 : 0)) * COMBOS + ruleIndex(S.globRow(i)), cm = {}   // scenario x role x rule combination
  for (let i = 0; i < T.n; i++) { const k = key(T, i); (c[k] ??= [1, 1, 1])[T.result[i]]++; (cm[k] ??= [0, 0]); cm[k][0] += T.margin[i]; cm[k][1]++ }
  const pm = (S, i) => { const v = cm[key(S, i)]; return v ? v[0] / v[1] : 0 }, pr = (S, i) => { const f = c[key(S, i)] ?? [1, 1, 1], z = f[0] + f[1] + f[2]; return f.map(v => v / z) }
  out.scen = Object.fromEntries(['train', ...evalSets].map(s => [s, score(Array.from({ length: D[s].n }, (_, i) => pm(D[s], i)), Array.from({ length: D[s].n }, (_, i) => pr(D[s], i)), D[s])])) }
for (const [name, feat] of [['vp', vpOnly], ['linear', handScen]]) {
  const X = Array.from({ length: T.n }, (_, i) => feat(T, i)), mu = X[0].map((_, j) => X.reduce((a, x) => a + x[j], 0) / X.length)
  const sd = X[0].map((_, j) => Math.sqrt(X.reduce((a, x) => a + (x[j] - mu[j]) ** 2, 0) / X.length) || 1), z = x => x.map((v, j) => (v - mu[j]) / sd[j])
  const Xz = X.map(z), wm = ridge(Xz, Array.from(T.margin)), wr = logistic3(Xz, Array.from(T.result))
  const pred = (S, i) => { const x = [1, ...z(feat(S, i))]; return [x.reduce((a, v, j) => a + v * wm[j], 0), soft(wr.map(w => w.reduce((a, v, j) => a + v * x[j], 0)))] }
  out[name] = Object.fromEntries(['train', ...evalSets].map(s => { const P = Array.from({ length: D[s].n }, (_, i) => pred(D[s], i)); return [s, score(P.map(p => p[0]), P.map(p => p[1]), D[s])] }))
}
console.log(JSON.stringify({ positions: Object.fromEntries(['train', ...evalSets].map(s => [s, D[s].n])), ...out }, null, 1))
