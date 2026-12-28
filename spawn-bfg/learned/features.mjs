// Learned evaluation: the one feature extractor (learned/DESIGN.md). Plain JavaScript with no game imports: a saved
// game record and a position in it go in, arrays come out. The exporter uses it to write training arrays and the game
// will use the same file for live inference, so training and play read identical inputs. Python never computes
// entity features; it computes the pair relations from the GEO columns with pairs.py, which test_parity checks against
// pairs() here.

export const VERSION = 17   // 17: the 33 Distant Darkness and Magazine missions with real ships join SCENARIOS at the end. 16: how near a quiet battle is to being called, and whether its score now is a draw. 15: mission score, progress, markers and what each ship is worth to it; damage counts, upgrades and Marks, Leadership, rerolls; ships off the table; missions without a turn limit. 14: terrain as it stood at each position. 13: substitute-ship sheets leave SCENARIOS (owner 17 Dec). 12: 12: the 211 verified fan scenarios join SCENARIOS. 11: 11: positions on the 180 x 120 table. 10: ordnance by source faction, weapon rules, saves, flags and kind. 9: never truncate active ordnance. 8: attack-craft waves by kind. 7: 7: guns and lances by exact arc combination. 6: 6: weapon special rules per ship, mines as pieces, sum pooling. 5: 5: context codes (scenario family/sub-family, faction and fleet list per side). 4: rule-set slots
const HW = 9, HD = 6, CM = 0.1                       // half table width and depth, and one cm, in game units
export const MAX_ENT = 128   // most pieces before blast markers are dropped

// vocabularies seen in the data; anything else falls in the last slot
const ORDERS = ['aaf', 'ctnh', 'retros', 'lock', 'reload', 'brace']
const CRITS = ['prow', 'engine', 'thrusters', 'fire', 'starboard', 'port', 'dorsal', 'bridge', 'shields', 'bulkhead', 'thorax', 'spores', 'link', 'sail', 'strain', 'keel']
import { SCEN_FAM } from '../scenfam.js'
import { UPGRADES, UPGRADE_SLOTS } from './upgrades.mjs'
import { releasedKeys } from '../publicSheets.js'
const FACS = ['imperial', 'chaos', 'orks', 'eldar', 'darkeldar', 'tau', 'necrons', 'tyranids', 'marines', 'inquisition', 'mechanicus', 'rogue', 'support']
const KINDS = ['bb', 'bc', 'gc', 'cr', 'lc', 'cv', 'vc', 'rok', 'rtf', '']
const ARCS = ['front', 'left', 'right', 'rear']
const TERRAIN = ['planet', 'moon', 'rocks', 'cloud', 'rift', 'ring']
export const SCENARIOS = 'iyanden clash fleet engage raid daemon131 blockade chance assault parol132 bait navigate domination storm convoy clashline ambush rear spaceport rescue surprise136 alien135 purge strike escalation docks breaker mach pelu hidden gauntlet'.split(' ')
// Every verified fan sheet (task 3, 17 Dec; audit/verification-ledger.md), appended so the built-in indices keep their place.
export const FAN_SCENS = 'fan10001 fan10002 fan10021 fan10025 fan10029 fan10053 fan10061 fan10069 fan10073 fan10077 fan10085 fan10093 fan10101 fan10102 fan10103 fan10111 fan10131 fan10136 fan10141 fan10146 fan10151 fan10171 fan10201 fan10202 fan10206 fan10211 fan10216 fan10231 fan10236 fan10241 fan10246 fan10256 fan10261 fan10266 fan10276 fan10416 fan10501 fan10506 fan10511 fan10516 fan10526 fan20006 fan20101 fan20106 fan20111 fan20116 fan20201 fan20206 fan20301 fan30002 fan30003 fan30006 fan30011 fan30016 fan30026 fan30031 fan30036 fan30101 fan30102 fan30103 fan30104 fan30106 fan30116 fan30201 fan30202 fan30501 fan30502 fan30506 fan30511 fan40002 fan40003 fan40004 fan40005 fan40006 fan40007 fan40008 fan40011 fan40016 fan40021 fan40101 fan40102 fan40111 fan40116 fan40121 fan40126 fan40131 fan40201 fan40202 fan40206 fan50002 fan50011 fan50021 fan50026 fan50036 fan50041 fan50046 fan50051 fan50101 fan50102 fan50103 fan50106 fan50111 fan50116 fan50202 fan50401 fan50406 fan50501 fan50506 fan60002 fan60003 fan60004 fan60005 fan60011 fan60016 fan60026 fan60031 fan60101 fan60106 fan60201 fan60202 fan60203 fan60206 fan60211 fan60216 fan60501 fan60502 fan60503 fan70001 fan70011 fan70016 fan70101 fan70102 fan70103 fan70106 fan70111 fan70116 fan70121 fan70126 fan70136 fan70141 fan70206 fan70211 fan70501 fan70506 fan70511 fan80002 fan80026 fan80031 fan80101 fan80102 fan80106 fan80111 fan80116 fan80121 fan80126 fan80201 fan80206 fan80211 fan80501 fan80506 fan80511 fan80521 fan80526 fan90001 fan90002 fan90004 fan90006 fan90011 fan90016 fan90021 fan90026 fan90031 fan90036 fan90041 fan90046 fan90051 fan90056 fan90061 fan90066 fan90101 fan90102 fan90103 fan90104 fan90105 fan90106 fan90113 fan90117 fan90121 fan90125 fan90129 fan90133 fan90141 fan90145 fan90149 fan90153 fan90157 fan90161 fan90165 fan90169 fan90173 fan90177 fan90181 fan90185 fan90201 fan90401 fan90402 fan90403 fan90406 fan90411 fan90501 fan90502'.split(' ')
// Owner 17 Dec: sheets that used substitute ships stayed out of tuning and learned evaluation:
// every Project Distant Darkness scenario, Guidus Prime (tanker, liner, tender), Centris (Relentless, Hellfire), Antioc 2 (prototype), Cat and Mouse (Diasporex).
const lateFans = ('fan10077 fan10101 fan10111 fan10136 fan10276 fan10501 fan10516 fan20006 fan20111 fan30031 fan30102 fan30106 fan30502 fan30511 fan40011 fan40016 fan40101 fan40102 fan40131 fan50102 fan50401 fan60004 fan70001 fan70101 fan70111 fan70141 fan70511 fan80002 fan90102 fan90103 fan90201 fan90501 fan90502'.split(' '))
/* Missions still flying substitutes. None since 27 Dec. */
export const SUBST_SCENS = new Set()
// Never compact the recorded feature slots: pairedBudget needs the original order.
const recordedFans = FAN_SCENS.filter(s => !lateFans.includes(s))
SCENARIOS.push(...recordedFans)
export const PINNED_SCENARIOS = [...SCENARIOS]
// Released on 27 Dec, after the slots above were recorded. Add later missions to the end.
SCENARIOS.push(...lateFans)
export const soloDrill = s => s === 'fan80102'
// 19 Dec: explicit generic/print-only trials. Keep the ids reserved until source and runtime agree.
const draftTrials = new Set('fan50011 fan90021 fan90169'.split(' '))
export const heldTrial = s => soloDrill(s) || draftTrials.has(s)
// Owner, 23 Dec: only finished missions train. Each joins the next run once it is released.
const finished = new Set(releasedKeys)
export const TRAIN_FAN_SCENS = [...recordedFans, ...lateFans].filter(s => finished.has(s) && !heldTrial(s))
export const MINDS = ['sharp', 'heur']
// the rule set (game.js rulesKeys): one block of slots per axis, base rules then turn structure. Each block keeps spare
// slots so a new rule set or mode takes a free slot without changing the input layout; the block's last slot catches
// anything unlisted. A game saved before rule sets were recorded is XR, standard turns
export const RULE_AXES = [['b', ['cur'], 8], ['a', ['std', 'bag', 'init', 'adj'], 8]]
export const RULES_N = RULE_AXES.reduce((n, [, , k]) => n + k, 0)
// the combination of rule-set values as one index (8 x 8 = 64 today), read back from the global row's slots; the network
// gives each combination its own small learned code on top of the per-axis ones, so it can learn what a pairing does
// beyond the sum of its parts. New axes multiply the count: COMBOS grows with RULE_AXES
export const COMBOS = RULE_AXES.reduce((n, [, , k]) => n * k, 1)
export function ruleIndex(glob) {
  let off = glob.length - RULES_N, idx = 0
  for (const [, , k] of RULE_AXES) { let a = 0; for (let i = 1; i < k; i++) if (glob[off + i] > glob[off + a]) a = i; idx = idx * k + a; off += k }
  return idx
}
function ruleHot(keys) {
  const o = []
  for (const [ax, vals, k] of RULE_AXES) {
    const v = (keys || []).find(x => x.startsWith(ax + ':'))?.slice(ax.length + 1) ?? vals[0], i = vals.indexOf(v), b = Array(k).fill(0)
    b[i < 0 ? k - 1 : i] = 1; o.push(...b)
  }
  return o
}

const hot = (list, v) => { const o = Array(list.length + 1).fill(0); const i = list.indexOf(v ?? ''); o[i < 0 ? list.length : i] = 1; return o }
const many = (list, vs) => { const o = Array(list.length + 1).fill(0); for (const v of vs || []) { const i = list.indexOf(v); o[i < 0 ? list.length : i] = 1 } return o }

// entity types
export const CRAFT_KINDS = ['F', 'B', 'A', 'T', 'O', 'G']   // append new kinds
export const T_SHIP = 0, T_SALVO = 1, T_WAVE = 2, T_BLAST = 3, T_TERRAIN = 4, T_MINE = 5, T_MARK = 6
// geometry columns every entity starts with (pairs() and pairs.py read only these): type, ours, x, z, sin, cos,
// then per arc battery strength and lance strength (ships only), then gun range per arc in cm
export const GEO = { type: 0, ours: 1, x: 2, z: 3, sin: 4, cos: 5, fp: 6, lance: 10, range: 14 }
export const GEO_N = 18

// the board from the side about to act: team 1 sees it rotated 180 degrees, so our side always holds the same edge
function view(p, x, z, yaw) { return p ? [-x, -z, (yaw ?? 0) + Math.PI] : [x, z, yaw ?? 0] }

function guns(st) {                                        // battery and lance strength and range per arc, from the ship's own weapons
  const fp = [0, 0, 0, 0], ln = [0, 0, 0, 0], rg = [0, 0, 0, 0]
  for (const w of st.weapons || []) for (const a of w.arcs) {
    const i = ARCS.indexOf(a); if (i < 0) continue
    fp[i] += w.fp || 0; ln[i] += w.lance || 0; if ((w.fp || w.lance) && w.range) rg[i] = Math.max(rg[i], w.range)
  }
  return { fp, ln, rg }
}

// guns and lances by the exact set of arcs each weapon covers. The per-arc columns above add a weapon into every arc it
// covers, which is right for "what can fire at a ship in this arc" (the pair relations use them) but can't tell one
// left/front/right battery of 6 from three batteries of 6; one weapon fires once. The sets seen in BFG: front, left,
// right, rear, left/front, right/front, left/front/right, left/right (Scythe, Shroud with Khopesh), all round; the last
// slot takes any other set
export const ARC_SETS = ['front', 'left', 'right', 'rear', 'front/left', 'front/right', 'front/left/right', 'left/right', 'all']
function arcSets(st) {
  const fp = Array(ARC_SETS.length + 1).fill(0), ln = Array(ARC_SETS.length + 1).fill(0)
  for (const w of st.weapons || []) {
    if (!(w.fp || w.lance)) continue
    const set = ARCS.filter(a => (w.arcs || []).includes(a)), key = set.length === 4 ? 'all' : set.join('/'), i = ARC_SETS.indexOf(key), k = i < 0 ? ARC_SETS.length : i
    fp[k] += w.fp || 0; ln[k] += w.lance || 0
  }
  return [...fp.map(v => v / 20), ...ln.map(v => v / 6)]
}

// Ordnance rows (salvos, waves, mines). The same marker behaves differently by who launched it, so each row carries,
// in the slots after its geometry and craft kinds: the launching ships' factions (a wave from several carriers averages
// them), the special rules on their launching weapons (TRAITS), each craft's resilient save from the game's own
// craftSaves (4+, 3+, and how many saves are already spent this interception), the piece's true flags, and its salvo or
// mine kind. Kind and flag lists only grow at the end; anything unlisted goes in each list's last slot
export const SALVO_KINDS = ['standard', 'boarding', 'missile', 'seeking', 'barrage', 'melta', 'phage', 'leech', 'mds', 'spores', 'sb', 'nova', 'torp']
export const MINE_KINDS = ['mines', 'orbmine', 'daemon', 'seed', 'seeds']
export const ORD_FLAGS = ['fastRide', 'release', 'bought', 'immune', 'low', 'fresh']
const ORD_AT = GEO_N + CRAFT_KINDS.length + 1
function ordnance(r, rec, fids, weapon, o) {
  const src = (fids || []).filter(i => i != null).map(i => rec.fleet[i]).filter(Boolean), fac = Array(FACS.length + 1).fill(0)
  for (const st of src) { const h = hot(FACS, st.fac); h.forEach((v, i) => { fac[i] += v / src.length }) }
  const tr = many(TRAITS, src.flatMap(st => (st.weapons || []).filter(w => !weapon || w[weapon]).flatMap(w => w.tr || [])))
  const sv = o.saves || [], saves = [sv.filter(v => v === 4).length / 8, sv.filter(v => v === 3).length / 8, (o.used || 0) / 8]
  const isMine = weapon === null, kind = hot(SALVO_KINDS, isMine ? 'x' : o.kind ?? 'standard'), mine = hot(MINE_KINDS, isMine ? o.kind ?? 'mines' : 'x')
  if (!isMine) mine.fill(0); if (isMine || weapon === 'bays') kind.fill(0)
  ;[...fac, ...tr, ...saves, ...many(ORD_FLAGS, o.flags), ...kind, ...mine].forEach((v, i) => { r[ORD_AT + i] = v })
}

/* Where a ship is: on the table, held in reserve, or gone from the battle. Ships that disengaged or ran off the edge are
   not "out" in the record, and before version 15 they were shown as still in play. */
export function whereabouts(q, now) {
  if (q.dead) return 'dead'
  if (q.out) return 'left'
  if (!now?.off) return 'table'
  return now.disengaged || now.escaped || now.lost === true || Math.abs(now.x) > HW || Math.abs(now.z) > HD ? 'left' : 'reserve'
}
/* Damage by part, counted: two fires are worse than one. Append new parts. */
const PARTS = [...CRITS, 'ldLoss', 'drive', 'flow', 'slow', 'reactor48', 'battery48', 'lance48', 'orbit48', 'bay48', 'monument', 'jet96', 'capacit', 'circuit', 'push', 'spray', 'polar290', 'collector290', 'holo']
const INSTINCTS = ['aaf', 'lock', 'board', 'return', 'ctnh', 'retros', 'reload']
const UPS_AT = new Map(UPGRADES.map((k, i) => [k, i]))
if (UPGRADES.length >= UPGRADE_SLOTS) throw Error('no room for more upgrades')
/* Everything version 15 added about a ship. Facts an older record never saved stay 0; the global row says whether they were saved. */
const STATUS_N = PARTS.length + 1 + INSTINCTS.length + 1 + 22 + UPGRADE_SLOTS
function statusRow(snap, q, i, p) {
  const now = snap.raw?.[i] || {}, cn = q.cn ?? Object.fromEntries((q.crits || []).map(k => [k, 1])), parts = Array(PARTS.length + 1).fill(0), ups = Array(UPGRADE_SLOTS).fill(0)
  for (const [k, n] of Object.entries(cn)) { const at = PARTS.indexOf(k); parts[at < 0 ? PARTS.length : at] += n / 3 }
  for (const k of q.ups || []) ups[UPS_AT.get(k) ?? UPGRADE_SLOTS - 1] = 1
  const stake = [0, 1, 2, 3].map(k => 4 * Math.max(-1, Math.min(1, snap.stake?.[k]?.[i] || 0))), way = q.way || [0, 0, 0], turn = p ? -1 : 1
  return [...parts, ...hot(INSTINCTS, now.instinct ?? 'x'),
    whereabouts(q, now) === 'reserve' ? 1 : 0, (q.ldn ?? now.ld ?? 0) / 10, (now.ld ?? 0) / 10, now.bridge ? 1 : 0, q.cmd ? 1 : 0, now.commandLost79 ? 1 : 0, (q.used?.length || 0) / 3,
    now.moved ? 1 : 0, now.stationary50 ? 1 : 0, now.sleep ? 1 : 0, now.spectral66 ? 1 : 0, now.standby136 ? 1 : 0, (now.nightLoss || 0) / 3, (now.loss843 || 0) / 3, (now.transport || 0) / 2,
    ...stake, way[0], 5 * turn * way[1], 5 * turn * way[2], ...ups]
}

function shipRow(rec, snap, q, i, p, totalPts) {
  const now = snap.raw?.[i], st = { ...rec.fleet[q.id] }, held = whereabouts(q, now) === 'reserve', [x, z, yaw] = held ? [0, 0, 0] : view(p, q.x, q.z, q.yaw)
  /* Armour, speed and turrets as they are now, not as the ship was built. */
  for (const k of ['speed', 'armorFront', 'armor', 'armorRear', 'turrets']) if (Number.isFinite(now?.[k])) st[k] = now[k]
  const g = guns(st), mates = q.unit >= 0 ? snap.ships.filter(o => o.unit === q.unit && !o.dead && !o.out).length : 1
  const torp = (st.weapons || []).reduce((n, w) => n + (w.torp || 0), 0), bays = (st.weapons || []).reduce((n, w) => n + (w.bays || 0), 0)
  const crippled = !q.esc && q.hp <= q.maxHp / 2
  return [T_SHIP, q.team === p ? 1 : 0, x / HW, z / HD, Math.sin(yaw), Math.cos(yaw), ...g.fp.map(v => v / 20), ...g.ln.map(v => v / 6), ...g.rg.map(v => v / 60),
    q.hp / Math.max(1, q.maxHp), q.maxHp / 12, crippled ? 1 : 0, q.esc ? 1 : 0, (q.shields ?? 0) / 4, q.down ? 1 : 0, q.braced ? 1 : 0, q.low ? 1 : 0, q.fixed ? 1 : 0, mates / 6,
    (st.speed ?? 0) / 30, (st.armorFront ?? 0) / 6, (st.armor ?? 0) / 6, (st.armorRear ?? st.armor ?? 0) / 6, (st.turrets ?? 0) / 5, (st.shields ?? 0) / 4, (st.pts ?? 0) / Math.max(1, totalPts) * 10,
    torp / 12, bays / 8, ...arcSets(st), ...many(TRAITS, (st.weapons || []).flatMap(w => w.tr || [])),
    ...hot(ORDERS, q.order), ...many(CRITS, q.crits), ...hot(FACS, st.fac), ...hot(KINDS, st.kind ?? ''), 0, 0, 0, 0, ...statusRow(snap, q, i, p)]
}
// weapon special rules: the class table's own property names for them (game.js CLASSES weapons), one slot each and a
// last slot for any not listed; append new names, never insert. A ship's row marks every rule any of its weapons has
export const TRAITS = ['nova', 'warp', 'bio', 'pulsar', 'bomb', 'phantom290', 'phantom338', 'imp290', 'fpD', 'fpNear', 'randomBay', 'random63',
  'extra63', 'i304', 'closing', 'allround', 'wide120', 'decks45', 'ether509', 'beam499', 'dual74', 'whip', 'zz70', 'zzBase73', 'cutters', 'pulse']
const SHIP_N = GEO_N + 10 + 7 + 2 + ORDERS.length + 1 + CRITS.length + 1 + FACS.length + 1 + KINDS.length + 1 + TRAITS.length + 1 + 2 * (ARC_SETS.length + 1)
const ORD_N = FACS.length + 1 + TRAITS.length + 1 + 3 + ORD_FLAGS.length + 1 + SALVO_KINDS.length + 1 + MINE_KINDS.length + 1
if (ORD_AT + ORD_N > SHIP_N) throw Error('ordnance slots overflow the row')
const TYPES = 7, TAIL_N = TYPES + TERRAIN.length + 1        // each piece's type and terrain kind, a slot each
export const ENT_N = SHIP_N + 4 + STATUS_N + TAIL_N       // the ship columns, four slots other types use, ship status, then the tail

function pad(row, terrain) {
  while (row.length < ENT_N) row.push(0)
  row[ENT_N - TAIL_N + row[0]] = 1; if (terrain != null) row[ENT_N - TERRAIN.length - 1 + terrain] = 1
  return row
}
function blank(type, ours, x, z, yaw) { const r = [type, ours, x / HW, z / HD, Math.sin(yaw), Math.cos(yaw)]; while (r.length < SHIP_N) r.push(0); return r }

// The recorder totals ships at the END of play. Do not feed future reinforcements to
// earlier positions. The first snapshot keeps dead/out ships and reserves, too.
// Pelucidar and Hidden Convoy start without attacker hulls: arrivals (including
// any before the first snapshot) are not part of the opening fleet.
export function openingPoints(rec) {
  const first = rec.snaps[0], points = [0, 0]
  const rolling = rec.scen === 'pelu' || rec.scen === 'hidden'
  for (const q of first.ships) {
    if (q.fixed || (rolling && q.team === first.g.atk)) continue
    points[q.team] += q.pts ?? rec.fleet[q.id]?.pts ?? 0
  }
  return points
}

// one position of a saved game, from the side about to act: entity rows (MAX_ENT or all active pieces), the global row, and labels
export function encode(rec, k) {
  const snap = rec.snaps[k], p = 1 - snap.after, points = openingPoints(rec), totalPts = Math.max(1, points[0] + points[1]), ents = []
  const side = { left: [0, 0], reserve: [0, 0] }
  snap.ships.forEach((q, i) => {
    const at = whereabouts(q, snap.raw?.[i])
    if (at in side) side[at][q.team] += (q.pts ?? 0) / totalPts
    if (at === 'table' || at === 'reserve') ents.push(pad(shipRow(rec, snap, q, i, p, totalPts)))
  })
  for (const v of snap.salvos) { const [x, z, yaw] = view(p, v.x, v.z, v.yaw); const r = blank(T_SALVO, v.team === p ? 1 : 0, x, z, yaw); ordnance(r, rec, v.fids?.length ? v.fids : [v.fid], 'torp', v); r.push((v.str || 0) / 12, v.kind === 'missile' ? 1 : 0, v.kind === 'boarding' ? 1 : 0, 0); ents.push(pad(r)) }
  // a wave's craft by kind (game.js CRAFT: F fighter, B bomber, A assault boat, T torpedo bomber, O fighta-bommer, G gun-
  // cutter), each count / 8 in the slots after the geometry, which ships use for other things: the type column says which.
  // A fighter removes a whole torpedo salvo but only one bomber, so what a wave holds matters, not just how many
  for (const w of snap.waves) {
    const [x, z] = view(p, w.x, w.z, 0), r = blank(T_WAVE, w.team === p ? 1 : 0, x, z, 0), ks = w.sq ? String(w.sq).split(',') : []
    CRAFT_KINDS.forEach((k, i) => { r[GEO_N + i] = ks.filter(c => c === k).length / 8 }); r[GEO_N + CRAFT_KINDS.length] = ks.filter(c => !CRAFT_KINDS.includes(c)).length / 8
    ordnance(r, rec, w.fids, 'bays', w); r.push((w.n || ks.length || 1) / 8, 0, 0, 0); ents.push(pad(r))
  }
  for (const m of snap.mines || []) { const [x, z] = view(p, m.x, m.z, 0), r = blank(T_MINE, m.team === p ? 1 : 0, x, z, 0); ordnance(r, rec, [m.fid], null, m); ents.push(pad(r)) }
  /* The table as it stood then: a comet drifts and a broken gate leaves a rift. Games before 26 December saved it once, at the end. */
  const terrain = snap.terrain ?? rec.terrain
  for (const t of terrain) {
    const [x, z, rot] = view(p, t.x, t.z, t.rot ?? 0), r = blank(T_TERRAIN, 0, x, z, rot)
    const k2 = TERRAIN.indexOf(t.kind); r.push((t.r ?? 0) / 2, (t.a ?? 0) / 2, (t.b ?? 0) / 2, 0); ents.push(pad(r, k2 < 0 ? TERRAIN.length : k2))
  }
  /* Objective markers, and who holds each: 1 ours, -1 theirs, 0 nobody or contested. */
  for (const [mx, mz] of snap.marks?.spots || []) {
    let near = 0
    snap.ships.forEach((q, i) => { const now = snap.raw?.[i] || {}; if (whereabouts(q, now) === 'table' && !now.low && !now.spectral66 && (q.x - mx) ** 2 + (q.z - mz) ** 2 <= 2.250001) near |= q.team === p ? 1 : 2 })
    const [x, z] = view(p, mx, mz, 0), r = blank(T_MARK, near === 1 ? 1 : 0, x, z, 0); r.push(near === 1 ? 1 : near === 2 ? -1 : 0, near === 3 ? 1 : 0, 0, 0); ents.push(pad(r))
  }
  for (const [bx, bz] of snap.blasts) { const [x, z] = view(p, bx, bz, 0); ents.push(pad(blank(T_BLAST, 0, x, z, 0))) }
  // Blast markers come last and are the only pieces a crowded table can lose.
  const active = ents.length - snap.blasts.length
  const kept = ents.slice(0, Math.max(MAX_ENT, active))
  const vpUs = snap.vp?.[p] ?? 0, vpThem = snap.vp?.[1 - p] ?? 0, ptsUs = points[p], ptsThem = points[1 - p]
  // bfgMind already in team order
  const mindUs = rec.minds?.[p], mindThem = rec.minds?.[1 - p]
  /* No turn limit is Infinity in a live game and null once saved. */
  const max = Number.isFinite(snap.max) && snap.max > 0 ? snap.max : 0, ours = v => p ? -v : v, saved = snap.rr ? 1 : 'prog' in snap ? .5 : 0, v = snap.verdict, points2 = snap.marks?.points
  /* The mission: whether these facts were saved (a half when fillGoals.mjs worked them out), who would win on objectives now, progress towards the goal, marker points, rerolls, and ships gone or held back. */
  const mission = [saved, Number.isFinite(v) ? 1 : 0, ours(v ?? 0) > 0 ? 1 : 0, ours(v ?? 0) < 0 ? 1 : 0, ours(snap.prog ?? 0), points2 ? 1 : 0, (points2?.[p] ?? 0) / 10, (points2?.[1 - p] ?? 0) / 10,
    (snap.rr?.[p] ?? 0) / 3, (snap.rr?.[1 - p] ?? 0) / 3, side.left[p], side.left[1 - p], side.reserve[p], side.reserve[1 - p], (snap.g?.first ?? 0) === p ? 1 : 0, snap.turn / 10, max ? 0 : 1,
    snap.draw ? 1 : 0, snap.draw?.[0] ?? 0, snap.draw?.[1] ?? 0]   // the draw rule (stalemate.js): saved, quiet spell 0 to 1, level now
  const glob = [max ? snap.turn / max : 0, max ? (max - snap.turn) / max : 0, vpUs / totalPts, vpThem / totalPts, ptsUs / totalPts, ptsThem / totalPts,
    (snap.g?.atk ?? 1) === p ? 1 : 0, ...hot(MINDS, mindUs), ...hot(MINDS, mindThem), ...mission, ...ruleHot(rec.ruleset)]
  const scen = Math.max(0, SCENARIOS.indexOf(rec.scen))
  const final = rec.vp || [0, 0], m = /^SEAT([01]) WINS/.exec(rec.result || '')
  const label = { margin: (final[p] - final[1 - p]) / totalPts, result: m ? (+m[1] === p ? 0 : 2) : 1, judged: snap.judged ?? null }   // judged: self-play, the search's own [win, draw, loss, margin]. 0 win, 1 draw, 2 loss
  return { ents: kept, glob, scen, ctx: context(rec, p), label, overflow: ents.length - kept.length }
}
export const GLOB_N = 7 + (MINDS.length + 1) * 2 + 20 + RULES_N

// pair relations for the attention bias, from the GEO columns only. pairs.py computes the same in the trainer
// (storing them would cost 64 x 64 rows per position); test_parity checks the two agree
export const PAIR_N = 14
const arcIdx = rel => { const a = Math.abs(rel); return a <= Math.PI / 4 + 1e-4 ? 0 : a >= 3 * Math.PI / 4 - 1e-4 ? 3 : rel < 0 ? 1 : 2 }
export function pairs(ents) {
  const n = ents.length, out = new Float32Array(n * n * PAIR_N)
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const a = ents[i], b = ents[j], o = (i * n + j) * PAIR_N
    const dx = (b[GEO.x] - a[GEO.x]) * HW, dz = (b[GEO.z] - a[GEO.z]) * HD, cm = Math.hypot(dx, dz) / CM
    // the game's heading convention: forward is (-sin, -cos), right is (cos, -sin)
    const fa = [-a[GEO.sin], -a[GEO.cos]], ra = [a[GEO.cos], -a[GEO.sin]], fb = [-b[GEO.sin], -b[GEO.cos]], rb = [b[GEO.cos], -b[GEO.sin]]
    const relA = Math.atan2(dx * ra[0] + dz * ra[1], dx * fa[0] + dz * fa[1]), relB = Math.atan2(-dx * rb[0] - dz * rb[1], -dx * fb[0] - dz * fb[1])
    out[o] = cm / 60; out[o + 1] = Math.sin(relA); out[o + 2] = Math.cos(relA)
    if (a[GEO.type] === T_SHIP && b[GEO.type] === T_SHIP) {
      const ai = arcIdx(relA), bi = arcIdx(relB); out[o + 3 + ai] = 1; out[o + 7 + bi] = 1
      const inRange = a[GEO.range + ai] * 60 >= cm
      out[o + 11] = inRange ? a[GEO.fp + ai] : 0; out[o + 12] = inRange ? a[GEO.lance + ai] : 0
    }
    out[o + 13] = a[GEO.ours] === b[GEO.ours] ? 1 : 0
  }
  return out
}

// Context codes (CTX_N per position, export.mjs ctx.u16), each an index into a learned table in the network. The network
// adds codes that nest, so a rare level leans on its parent: scenario = family (FF of the scenario code FFSVV, scenfam.js)
// + sub-family (FFS) + the scenario itself; side = faction + fleet list. Role (attacker or not) is in the global row, and
// the context layers learn how it combines with the rest. Tables are sized well past today's levels (CTX_SIZES); new
// lists and factions are appended to their vocabularies, never inserted, so existing indices keep their meaning.
// Index 0 is "unknown" in every table
export const LIST_VOCAB = ['', 'gothic', 'armageddon', 'bastion', 'bakka', 'explorator', 'crusade', 'wolf509', 'expedition', 'banisher',
  'banishergk', 'greentide', 'harvest', 'corsair', 'hivefleet', 'crusade13', 'kororvesh', 'renegades', 'incursion', 'kabal5', 'dynasty',
  'merchantfleet', 'craftworld', 'vanguard4', 'gestating']
export const LIST_FAC = { gothic: 'imperial', armageddon: 'imperial', bastion: 'imperial', bakka: 'imperial', explorator: 'mechanicus',
  crusade: 'marines', wolf509: 'rogue', expedition: 'rogue', banisher: 'inquisition', banishergk: 'inquisition', greentide: 'orks',
  harvest: 'necrons', corsair: 'eldar', hivefleet: 'tyranids', crusade13: 'chaos', kororvesh: 'tau', renegades: 'chaos', incursion: 'chaos',
  kabal5: 'darkeldar', dynasty: 'necrons', merchantfleet: 'tau', craftworld: 'eldar', vanguard4: 'tyranids', gestating: 'tyranids' }
export const CTX_N = 6, CTX_SIZES = { fam: 100, sub: 1000, fac: 32, list: 256 }
export function context(rec, p) {
  const code = SCEN_FAM[rec.scen] || '', fam = code ? +code.slice(0, 2) : 0, sub = code ? +code : 0
  const side = t => { const id = rec.lists?.[t], li = LIST_VOCAB.indexOf(id), f = FACS.indexOf(LIST_FAC[id] ?? '') + 1; return [f, li < 0 ? 0 : li] }
  return [fam, sub, ...side(p), ...side(1 - p)]
}
