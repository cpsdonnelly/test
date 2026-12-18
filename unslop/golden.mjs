// Determinism harness (unslop branch). Plays a fixed set of seeded headless games, one scenario per
// fresh process with one worker, and prints a fingerprint of each game's final state.
//   node unslop/golden.mjs record  -> writes unslop/golden.txt
//   node unslop/golden.mjs check   -> replays and compares with unslop/golden.txt; exit 1 on any difference
// A pure refactor step must pass `check`. A step that fixes a rule disagreement re-records, and says so.
import { execFileSync } from 'child_process'
import fs from 'fs'
const dir = new URL('..', import.meta.url).pathname
const SCENS = (process.env.GOLDEN_SCENS || 'iyanden clash fleet engage raid daemon131 blockade chance assault parol132 bait navigate domination storm convoy clashline ambush rear spaceport rescue surprise136 alien135 purge strike escalation docks breaker mach pelu hidden gauntlet fan10001 fan10141 fan10266 fan30016 fan40006 fan50036 fan60005 fan60502 fan80026 fan80521 fan90056 fan90149').split(' ')
const lines = []
for (const scen of SCENS) {
  let out = ''
  try {
    out = execFileSync('node', ['sharpbench.mjs', 'compare', 'sharp', 'heur', process.env.GOLDEN_PAIRS || '4', 'golden'], { cwd: dir, encoding: 'utf8',
      env: { ...process.env, GOLDEN: '1', SCENS: scen, WORKERS: '1', MATCHES: process.env.GOLDEN_MATCHES || 'gothic,incursion' },
      stdio: ['ignore', 'pipe', 'pipe'], timeout: 900000, maxBuffer: 1 << 28 })
  } catch (e) { out = (e.stdout || '') ; lines.push(`ERROR ${scen} ${String(e.stderr || e.message).split('\n').find(l => /Error/.test(l)) || 'failed'}`) }
  for (const l of out.split('\n')) if (l.startsWith('GOLDEN ')) lines.push(l.slice(7))
  process.stderr.write(`${scen}: ${out.split('\n').filter(l => l.startsWith('GOLDEN ')).length} games\n`)
}
const file = new URL('./golden.txt', import.meta.url)
if (process.argv[2] === 'record') { fs.writeFileSync(file, lines.join('\n') + '\n'); console.log(`recorded ${lines.length} games`); process.exit(0) }
const want = fs.readFileSync(file, 'utf8').trim().split('\n'), got = lines
let bad = 0
for (let i = 0; i < Math.max(want.length, got.length); i++) if (want[i] !== got[i]) {
  bad++; if (bad <= 5) console.log(`DIFF game ${i}\n  want ${(want[i] || '(none)').slice(0, 300)}\n  got  ${(got[i] || '(none)').slice(0, 300)}`)
}
console.log(bad ? `${bad} of ${want.length} games differ` : `all ${want.length} games match`)
process.exit(bad ? 1 : 0)
