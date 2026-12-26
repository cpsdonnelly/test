/* The self-play loop (plan: learned/SELFPLAY.md). Every step saves as it goes: run the same command to carry on.
     node learned/selfplay.mjs start DIR net.json [tunedGames]    begin with this champion; tunedGames: a folder of saved tuned games
     node learned/selfplay.mjs play DIR NAME [battles]            this machine's share of the generation's games; NAME differs per machine
     node learned/selfplay.mjs learn DIR                          train, match against the champion, anchor, open the next generation
     node learned/selfplay.mjs loop DIR NAME [battles]            play and learn until two generations bring no new champion
   Several machines: each runs play on a copy of DIR, then their gN/snaps files are put together before learn. */
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { TRAIN_FAN_SCENS, SCENARIOS, heldTrial, soloDrill, SUBST_SCENS } from './features.mjs'
import { decide, missionList, readNet, LOOKS, tunedShare } from './leaf.mjs'
import { savedFiles } from './packing.mjs'
import { RULES_EPOCH } from './rules-epoch.mjs'

const [cmd, where, ...args] = process.argv.slice(2), root = fileURLToPath(new URL('..', import.meta.url))
if (!['start', 'play', 'learn', 'loop'].includes(cmd) || !where) { console.error('usage: node learned/selfplay.mjs start|play|learn|loop DIR ...'); process.exit(1) }
const DIR = resolve(where), at = (...p) => [DIR, ...p].join('/'), E = process.env
const BATTLES = 6000, SEARCH = E.SEARCH || '6,2', WORKERS = E.WORKERS || '3', PASSES = E.EPOCHS || '4', WINDOW = 4
const looks = E.LOOKS ? E.LOOKS.split(',').map(Number) : LOOKS, anchorPairs = +(E.ANCHOR || 150)
const read = f => JSON.parse(fs.readFileSync(f, 'utf8')), put = (f, o) => { fs.writeFileSync(f + '.part', JSON.stringify(o, null, 1)); fs.renameSync(f + '.part', f) }
const state = () => read(at('state.json')), g = n => 'g' + n
/* Released and finished missions the bench can draw. Solo drills, held trials and substitute ships never teach. */
const missions = () => SCENARIOS.filter(s => s && !soloDrill(s) && !heldTrial(s) && !SUBST_SCENS.has(s) && (!s.startsWith('fan') || TRAIN_FAN_SCENS.includes(s)))
function run(file, list, env) {
  const r = spawnSync(process.execPath, [file, ...list], { cwd: root, stdio: 'inherit', env: { ...E, NO_CHECKS: '1', VARIED: '1', MATCHES: E.MATCHES || 'random:40', LIMITS: E.LIMITS || '750 1000 1500', WORKERS, ...env } })
  if (r.status !== 0) throw Error(file + ' ' + list[0] + ' stopped; run the same command again to carry on')
}
const champ = (st, k = st.champions.length - 1) => at('champions', st.champions[k] + '.json')

function start(net, tuned) {
  if (!net) throw Error('start needs a network')
  if (fs.existsSync(at('state.json'))) throw Error(DIR + ' has already begun')
  const { id } = readNet(net); fs.mkdirSync(at('champions'), { recursive: true }); fs.copyFileSync(net, at('champions', '0.json'))
  put(at('state.json'), { rules: RULES_EPOCH, gen: 1, champions: [0], idle: 0, tuned: tuned ? resolve(tuned) : null, first: id, log: [] })
  console.log('champion ' + id + '; next: play')
}

function play(name, battles = BATTLES) {
  const st = state(); if (st.stopped) throw Error('finished: ' + st.stopped)
  if (st.rules !== RULES_EPOCH) throw Error('the rules have changed since this began (' + st.rules + ' to ' + RULES_EPOCH + '): start a new folder from the champion')
  if (!/^[a-z0-9-]+$/i.test(name || '')) throw Error('give this machine a name, letters and digits, different on each machine')
  const d = at(g(st.gen)), older = st.champions.length > 1 ? champ(st, st.champions.length - 2) : ''
  fs.mkdirSync(d + '/snaps', { recursive: true })
  const last = at(g(st.gen - 1), 'missions.json'), scens = missionList(missions(), fs.existsSync(last) ? read(last) : null)
  run('sharpbench.mjs', ['selfplay', String(battles), 'self-g' + st.gen + '-' + name, d + '/' + name + '.ndjson', String(st.gen)], { LEAF: champ(st), ...(older ? { OLD: older } : {}), SEARCH, SNAP: d + '/snaps', SNAPRATE: '1', SCENS: scens.join(' ') })
}

function match(net, tag, out, sizes, env, say) {
  let v
  for (const [i, pairs] of sizes.entries()) {
    run('sharpbench.mjs', ['match', String(pairs), tag, out], { LEAF: net, SEARCH, SCENS: missions().join(' '), ...env })
    const rows = fs.readFileSync(out, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).slice(1)
    v = decide(rows, i === sizes.length - 1); console.log(say, JSON.stringify(v))
    if (v.say !== 'more') break
  }
  return v
}
/* Always the same battles, so one champion's score can be set against the last one's. */
const anchor = (net, id) => Object.fromEntries([['search', {}], ['normal', { VERSUS: 'normal' }]].map(([k, env]) => { const v = match(net, 'anchor-' + k, at('champions', id + '-' + k + '.ndjson'), [anchorPairs], env, 'anchor ' + k); return [k, { score: v.networkScore, se: v.se }] }))

function learn() {
  const st = state(), d = at(g(st.gen)); if (st.stopped) throw Error('finished: ' + st.stopped)
  if (!fs.existsSync(d + '/snaps') || !savedFiles(d + '/snaps').length) throw Error('no games yet: play first')
  if (!fs.existsSync(d + '/arrays/meta.json')) {
    const pool = d + '/pool'; fs.rmSync(pool, { recursive: true, force: true }); fs.mkdirSync(pool)
    for (let n = Math.max(1, st.gen - WINDOW + 1); n <= st.gen; n++) for (const f of savedFiles(at(g(n), 'snaps'))) fs.symlinkSync(at(g(n), 'snaps', f), pool + '/' + g(n) + '_' + f)
    if (st.tuned) for (const f of savedFiles(st.tuned)) if (tunedShare(f, st.gen)) fs.symlinkSync(st.tuned + '/' + f, pool + '/tuned_' + f)
    run('learned/export.mjs', [pool, d + '/arrays'], { PER_GAME: '4' })
  }
  /* Generation 1 also asks whether the search's own judgement helps as part of the lesson. The better one is kept from then on. */
  const tries = st.judged == null ? [0, .25] : [st.judged]
  const nets = tries.map(j => { const o = d + '/net-' + j; run('learned/train.mjs', [d + '/arrays', o], { INIT: champ(st), D: E.D || '64', L: E.L || '2', LR: E.LR || '3e-4', EPOCHS: PASSES, JUDGED: String(j), TF_CPP_MIN_LOG_LEVEL: '3' }); const r = read(o + '/report.json'); return { j, o, r, best: Math.min(...r.epochs.map(e => e.val.rmse ** 2 + e.val.logloss)) } }).sort((a, b) => a.best - b.best)
  const { j, o, r } = nets[0], net = o + '/net.json'
  const v = match(net, 'gen' + st.gen, d + '/match.ndjson', looks, { OLD: champ(st) }, 'generation ' + st.gen)
  const row = { gen: st.gen, judged: j, val: r.epochs.map(e => e.val), match: v }
  if (v.say === 'promote') {
    st.base ??= anchor(champ(st), st.champions.at(-1))
    fs.copyFileSync(net, at('champions', st.gen + '.json')); row.anchor = anchor(net, st.gen)
    const worse = Object.keys(row.anchor).filter(k => row.anchor[k].score - st.base[k].score < -2 * Math.hypot(row.anchor[k].se, st.base[k].se))
    if (worse.length) st.stopped = 'generation ' + st.gen + ' beats the last champion but does worse against ' + worse.join(' and ')
    else { st.champions.push(st.gen); st.base = row.anchor; st.idle = 0 }
  } else if (++st.idle >= 2) st.stopped = 'two generations without a new champion'
  st.judged = j; put(d + '/missions.json', r.missions || {})
  st.log.push(row); st.gen++; put(at('state.json'), st)
  console.log(v.say === 'promote' && !st.stopped ? 'NEW CHAMPION from generation ' + row.gen : 'champion stays: ' + st.champions.at(-1), st.stopped ? '\nSTOPPED: ' + st.stopped : '')
}

if (cmd === 'start') start(...args)
if (cmd === 'play') play(...args)
if (cmd === 'learn') learn()
if (cmd === 'loop') while (!state().stopped) { play(...args); learn() }
