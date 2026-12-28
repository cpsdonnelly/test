import {inventory} from '../learned/recordings.mjs'
// Saved games (sharpbench SNAP) to training arrays, through learned/features.mjs (learned/DESIGN.md).
//   node learned/export.mjs <snapsDir> <outDir>
// Env: PER_GAME (positions sampled per game, default 4; 0 keeps all), CODES (comma-separated game.js fingerprints to
// keep; default all). Games played before their battle's rules last changed (learned/rules-epoch.mjs) are always refused. Splits are by game, never by position (positions of one game share its result): 90% train, 5%
// validation, 5% test by a hash of the fixture key alone (both seats and all perturbations stay together). HOLD (comma-separated scenarios) moves those scenarios' games
// to a separate 'holdout' split, to test play on scenarios the network never trained on.
// Output per split: ents.f16, cols.u16, starts.f64 (the filled slots of each entity row), off.u32 (first row of each position, plus the end),
// glob.f32 (GLOB_N per position), scen.u8, margin.f32, result.u8 (0 win, 1 draw, 2 loss for the side to act),
// game.u32 (game index, to group positions); meta.json describes them.
import { mkdirSync, openSync, writeSync, closeSync, writeFileSync } from 'node:fs'
import { forTraining, gamesIn, savedFiles } from './packing.mjs'
import * as F from './features.mjs'
import {pairedBudget,staleDraft,correctedBudget} from './pairedBudget.mjs'
import {pilotIdentity} from './pilotIdentity.mjs'
import { RULES_EPOCH, currentRules } from './rules-epoch.mjs'
import { fillable, fillGoals } from './fillGoals.mjs'

const [src, out] = process.argv.slice(2)
if (!src || !out) { console.error('usage: node learned/export.mjs <snapsDir> <outDir>'); process.exit(1) }
const PER_GAME = +(process.env.PER_GAME ?? 4), CODES = process.env.CODES ? process.env.CODES.split(',') : null, HOLD = (process.env.HOLD || '').split(',').filter(Boolean)
// HOLDRULES (comma-separated; each entry one or more rule keys joined by +, e.g. "a:init" or "b:cur+a:adj") moves games
// played under that combination to the holdout split too: does the network play a rule combination it never trained on?
const HOLDRULES = (process.env.HOLDRULES || '').split(',').filter(Boolean).map(e => e.split('+'))
const heldRules = rec => HOLDRULES.some(ks => ks.every(k => (rec.ruleset || ['b:cur', 'a:std']).map(k => k === 'b:xr' ? 'b:cur' : k).includes(k)))
const hash = s => { let n = 2166136261; for (const c of s) n = Math.imul(n ^ c.charCodeAt(0), 16777619); return n >>> 0 }
const rng = s => { let n = hash(s) || 1; return () => ((n = Math.imul(n ^ (n >>> 15), 2246822519) ^ Math.imul(n ^ (n >>> 13), 3266489917)) >>> 0) / 4294967296 }

// float32 to IEEE half, rounded to nearest
const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer)
function half(v) {
  f32[0] = v; const x = u32[0], s = (x >>> 16) & 0x8000, e = ((x >>> 23) & 0xff) - 112, m = x & 0x7fffff
  if (e <= 0) return e < -10 ? s : s | ((m | 0x800000) >>> (14 - e)) + (((m | 0x800000) >>> (13 - e)) & 1)
  if (e >= 31) return s | 0x7c00
  return (s | (e << 10) | (m >>> 13)) + ((m >>> 12) & 1)
}

class Split {
  constructor(name) {
    const d = out + '/' + name; mkdirSync(d, { recursive: true }); this.d = d; this.rows = 0; this.cells = 0; this.n = 0
    this.f = Object.fromEntries(['ents.f16', 'cols.u16', 'starts.f64', 'off.u32', 'glob.f32', 'scen.u8', 'ctx.u16', 'margin.f32', 'result.u8', 'game.u32', 'judged.f32', 'selfplay.u8'].map(k => [k, openSync(d + '/' + k, 'w')]))
    writeSync(this.f['off.u32'], new Uint32Array([0])); writeSync(this.f['starts.f64'], new Float64Array([0]))
  }
  add(e, gi, own = 0) {
    /* Most slots of a row are 0, so only the others are kept: their columns, their values, and where each row starts. */
    const cols = [], vals = [], starts = []
    for (const r of e.ents) {
      if (r.length !== F.ENT_N) throw Error('row of ' + r.length + ' columns, not ' + F.ENT_N)
      for (let j = 0; j < F.ENT_N; j++) { const v = half(r[j] ?? 0); if (v & 0x7fff) { cols.push(j); vals.push(v) } }
      starts.push(this.cells + cols.length)
    }
    this.cells += cols.length
    if (cols.length) { writeSync(this.f['ents.f16'], Uint16Array.from(vals)); writeSync(this.f['cols.u16'], Uint16Array.from(cols)) }
    if (starts.length) writeSync(this.f['starts.f64'], Float64Array.from(starts)); this.rows += e.ents.length; this.n++
    writeSync(this.f['off.u32'], new Uint32Array([this.rows])); writeSync(this.f['glob.f32'], new Float32Array(e.glob))
    writeSync(this.f['scen.u8'], new Uint8Array([e.scen])); writeSync(this.f['ctx.u16'], Uint16Array.from(e.ctx)); writeSync(this.f['margin.f32'], new Float32Array([e.label.margin]))
    writeSync(this.f['result.u8'], new Uint8Array([e.label.result])); writeSync(this.f['game.u32'], new Uint32Array([gi])); writeSync(this.f['selfplay.u8'], new Uint8Array([own])); writeSync(this.f['judged.f32'], new Float32Array(e.label.judged ?? [NaN, NaN, NaN, NaN]))
  }
  close() { for (const fd of Object.values(this.f)) closeSync(fd) }
}

const splits = { train: new Split('train'), val: new Split('val'), test: new Split('test'), ...(HOLD.length || HOLDRULES.length ? { holdout: new Split('holdout') } : {}) }
// Optional provenance is never read as a prediction input. game.u32 links a
// split row to its global game index; 'side' is not the side about to play.
const checkpoint=process.env.PILOT_RUN==='checkpoint'
const freshSearch=process.env.PILOT_RUN==='freshSearch22'
const audit210=process.env.PILOT_RUN==='sharp210'
if(process.env.PILOT_RUN&&!checkpoint&&!freshSearch&&!audit210)throw Error('unknown pilot provenance mode')
const pilots=checkpoint||audit210||freshSearch?openSync(out+'/pilots.ndjson','w'):null
const stats = { games: 0, usable: 0, skipped: 0, positions: 0, overflow: 0, codes: {}, scen: {}, ...(process.env.RECORDED ? { olderSaves: 0 } : {}) }
const firstRecording=inventory()
stats.duplicates=0
let gi = 0
/* SHARE=0/4 exports every fourth file, so four can run at once; learned/joinArrays.mjs puts the parts together. */
const [part, parts] = (process.env.SHARE || '0/1').split('/').map(Number)
for (const file of savedFiles(src).filter((_, i) => i % parts === part)) {
  for await (const saved of gamesIn(src + '/' + file, () => { stats.cutShort = (stats.cutShort || 0) + 1 })) {
    let rec = saved
    if(!forTraining(rec)){stats.skipped++;continue}
    if (/^control(?:922|2m4545)\//.test(rec.key)) { stats.controls=(stats.controls||0)+1; continue }
    if (!currentRules(rec)) { stats.oldRules = (stats.oldRules || 0) + 1; continue }   // played under other rules (rules-epoch.mjs)
    if ((rec.ruleset || []).some(k => k.startsWith('a:') && k !== 'a:std') || (rec.ruleset || []).some(k => k.startsWith('b:') && !['b:cur', 'b:xr'].includes(k))) { stats.otherRuleset = (stats.otherRuleset || 0) + 1; continue }   // owner, 27 Dec: standard rules only for now
    if (process.env.RECORDED && (rec.salvaged || !['prog', 'draw'].every(k => k in (rec.snaps[0] || {})) || !rec.snaps[0].ships.some(q => 'ldn' in q))) { stats.olderSaves = (stats.olderSaves || 0) + 1; continue }   // RECORDED=1: only games whose mission facts were all saved as they were played
    if (rec.v < 2 || (CODES && !CODES.includes(rec.code))) { stats.skipped++; continue }
    // recordings from before ordnance carried its launchers, saves and flags (feature version 9) would show every salvo,
    // wave and mine as factionless with no saves: leave them out rather than teach that
    if(rec.snaps.some(s=>s.salvos.some(v=>!('fids' in v))||s.waves.some(w=>!('saves' in w))||(s.mines||[]).some(m=>!('flags' in m)))){stats.skipped++;continue}
    if(rec.rules>=27&&(rec.snaps.some(s=>!Array.isArray(s.mines))||Object.values(rec.fleet).some(s=>s.weapons.some(w=>!Array.isArray(w.tr))))){stats.skipped++;continue}
    if(rec.rules>=27&&rec.bench!==575)throw Error('missing paired budget validation '+rec.key)
    if(staleDraft(rec)){
      stats.campaignHolds=(stats.campaignHolds||0)+1
      stats.skipped++;continue
    }
    if(!pairedBudget(rec))throw Error('invalid paired budget '+rec.key)
    if(!firstRecording(rec)){stats.duplicates++;continue}
    const source=rec
    rec=correctedBudget(source)
    if(rec!==source)stats.campaignRepairs=(stats.campaignRepairs||0)+1
    if(rec.scen==='iyanden'&&rec.rules>=26&&(rec.lists?.[1]!=='craftworld'||!(rec.pts?.[1]>0)))throw Error('invalid Craftworld Assault defender '+rec.key)
    if (F.soloDrill(rec.scen)) { stats.soloDrill = (stats.soloDrill || 0) + 1; continue }
    if (F.heldTrial(rec.scen)) { stats.draftTrials = (stats.draftTrials || 0) + 1; continue }
    if (F.SUBST_SCENS.has(rec.scen)) { stats.subst = (stats.subst || 0) + 1; continue }   // substitute-ship sheet: never trained on
    if (!F.SCENARIOS.includes(rec.scen) || rec.minds?.length !== 2 || !rec.minds.every(m => F.MINDS.includes(m)||(freshSearch||rec.gen)&&m==='search')) throw Error('invalid pilot or scenario '+rec.key)
    if(freshSearch&&(!rec.key.startsWith('freshEval22-')||rec.scen.startsWith('fan')||rec.minds[1-rec.side]!=='heur'||!['sharp','search'].includes(rec.minds[rec.side])))throw Error('unexpected fresh game '+rec.key)
    if(checkpoint&&rec.scen.startsWith('fan')&&!F.TRAIN_FAN_SCENS.includes(rec.scen))throw Error('unreviewed mission '+rec.scen)
    const identity=checkpoint?{key:rec.key,side:rec.side,teams:rec.minds,weights:rec.weights,scenario:rec.scen,rules:rec.rules,code:rec.code,ruleset:rec.ruleset}:audit210?pilotIdentity(rec):freshSearch?{key:rec.key,side:rec.side,teams:rec.minds,weights:rec.weights,lookahead:rec.lookahead}:null
    if (rec.gen) stats.selfplay = (stats.selfplay || 0) + 1
    if (rec.snaps.length) stats.usable++
    const id = rec.key + '/' + rec.side, u = hash('split/' + rec.key) % 100
    const sp = HOLD.includes(rec.scen) || heldRules(rec) || (checkpoint && rec.key.startsWith('eval26-init/')) ? splits.holdout : u < 90 ? splits.train : u < 95 ? splits.val : splits.test
    let ks = rec.snaps.map((_, k) => k)
    const most = rec.gen ? 2 * PER_GAME : PER_GAME   // a searched game costs far more to play, so more is kept of it
    if (most > 0 && ks.length > most) { const r = rng('pick/' + id); ks = ks.map(k => [r(), k]).sort((a, b) => a[0] - b[0]).slice(0, most).map(x => x[1]).sort((a, b) => a - b) }
    if(identity){
      const after=ks.map(k=>rec.snaps[k].after)
      if(after.some(t=>t!==0&&t!==1))throw Error('invalid moving team '+rec.key)
      writeSync(pilots,JSON.stringify({game:gi,...identity,...(checkpoint?{split:Object.keys(splits).find(k=>splits[k]===sp)}:{}),positions:ks,after,...(rec!==source?{chapter:{selected:rec.selected,played:rec.scen,muster:rec.muster,caps:rec.caps}}:{})})+'\n')
    }
    if (fillable(rec)) { rec = await fillGoals(rec, ks); stats.filled = (stats.filled || 0) + 1 }   // older saves: mission facts worked out from the positions
    for (const k of ks) { const e = F.encode(rec, k); stats.overflow += e.overflow > 0; sp.add(e, gi, rec.gen ? 1 : 0); stats.positions++ }
    stats.games++; gi++; stats.codes[rec.code] = (stats.codes[rec.code] || 0) + 1; stats.scen[rec.scen] = (stats.scen[rec.scen] || 0) + 1
  }
}
for (const s of Object.values(splits)) s.close()
if(pilots!==null){closeSync(pilots);stats.pilotSource=process.env.PILOT_RUN;stats.pilotFile='pilots.ndjson'}
const meta = { ...(freshSearch?{pilotSlots:['sharp','heur','search']}:{}), rules: RULES_EPOCH, splitBy:'fixture', version: F.VERSION, ENT_N: F.ENT_N, GLOB_N: F.GLOB_N, CTX_N: F.CTX_N, PAIR_N: F.PAIR_N, MAX_ENT: F.MAX_ENT, GEO: F.GEO, GEO_N: F.GEO_N, SCENARIOS: F.SCENARIOS, PER_GAME, HOLD, HOLDRULES,
  splits: Object.fromEntries(Object.entries(splits).map(([k, s]) => [k, { positions: s.n, rows: s.rows }])), ...stats }
if (!stats.positions) { console.error('No usable games: ' + (stats.oldRules || 0) + ' were played under older rules and ' + stats.skipped + ' were not training games.'); process.exit(1) }
writeFileSync(out + '/meta.json', JSON.stringify(meta, null, 1))
console.log(JSON.stringify({ games: stats.games, usable:stats.usable, positions: stats.positions, skipped: stats.skipped, campaignHolds: stats.campaignHolds||0, campaignRepairs: stats.campaignRepairs||0, oldRules: stats.oldRules || 0, ...(stats.cutShort ? { cutShort: stats.cutShort } : {}), overflow: stats.overflow, splits: meta.splits }))
