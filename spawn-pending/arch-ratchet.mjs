// Architecture ratchet (Claude, 18 Dec). Run before every push: node audit/arch-ratchet.mjs
// Counts patch-shaped code in game.js. A count may go DOWN (then run with --save to lock the
// lower number in) but must never go UP. If it would go up, the change belongs in a hook or
// in rules.js instead (see audit/architecture-plan.md). Reads files only; plays no games.
import fs from 'fs'
const src = fs.readFileSync(new URL('../game.js', import.meta.url), 'utf8')
const count = re => (src.match(re) || []).length
const uniq = re => new Set(src.match(re) || []).size
const now = {
  taskNumberedFunctions: count(/function [A-Za-z_]+[0-9]{3,4}\b/g),
  taskNumberedStateFields: uniq(/\bG\.[a-zA-Z]+[0-9]{3,4}\b/g),
  taskNumberedShipFields: uniq(/\b[stu]\.[a-zA-Z]+[0-9]{3,4}\b/g),
  scenarioNameChecks: count(/scen *[!=]== *['"][a-z0-9]+['"]/g),
  fanSheetNumberChecks: count(/\bn *=== *[0-9]{3,5}\b|\bfan[0-9]{4,5}\b/g),
  inlineMarkerOffsets: count(/WR[*+][0-9.e-]+|2\*WR/g),
  inlineSurvivalOdds: count(/\b[45]\/6\b/g),
  linesOver2000Chars: src.split('\n').filter(l => l.length > 2000).length,
}
const file = new URL('./arch-baseline.json', import.meta.url)
if (process.argv.includes('--save') || !fs.existsSync(file)) {
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {}
  for (const k in now) if (k in old && now[k] > old[k]) { console.error(`refusing --save: ${k} went up ${old[k]} -> ${now[k]}`); process.exit(1) }
  fs.writeFileSync(file, JSON.stringify(now, null, 1) + '\n'); console.log('baseline saved', now); process.exit(0)
}
const base = JSON.parse(fs.readFileSync(file)); let bad = 0
for (const k in now) {
  const d = now[k] - base[k]
  console.log(`${d > 0 ? 'UP  ' : d < 0 ? 'down' : 'same'} ${k}: ${base[k]} -> ${now[k]}`)
  if (d > 0) bad++
}
if (bad) { console.error(`\n${bad} count(s) went up. Put the rule in rules.js or a scenario hook instead (audit/architecture-plan.md).`); process.exit(1) }
if (Object.keys(now).some(k => now[k] < base[k])) console.log('\nSomething went down: run with --save to lock it in.')
