// Architecture ratchet (Claude, 18 Dec). Run before every push: node audit/arch-ratchet.mjs
// Counts patch-shaped code in game.js. A count may go DOWN (then run with --save to lock the
// lower number in) but must never go UP. If it would go up, the change belongs in a hook or
// in rules.js instead (see audit/architecture-plan.md). Reads files only; plays no games.
// Judgement comes first (owner, 26 Dec: exceptions may be needed). Where a rise is the clearer code, record why:
//   node audit/arch-ratchet.mjs --allow <count> "<reason>"
// The new number and the reason go in arch-baseline.json, where a reviewer can disagree with them.
import fs from 'fs'
const src = fs.readFileSync(new URL('../game.js', import.meta.url), 'utf8')
/* A simulation may pass fixtures and attach listeners. It cannot rewrite the engine. */
const bench=fs.readFileSync(new URL('../sharpbench.mjs', import.meta.url),'utf8')
if(/\bpatch\s*\(|\bsrc\.(?:replace|includes)\s*\(|\breadFileSync\(['"]game\.js['"]\)\s*\.replace/.test(bench)){
  throw Error('Use the shared loader, bench settings and observation API; do not rewrite gameplay')
}
if (/Number\(\s*(?:missionPlan\(\)|plan)\.\w+\s*(?:&&|\))/.test(src)) {
  throw Error('Read optional mission modifiers through an explicit numeric default')
}
/* Retire direct dispatch in migrated builders. Removing a scenario check
   elsewhere must not buy another hardcoded exception in these functions. */
const builders=['defaultBuild','patrolStarter','ownerFleet','buildWhy','scenarios187','aiBuild','LIMIT_']
for(const name of builders){
 const start=src.indexOf('function '+name+'(')
 if(start<0)throw Error('Missing guarded fleet builder: '+name)
 const end=src.indexOf('\n}',start)
 if(end<start)throw Error('Expected multi-line builder: '+name)
 const body=src.slice(start,end)
 if(/\bscen\s*[!=]==?\s*['"]|\bfan\d{4,5}\b|\]\.includes\(G\??\.scen\)/.test(body)){
  throw Error(name+': put fleet exceptions on the scenario or sheet, not in a builder')
 }
}
/* Saving and inspecting a different table cannot swap the active game, even briefly. */
const validation=src.slice(src.indexOf('function graph1056('),src.indexOf('function edit385UI('))
if(!validation.includes('checkGraph(g,missionPlan(g),CLASSES)')||!validation.includes('resumeIssue(next,boardFacts(hw,hd))')||
 /\b(?:G|HW|HD)\s*=(?!=)|\bfan\d{4,5}\b|\bscen\s*[!=]==?\s*['"]/.test(validation)){
 throw Error('Keep position validation independent of the active table; pass the candidate and its plan')
}
const count = re => (src.match(re) || []).length
const uniq = re => new Set(src.match(re) || []).size
const now = {
  taskNumberedFunctions: count(/function [A-Za-z_]+[0-9]{3,4}\b/g),
  taskNumberedStateFields: uniq(/\bG\.[a-zA-Z]+[0-9]{3,4}\b/g),
  taskNumberedShipFields: uniq(/\b[stu]\.[a-zA-Z]+[0-9]{3,4}\b/g),
  scenarioNameChecks: count(/scen *[!=]== *['"][a-z0-9]+['"]/g),
  scenarioListChecks: count(/\]\.includes\((?:G\.)?scen\)|\bscen *(?:in|[!=]=) *[A-Z_]{2,}\b/g),
  /* `if (this mission has a comet)` in general code. Better: the sheet names a step or a value and the engine asks for it. */
  missionFlagChecks: count(/!!?(?:missionPlan\(\)|\bplan)\.\w+|(?:missionPlan\(\)|\bplan)\.\w+(?=\s*(?:\)|&&|\|\||\?(?!\.)|[!=]==))/g),
  fanSheetNumberChecks: count(/\bn *=== *[0-9]{3,5}\b|\bfan[0-9]{4,5}\b/g),
  inlineMarkerOffsets: count(/WR[*+][0-9.e-]+|2\*WR/g),
  inlineSurvivalOdds: count(/\b[45]\/6\b/g),
  linesOver2000Chars: src.split('\n').filter(l => l.length > 2000).length,
}
const file = new URL('./arch-baseline.json', import.meta.url)
const allow = process.argv.indexOf('--allow')
if (allow > 0) {
  const [k, why] = process.argv.slice(allow + 1), old = JSON.parse(fs.readFileSync(file))
  if (!(k in now) || !why || why.length < 20) { console.error('Name one count and give the reason in a sentence.'); process.exit(1) }
  if (!(now[k] > old[k])) { console.error(k + ' has not gone up'); process.exit(1) }
  old.exceptions = [...(old.exceptions || []), { count: k, from: old[k], to: now[k], why }]; old[k] = now[k]
  fs.writeFileSync(file, JSON.stringify(old, null, 1) + '\n'); console.log('allowed', k, now[k]); process.exit(0)
}
if (process.argv.includes('--save') || !fs.existsSync(file)) {
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {}
  for (const k in now) if (k in old && now[k] > old[k]) { console.error(`refusing --save: ${k} went up ${old[k]} -> ${now[k]}`); process.exit(1) }
  fs.writeFileSync(file, JSON.stringify({ ...now, ...(old.exceptions && { exceptions: old.exceptions }) }, null, 1) + '\n'); console.log('baseline saved', now); process.exit(0)
}
const base = JSON.parse(fs.readFileSync(file)); let bad = 0
for (const k in now) {
  if (!(k in base)) { console.log(`new  ${k}: ${now[k]}, run with --save`); continue }
  const d = now[k] - base[k]
  console.log(`${d > 0 ? 'UP  ' : d < 0 ? 'down' : 'same'} ${k}: ${base[k]} -> ${now[k]}`)
  if (d > 0) bad++
}
if (bad) { console.error(`\n${bad} count(s) went up. Put the rule in rules.js or a scenario hook instead (audit/architecture-plan.md).`); process.exit(1) }
if (Object.keys(now).some(k => now[k] < base[k])) console.log('\nSomething went down: run with --save to lock it in.')
