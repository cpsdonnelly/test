// One-click runner for the three AI trainers. Use the start files next to it (tuning.sh / tuning.bat etc.),
// or: node training/run.mjs <tuning|evaluation|fleet-builder> [--quick] [--game <folder>] [--list <fleet list>]
// --quick runs a tiny version (a few minutes) to check everything works before a long run.
// Results go to training/runs/<job>/. Long runs can be stopped with Ctrl+C and resumed by starting them again.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync } from 'node:fs'
import { cpus, totalmem } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2), job = args[0]
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null }
const quick = args.includes('--quick')
const say = s => console.log('\n=== ' + s)
const fail = s => { console.error('\nSTOPPED: ' + s); process.exit(1) }

if (!['tuning', 'evaluation', 'fleet-builder'].includes(job)) fail('say which trainer: tuning, evaluation or fleet-builder')
if (+process.versions.node.split('.')[0] < 20) fail('Node.js 20 or newer is needed. Get it from https://nodejs.org (the LTS version), then try again.')

const game = resolve(opt('game') || join(here, '..', 'spawn-bfg'))
if (!existsSync(join(game, 'sharpbench.mjs'))) fail('no game code found at ' + game + '. Put this folder next to spawn-bfg, or pass --game <folder>.')
const out = join(here, 'runs', job + (quick ? '-quick' : '')); mkdirSync(out, { recursive: true })
// about 400 MB per game worker; leave one core for the computer
const workers = String(Math.max(1, Math.min(cpus().length - 1, Math.floor(totalmem() / 4e8) - 1)))
const base = { NO_CHECKS: '1', VARIED: '1', WINW: '3', WORKERS: workers }

function run(what, cmd, env = {}, cwd = game, optional = false) {
  say(what)
  const r = spawnSync(process.execPath, cmd, { cwd, stdio: 'inherit', env: { ...process.env, ...base, ...env } })
  if (r.status !== 0 && optional) { console.log('(skipped: ' + what + ' needs more data)'); return }
  if (r.status !== 0) fail(what + ' did not finish (exit code ' + r.status + '). The messages above say why.')
}
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'

console.log(`Trainer: ${job}${quick ? ' (quick check)' : ''}\nGame code: ${game}\nResults: ${out}\nGames at once: ${workers}`)

if (job === 'tuning') {
  // shared weights first, from the live Hard AI, on finished missions: 100 updates of 2,000 games, positions saved for
  // the evaluation trainer, then a comparison with live Hard on fresh battles (the same run as spawn-bfg/tools/tune-sharp.sh)
  // A run made by an older version of the trainer can't be continued: keep it under another name and start afresh
  const ledger = join(out, 'ledger.ndjson'), version = /version='([^']+)'/.exec(readFileSync(join(game, 'pilotTune.mjs'), 'utf8'))?.[1]
  if (existsSync(ledger) && version && !readFileSync(ledger, 'utf8').slice(0, 200).includes('"pilot":"' + version + '"')) {
    const old = out + '-old-' + Date.now(); renameSync(out, old); mkdirSync(out)
    console.log('The trainer has changed since your last run. That run is kept in ' + old + ' and a new one starts now.')
  }
  const stage = { PILOT_STAGE: 'base', START: 'hard', GOALW: '2' }
  const env = quick ? { SCENS: 'raid fleet', MATCHES: 'random:4', SNAP: join(out, 'snaps'), ...stage }
                    : { SHARP922: '1', SCENS: 'all', MATCHES: 'random:100', OPP: 'mix', SNAP: join(out, 'snaps'), SNAPRATE: '24', ...stage }
  run('Tuning Sharp (stop any time with Ctrl+C; start again to resume)', ['sharpbench.mjs', 'tune', quick ? '2' : '100', quick ? '1' : '5', join(out, 'ledger.ndjson')], env)
  run('Checking which weights have settled', [join(game, 'audit', 'settleTest.mjs'), join(out, 'ledger.ndjson')], {}, game, true)
  run('Comparing the result with the live Hard AI on fresh battles', ['sharpbench.mjs', 'holdout', quick ? '1' : '5', join(out, 'ledger.ndjson')], { ...env, SNAP: '' })
  console.log('\nDone. "adopt" above says whether the tuned weights beat the live Hard AI. Weights: ' + join(out, 'ledger.ndjson.result') + '. Saved positions for the evaluation trainer: ' + join(out, 'snaps'))
}

if (job === 'evaluation') {
  const snaps = opt('snaps') || (quick ? [join(out, 'snaps')] : [join(here, 'runs', 'tuning', 'snaps'), join(out, 'snaps')]).find(d => existsSync(d) && readdirSync(d).length)
  const learned = join(game, 'learned')
  if (!existsSync(join(learned, 'node_modules', '@tensorflow'))) {
    say('Installing TensorFlow.js (once)')
    const r = spawnSync(npm, ['install', '--no-audit', '--no-fund'], { cwd: learned, stdio: 'inherit', shell: process.platform === 'win32' })
    if (r.status !== 0) fail('could not install TensorFlow.js. Check your internet connection and try again.')
  }
  let dir = snaps
  if (!dir) {
    dir = join(out, 'snaps')
    run('No saved positions yet: recording a batch of games', ['sharpbench.mjs', 'compare', 'sharp', 'heur', quick ? '2' : '4', 'data1'],
      { SNAP: dir, SNAPRATE: '1', SCENS: quick ? 'raid fleet' : 'all', MATCHES: quick ? 'random:40' : 'random:60' })
  }
  const arrays = join(out, 'arrays'), net = join(out, 'net')
  run('Turning saved games into training data', ['learned/export.mjs', dir, arrays])
  run('Measuring the simple baselines the network has to beat', ['learned/baselines.mjs', arrays])
  run('Training the network', ['learned/train.mjs', arrays, net], quick ? { D: '32', L: '1', EPOCHS: '1' } : { D: '96', L: '4', EPOCHS: '10' })
  run('Checking the game reads the network the same way', ['learned/test.mjs', arrays, join(net, 'net.json')])
  console.log('\nDone. Network: ' + join(net, 'net.json') + '. Compare its scores above with the baselines: it is only useful if it beats them.')
}

if (job === 'fleet-builder') {
  const list = opt('list') || 'gothic'
  const env = quick ? { SCENS: 'raid fleet', MATCHES: 'random:4' } : { SCENS: 'all', MATCHES: 'random:100', OPP: 'mix' }
  run('Tuning fleet-building preferences (stop any time with Ctrl+C; start again to resume)', ['sharpbench.mjs', 'tune', quick ? '2' : '1000', quick ? '1' : '5', join(out, 'build-ledger.ndjson')], { ...env, BUILD: '1' })
  run(`Searching for the best ${list} fleet list`, ['sharpbench.mjs', 'build', list, quick ? '4' : '32', quick ? '1' : '4', join(out, list + '-lists.ndjson')], quick ? {} : { SCENS: 'all' })
  console.log('\nDone. Preferences: ' + join(out, 'build-ledger.ndjson') + ' (b_ weights on the last line). Best lists: ' + join(out, list + '-lists.ndjson'))
}
