// Audit: each upgrade in game.js UPS against the XR rules text (bfgxr/rules/*.md). For every upgrade, find its name in
// the rules and the costs written within the next 200 characters; flag an upgrade whose price is not among them.
// Run from the game root: node audit/upgrades_vs_xr.mjs <dir of XR rules .md>
import { readFileSync, readdirSync } from 'node:fs'
import { loadGame } from './loadgame.mjs'
const dir = process.argv[2], text = readdirSync(dir).filter(f => f.endsWith('.md')).map(f => readFileSync(dir + '/' + f, 'utf8')).join('\n')
const low = text.toLowerCase()
const { UPS } = await loadGame(['UPS'])
const out = { ok: 0, notFound: [], differ: [] }
for (const [id, u] of Object.entries(UPS)) {
  const name = (u.name || '').toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').trim(); if (!name) continue
  const costs = new Set(); let i = -1, seen = 0
  while ((i = low.indexOf(name, i + 1)) >= 0) { seen++; const win = low.slice(Math.max(0, i - 60), i + name.length + 200)
    for (const m of win.matchAll(/\+?(\d+)\s*(?:pts|points|pt)\b|\((?:\+)?(\d+)\s*pts?\)|\|\s*\+?(\d+)\s*(?:\/\s*\d+)?\s*\|/g)) costs.add(+(m[1] || m[2] || m[3])) }
  if (!seen) out.notFound.push(`${id} "${u.name}" ${u.pts}`)
  else if (u.pts != null && !costs.has(u.pts) && !(u.pts === 0 && /free|no change in cost|no cost/.test(low.slice(low.indexOf(name), low.indexOf(name) + 260)))) out.differ.push(`${id} "${u.name}" game ${u.pts}, rules near the name: ${[...costs].join(', ') || 'none'}`)
  else out.ok++
}
console.log(`ok ${out.ok}\n\nDIFFER (${out.differ.length})\n${out.differ.join('\n')}\n\nNOT IN XR TEXT (${out.notFound.length})\n${out.notFound.join('\n')}`)
