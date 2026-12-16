// Audit: every ship class in game.js against bfgxr/data/ships.json (the XR rulebook data, cpsdonnelly/BFG branch
// claude/battlefleet-gothic-simulator-3sUkl). Prints each stat that differs.
// Run from the game root: node audit/ships_vs_xr.mjs <xr ships.json>
import { readFileSync } from 'node:fs'
import { loadGame } from './loadgame.mjs'
const xr = JSON.parse(readFileSync(process.argv[2], 'utf8')).ships
const { CLASSES, POINTS } = await loadGame(['CLASSES', 'POINTS'])
const norm = s => s.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[’']/g, '').replace(/-?class\b/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/\b(the|grand)\b/g, '').trim()
const kindOf = n => /nova/i.test(n) ? 'nova' : /lance|ion cannon|ether cannon|particle whip|warp cannons/i.test(n) ? 'lance' : /gravitic/i.test(n) ? 'torp' : /railgun/i.test(n) ? 'battery' : /lance/i.test(n) ? 'lance' : /torp/i.test(n) ? 'torp' : /launch|bays/i.test(n) ? 'bays' : /batter|weapon|gun|cannon|lightning arc|hives of nurgle/i.test(n) ? 'battery' : null
const xrSum = s => { const o = {}; for (const w of s.weapons || []) { const k = kindOf(w.name || w.raw || ''); if (k === 'bays' && w.bays) { (o.bays ??= { v: 0, r: 0 }).v += w.bays.reduce((a, b) => a + (+b.strength || 0), 0); continue } if (k === 'nova') { (o.nova ??= { v: 0, r: 0 }).v += 1; o.nova.r = w.range_max_cm; continue } if (!k || w.value_int == null) { if (k && /D\d|d\d|\+/.test(w.value || '')) o.variable = 1; continue } const n = (w.mounts || [{}]).length; (o[k] ??= { v: 0, r: 0 }).v += w.value_int * n; o[k].r = Math.max(o[k].r, w.range_max_cm || 0) } return o }
const gSum = c => { const o = {}; for (const w of c.weapons || []) { const k = w.nova ? 'nova' : w.lance ? 'lance' : w.torp ? 'torp' : w.bays ? 'bays' : w.fp ? 'battery' : null; if (!k) continue; const v = w.lance || w.torp || w.bays || w.fp || 1; (o[k] ??= { v: 0, r: 0 }).v += v; o[k].r = Math.max(o[k].r, w.range || 0) } return o }
const byName = new Map(); for (const s of xr) { const k = norm(s.name); if (!byName.has(k)) byName.set(k, []); byName.get(k).push(s) }
const rows = [], unmatched = []
for (const [id, c] of Object.entries(CLASSES)) {
  if (c.fixed || c.defence || c.ground) continue
  const k = norm(c.title || id); let cand = byName.get(k)
  if (!cand) { const alt = [...byName.keys()].filter(x => x.split(' ')[0] === k.split(' ')[0] && x.split(' ').at(-1) === k.split(' ').at(-1)); if (alt.length === 1) cand = byName.get(alt[0]) }
  if (!cand) { const alt = [...byName.keys()].filter(x => x.length > 4 && (k.endsWith(' ' + x) || x.endsWith(' ' + k) || k.startsWith(x + ' ') || x.startsWith(k + ' '))).sort((a, b) => Math.abs(a.length - k.length) - Math.abs(b.length - k.length)); if (alt.length) cand = byName.get(alt[0]) }
  if (!cand) { unmatched.push(id + ' (' + c.title + ')'); continue }
  const s = cand[0], d = []
  const cmp = (what, g, x) => { if (x != null && g != null && g !== x) d.push(`${what} ${g} vs XR ${x}`) }
  cmp('points', POINTS[id], s.points); cmp('hits', c.hp, s.hits); cmp('speed', c.speed, s.speed_cm)
  cmp('turn', c.turn ?? 45, s.turn_deg); cmp('shields', c.shields, s.shields); cmp('turrets', c.turrets, s.turrets)
  cmp('armour front', c.armorFront ?? c.armor, s.armour?.front); cmp('armour', c.armor, s.armour?.other)
  const g = gSum(c), x = xrSum(s)
  if (x.variable) d.push('(XR weapons have dice values; weapons not compared)')
  else for (const t of new Set([...Object.keys(g), ...Object.keys(x)])) { cmp(t + ' total', g[t]?.v ?? 0, x[t]?.v ?? 0); if (g[t] && x[t] && t !== 'torp' && t !== 'bays') cmp(t + ' range', g[t].r, x[t].r) }
  if (d.length && !(d.length === 1 && d[0].startsWith('('))) rows.push(`${id} = ${s.name} [${s.faction}]: ${d.join('; ')}`)
}
console.log(rows.join('\n')); console.log(`\n${rows.length} classes differ; unmatched (${unmatched.length}): ${unmatched.join(', ')}`)
