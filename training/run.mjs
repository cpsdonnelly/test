// One-click runner for the three AI trainers. Use the start files next to it (tuning.sh / tuning.bat etc.),
// or: node training/run.mjs <tuning|evaluation|fleet-builder|pack> [--quick] [--game <folder>] [--list <fleet list>]
// --quick runs a tiny version (a few minutes) to check everything works before a long run.
// Results go to training/runs/<job>/. Long runs can be stopped with Ctrl+C and resumed by starting them again.
import { spawn, spawnSync } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { appendFileSync, closeSync, existsSync, mkdirSync, openSync, readdirSync, readFileSync, readSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { cpus, totalmem } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const here = dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2), job = args[0]
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null }
const quick = args.includes('--quick')
const say = s => console.log('\n=== ' + s)
const fail = s => { console.error('\nSTOPPED: ' + s); process.exit(1) }

if (!['tuning', 'evaluation', 'fleet-builder', 'pack'].includes(job)) fail('say which job: tuning, evaluation, fleet-builder or pack')
if (+process.versions.node.split('.')[0] < 20) fail('Node.js 20 or newer is needed. Get it from https://nodejs.org (the LTS version), then try again.')

const game = resolve(opt('game') || join(here, '..', 'spawn-bfg'))
if (!existsSync(join(game, 'sharpbench.mjs'))) fail('no game code found at ' + game + '. Put this folder next to spawn-bfg, or pass --game <folder>.')
if (job === 'pack') { for (const j of ['tuning', 'fleet-builder']) pack(j); process.exit(0) }
const out = join(here, 'runs', job + (quick ? '-quick' : '')); mkdirSync(out, { recursive: true })

// Everything shown in the window is also kept in log.txt in the results folder, and goes into the packed file.
const logFile = join(out, 'log.txt')
for (const k of ['log', 'error']) { const show = console[k].bind(console); console[k] = (...a) => { show(...a); mkdirSync(out, { recursive: true }); appendFileSync(logFile, a.join(' ') + '\n') } }
process.on('uncaughtException', e => { console.error('\nSTOPPED: ' + (e?.stack || e)); process.exit(1) })
appendFileSync(logFile, `\n##### ${new Date().toISOString()} · Node ${process.version} · ${process.platform} · ${cpus().length} cores · ${(totalmem() / 1e9).toFixed(1)} GB\n`)

// Every run gets its own random name, kept in its folder. It seeds the battles, so two computers never play the same run.
function runName(ledger) {
  const file = join(out, 'run-name.txt')
  if (!existsSync(file)) writeFileSync(file, existsSync(ledger) ? '' : randomBytes(4).toString('hex'))
  return readFileSync(file, 'utf8').trim()
}
// Puts a run's results in one .tar file to share. Works on a finished run or one stopped part way.
function pack(j) {
  const dir = join(here, 'runs', j + (quick ? '-quick' : ''))
  if (!existsSync(dir) || !readdirSync(dir).some(f => f.includes('ledger'))) { console.log('No ' + j + ' results to pack yet.'); return }
  const nameFile = join(dir, 'run-name.txt'), name = existsSync(nameFile) && readFileSync(nameFile, 'utf8').trim() || 'unnamed'
  const send = join(here, 'send'), tar = join(send, 'battlefleet-' + j + '-' + name + '.tar'); mkdirSync(send, { recursive: true }); rmSync(tar, { force: true })
  const add = (label, data) => {
    const h = Buffer.alloc(512); h.write(label, 0, 100); h.write('0000644\0', 100); h.write('0000000\0', 108); h.write('0000000\0', 116)
    h.write(data.length.toString(8).padStart(11, '0') + '\0', 124); h.write('00000000000\0', 136); h.write('        ', 148); h.write('0', 156); h.write('ustar\x0000', 257)
    h.write(h.reduce((a, b) => a + b, 0).toString(8).padStart(6, '0') + '\0 ', 148)
    appendFileSync(tar, Buffer.concat([h, data, Buffer.alloc((512 - data.length % 512) % 512)]))
  }
  for (const f of readdirSync(dir, { withFileTypes: true })) if (f.isFile()) add(name + '/' + f.name + '.gz', gzipSync(readFileSync(join(dir, f.name))))
  if (existsSync(join(dir, 'snaps'))) for (const f of readdirSync(join(dir, 'snaps'))) add(name + '/snaps/' + f, readFileSync(join(dir, 'snaps', f)))
  appendFileSync(tar, Buffer.alloc(1024))
  console.log('\nPacked: ' + tar + '\nUpload that one file to Google Drive.')
}
// A crash or power cut can leave a half-written last line, which would stop the trainer from starting again.
// The damaged end goes to a side file; every finished step before it is kept.
function mend(file) {
  if (!existsSync(file)) return
  const text = readFileSync(file, 'utf8'), lines = text.split('\n'), good = []
  for (const line of lines) {
    if (!line.trim()) continue
    try { JSON.parse(line) } catch { break }
    good.push(line)
  }
  const kept = good.length ? good.join('\n') + '\n' : ''
  if (kept === text) return
  if (kept.trimEnd() !== text.trimEnd()) {
    writeFileSync(file + '.damaged-' + Date.now(), text)
    console.log('The last save was cut short, probably by a crash. ' + good.length + ' finished steps are safe, and the run carries on from there.')
  }
  writeFileSync(file, kept)
}
// Four games at once, or one for each core on a smaller machine, and 600 MB for each game after 4 GB for everything else.
// --workers N changes it.
const asked = Math.floor(+(opt('workers') || 0))
const workers = String(asked > 0 ? asked : Math.max(1, Math.min(4, cpus().length, Math.floor((totalmem() - 4e9) / 6e8))))
const base = { NO_CHECKS: '1', VARIED: '1', WINW: '3', WORKERS: workers }

// The trainer writes straight to log.txt and this window shows the file as it grows, so a crash can't lose the last lines.
async function run(what, cmd, env = {}, cwd = game, optional = false) {
  say(what)
  let at = statSync(logFile).size
  const write = openSync(logFile, 'a'), read = openSync(logFile, 'r'), chunk = Buffer.alloc(65536)
  const show = () => { for (let n; (n = readSync(read, chunk, 0, chunk.length, at)) > 0; at += n) process.stdout.write(Buffer.from(chunk.subarray(0, n))) }
  const timer = setInterval(show, 300)
  const end = await new Promise(done => {
    const child = spawn(process.execPath, cmd, { cwd, stdio: ['inherit', write, write], env: { ...process.env, ...base, ...env } })
    child.on('error', e => done(String(e))); child.on('exit', (code, signal) => done(code ?? signal))
  })
  clearInterval(timer); show(); closeSync(write); closeSync(read)
  if (end !== 0 && optional) { console.log('(skipped: ' + what + ' needs more data)'); return }
  if (end !== 0) fail(what + ' did not finish (exit code ' + end + ', ' + new Date().toISOString() + '). The messages above say why. They are also in ' + logFile)
}
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'

console.log(`Trainer: ${job}${quick ? ' (quick check)' : ''}\nGame code: ${game}\nResults: ${out}\nGames at once: ${workers}`)

if (job === 'tuning') {
  // shared weights first, from the live Hard AI, on finished missions: 100 updates of 2,000 games, positions saved for
  // the evaluation trainer, then a comparison with live Hard on fresh battles (the same run as spawn-bfg/tools/tune-sharp.sh)
  // A run made by an older version of the trainer can't be continued: keep it under another name and start afresh
  mend(join(out, 'ledger.ndjson')); mend(join(out, 'ledger.ndjson.checks'))
  const ledger = join(out, 'ledger.ndjson'), version = /version='([^']+)'/.exec(readFileSync(join(game, 'pilotTune.mjs'), 'utf8'))?.[1]
  const first = existsSync(ledger) ? JSON.parse(readFileSync(ledger, 'utf8').split('\n')[0] || '{}') : null
  const code = createHash('sha256').update(readFileSync(join(game, 'game.js'))).digest('hex')
  if (first && (first.pilot !== version || first.config?.code && first.config.code !== code)) {
    pack('tuning')
    const old = out + '-old-' + Date.now(); renameSync(out, old); mkdirSync(out)
    console.log('The game or the trainer has changed since your last run. That run is kept in ' + old + ' and packed for sharing. A new one starts now.')
  }
  const stage = { PILOT_STAGE: 'base', START: 'hard', GOALW: '2', RUN_TAG: runName(ledger) }
  console.log('Run name (its random seed): ' + (stage.RUN_TAG || 'none, started before runs had names'))
  const env = quick ? { SCENS: 'raid fleet', MATCHES: 'random:4', SNAP: join(out, 'snaps'), ...stage }
                    : { SHARP922: '1', SCENS: 'all', MATCHES: 'random:100', OPP: 'mix', SNAP: join(out, 'snaps'), SNAPRATE: '1', ...stage }
  await run('Tuning Sharp (stop any time with Ctrl+C; start again to resume)', ['sharpbench.mjs', 'tune', quick ? '2' : '100', quick ? '1' : '5', join(out, 'ledger.ndjson')], env)
  await run('Checking which weights have settled', [join(game, 'audit', 'settleTest.mjs'), join(out, 'ledger.ndjson')], {}, game, true)
  await run('Comparing the result with the live Hard AI on fresh battles', ['sharpbench.mjs', 'holdout', quick ? '1' : '5', join(out, 'ledger.ndjson')], { ...env, SNAP: '' })
  console.log('\nDone. "adopt" above says whether the tuned weights beat the live Hard AI. Weights: ' + join(out, 'ledger.ndjson.result') + '. Saved positions for the evaluation trainer: ' + join(out, 'snaps'))
  pack('tuning')
}

if (job === 'evaluation') {
  const snaps = opt('snaps') || (quick ? [join(out, 'snaps')] : [join(here, 'runs', 'tuning', 'snaps'), join(out, 'snaps')]).find(d => existsSync(d) && readdirSync(d).length)
  const learned = join(game, 'learned')
  if (!existsSync(join(learned, 'node_modules', '@tensorflow', 'tfjs'))) {
    say('Installing TensorFlow.js (once)')
    const r = spawnSync(npm, ['install', '--no-audit', '--no-fund'], { cwd: learned, stdio: 'inherit', shell: process.platform === 'win32' })
    if (r.status !== 0) fail('could not install TensorFlow.js. Check your internet connection and try again.')
  }
  // The fast version of TensorFlow needs a file built for this computer. Where that won't load, use the slower built-in one.
  const native = spawnSync(process.execPath, ['--input-type=module', '-e', "const t=await import('@tensorflow/tfjs-node');t.tensor([1]).square().dataSync()"], { cwd: learned, stdio: 'ignore' }).status === 0
  if (!native) { base.BACKEND = 'cpu'; console.log('The fast TensorFlow does not run on this computer, so training uses the slower one. It gives the same kind of result.') }
  let dir = snaps
  if (!dir) {
    dir = join(out, 'snaps')
    await run('No saved positions yet: recording a batch of games', ['sharpbench.mjs', 'compare', 'sharp', 'heur', quick ? '2' : '4', 'data1'],
      { SNAP: dir, SNAPRATE: '1', SCENS: quick ? 'raid fleet' : 'all', MATCHES: quick ? 'random:40' : 'random:60' })
  }
  const arrays = join(out, 'arrays'), net = join(out, 'net')
  await run('Turning saved games into training data', ['learned/export.mjs', dir, arrays])
  await run('Measuring the simple baselines the network has to beat', ['learned/baselines.mjs', arrays])
  await run('Training the network', ['learned/train.mjs', arrays, net], quick ? { D: '32', L: '1', EPOCHS: '1' } : { D: '96', L: '4', EPOCHS: '10' })
  await run('Checking the game reads the network the same way', ['learned/test.mjs', arrays, join(net, 'net.json')])
  console.log('\nDone. Network: ' + join(net, 'net.json') + '. Compare its scores above with the baselines: it is only useful if it beats them.')
}

if (job === 'fleet-builder') {
  const list = opt('list') || 'gothic'
  mend(join(out, 'build-ledger.ndjson')); mend(join(out, 'build-ledger.ndjson.checks'))
  const RUN_TAG = runName(join(out, 'build-ledger.ndjson'))
  const env = { RUN_TAG, ...(quick ? { SCENS: 'raid fleet', MATCHES: 'random:4' } : { SCENS: 'all', MATCHES: 'random:100', OPP: 'mix' }) }
  await run('Tuning fleet-building preferences (stop any time with Ctrl+C; start again to resume)', ['sharpbench.mjs', 'tune', quick ? '2' : '1000', quick ? '1' : '5', join(out, 'build-ledger.ndjson')], { ...env, BUILD: '1' })
  await run(`Searching for the best ${list} fleet list`, ['sharpbench.mjs', 'build', list, quick ? '4' : '32', quick ? '1' : '4', join(out, list + '-lists.ndjson')], quick ? { RUN_TAG } : { RUN_TAG, SCENS: 'all' })
  console.log('\nDone. Preferences: ' + join(out, 'build-ledger.ndjson') + ' (b_ weights on the last line). Best lists: ' + join(out, list + '-lists.ndjson'))
  pack('fleet-builder')
}
