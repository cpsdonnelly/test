// Scenario codes: FF S VV (5 digits). FF = family by primary objective, S = sub-family by
// what shapes play inside it, VV = variant, ordered so that similar scenarios get near numbers.
// Room: 99 families x 10 sub-families x 100 variants = 99,000 codes, over 300x today's ~240.
// Run: node scenarios/codes.mjs <BFG-Scenarios catalogue/scenarios.json> > scenarios/codes.json
import { readFileSync } from 'node:fs'
const cat = JSON.parse(readFileSync(process.argv[2], 'utf8'))

// Families: first matching rule wins, so order runs from most to least specific.
export const FAMILIES = [
  [60, 'Planetary assault and exterminatus', /exterminat|planetary assault|planet ?strike|low orbit|bombard|assault points|invasion|planetfall|planet fall/],
  [50, 'Raid on a fixed target', /\braid|destroy the docks|space ?port|orbital (station|installation|defen)|starbase|space station|base\b|docks|installation|refinery|collector/],
  [40, 'Convoy and escort', /convoy|transports?|cargo|freighter|escort the|merchant|treasure fleet/],
  [30, 'Breakthrough, blockade run and escape', /blockade|break ?through|run the|escape|exit (the|from)|leave (the|by)|gauntlet|evacuat|disengage .*edge|runner/],
  [70, 'Hunt, search and reconnaissance', /hunt|search|reconnaiss|scout|contact markers?|hidden|counters? face-down|locate|find the/],
  [80, 'Rearguard, defence and last stand', /rear ?guard|last stand|hold the line|hold out|survive|defend|siege|holding action/],
  [20, 'Ambush and surprise attack', /ambush|surprise|trap\b|caught|bait/],
  [90, 'Special objective', /board|captur|rescue|assassinat|retriev|recover|artefact|artifact|hulk|derelict|race|prophecy|daemon|warp rift|ritual/],
  [10, 'Pitched battle', /./],
]
// Sub-families: what most changes play inside a family.
export const SUBS = [
  [1, 'terrain or hazard dominated', /asteroid|nebula|warp (storm|rift)|ion storm|gas cloud|solar flare|radiation|black hole|minefield|mines\b|storm/],
  [2, 'reinforcements and escalation', /reinforce|escalat|arriv|reserve|enter (from|on) turn|waves?\b/],
  [3, 'three or more sides', /three[- ]way|three player|multi-?player|third (player|fleet|party)|alien intervention|both players.*(alien|third)/],
  [4, 'small game or set roster', /small[- ]game|cruiser clash|fixed (fleet|roster)|set force|\b(two|three|four) cruisers/],
  [5, 'campaign chapter', /chapter|mission (one|two|three|four|five|six|seven|eight|nine|ten|[0-9])|campaign|battle [0-9]/],
  [0, 'standard', /./],
]
// The game's 30 built-in scenarios, by their catalogue counterpart.
export const CORE = {
  clash: 'bk-cruiser-clash', fleet: 'bk-fleet-engagement', engage: 'bk-fleet-engagement', raid: 'bk-the-raiders',
  blockade: 'bk-blockade-run', chance: 'bk-chance-encounter', assault: 'bk-planetary-assault', bait: 'bk-the-bait',
  convoy: 'bk-convoy', rear: 'bk-rearguard-attack', navigate: 'bk-navigate-the-storm', docks: 'bk-destroy-the-docks',
  purge: 'bk-exterminatus', alien135: 'bk-alien-intervention', surprise136: 'bk-surprise-attack',
  escalation: 'bk-escalating-engagement', mach: 'bk-macharias-end', daemon131: 'bk-daemon-blockade',
  iyanden: 'fm03-craftworld-assault', parol132: 'm14-parols-bait', pelu: 'm14-pelucidar',
}
const text = r => [r.title, r.summary, r.special_rules, r.type].flat().join(' ').toLowerCase()
const pick = (rules, t) => rules.find(([, , re]) => re.test(t))
// Family: the title decides when it names an objective; otherwise the objective the summary
// mentions most often, counting whole matches, with rule order breaking ties.
const famOf = r => {
  const t = r.title.toLowerCase(), byTitle = pick(FAMILIES.slice(0, -1), t)
  if (byTitle) return byTitle
  const body = [r.summary, r.special_rules].flat().join(' ').toLowerCase()
  let best = FAMILIES.at(-1), bn = 0
  for (const f of FAMILIES.slice(0, -1)) { const n = (body.match(new RegExp(f[2].source, 'g')) || []).length; if (n > bn) { bn = n; best = f } }
  return bn >= 2 ? best : FAMILIES.at(-1)
}
// The rulebook's own scenarios anchor the families by hand.
const ANCHOR = {
  'privateer-s1-wolf-packs':[40,0],
  'privateer-s2-tau-space-tau-trade':[40,0],
  'm19-evacuation-sylkell':[60,0],
  'nem-longest-travel':[30,0],
  'm16-bairsten-prime':[60,5],
  'm16-laurentix':[60,2],
  'm16-belis-corona-battle':[60,5],
  'dd-ch1-m4':[40,1],
  'dd-ch1-m6':[30,5],
  'wr-solblade-do-not-falter':[60,2],
  'star-1-dark-crescent':[30,1],
  'star-7-prophecy':[30,1],

  'wr-commerce-raiders':[40,2],
  'wr-fleet-engagement-variant':[10,0],
  'tp-b3-unexpected-encounter':[10,1],
  'tp-c2-brace-for-impact':[10,1],
  'inv-conquest':[90,0],
  'wr-solblade-ahbtospars-folly':[60,0],
  'wr-solblade-master-node':[60,0],
  'dd-barrage':[60,0],
  'wr-cat-and-mouse':[80,0],
  'wr-down-the-slot':[40,0],
  'wr-diversions':[90,0],
  'ws-torpedo-run':[30,0],
  'dd-ch2-abandon':[90,1],
  'dd-silent-strike':[50,1],
  'nem-gunnery-practice':[80,1],
  'wr-who-goes-there':[70,1],
  'wr-haven':[50,1],
  'dd-ch1-m2':[30,1],
  'dd-ch1-m9':[90,1],
  'm01-corribra-4':[70,1],
  'star-6-unravelling':[90,1],
  'nem-kravertus':[90,1],
  'm05-cadian-line':[30,2],
  'm13-murder':[50,2],
  'dd-ch1-m10':[90,2],
  'wr-the-corpse':[90,4],
  'fo34-fate-of-the-abhorrence':[90,4],
  'dd-ch1-m3':[90,5],
  'tv-bbgm-chance-encounter':[90,0], 'tv-bbgm-raiders':[40,0], 'tv-bbgm-escalating-engagement':[10,2], 'tv-star-fort-assault':[50,0], 'm14-gauntlet':[40,0], 'wr-spreading-war-raid-1-convoy':[40,0], 'bk-cruiser-clash': [10, 4], 'bk-fleet-engagement': [10, 0], 'bk-chance-encounter': [10, 0], 'bk-escalating-engagement': [10, 2],
  'bk-the-raiders': [50, 0], 'bk-destroy-the-docks': [50, 0], 'bk-convoy': [40, 0], 'bk-blockade-run': [30, 0], 'bk-daemon-blockade': [30, 3],
  'bk-the-bait': [20, 0], 'bk-surprise-attack': [20, 0], 'bk-rearguard-attack': [80, 0], 'bk-navigate-the-storm': [30, 1],
  'bk-planetary-assault': [60, 0], 'bk-exterminatus': [60, 0], 'bk-alien-intervention': [10, 3], 'bk-macharias-end': [80, 0],
  'fm03-craftworld-assault': [60, 0], 'm14-parols-bait': [20, 4], 'm14-pelucidar': [50, 2] }
// bag of words for ordering within a sub-family
const STOP = new Set('the and a of to in on is are be with for any each at by from as that this or it its their his they may can not one two all must within table edge fleet fleets ships ship player players turn turns game cm'.split(' '))
const bag = t => { const m = new Map(); for (const w of t.match(/[a-z']{3,}/g) || []) if (!STOP.has(w)) m.set(w, (m.get(w) || 0) + 1); return m }
const df = new Map(); const bags = new Map()
for (const r of (Array.isArray(cat)?cat:[])) { const b = bag(text(r)); bags.set(r.id, b); for (const w of b.keys()) df.set(w, (df.get(w) || 0) + 1) }
const vec = id => { const b = bags.get(id), v = new Map(); let n = 0; for (const [w, c] of b) { const x = c * Math.log(cat.length / df.get(w)); v.set(w, x); n += x * x } n = Math.sqrt(n) || 1; for (const [w, x] of v) v.set(w, x / n); return v }
const V = new Map((Array.isArray(cat)?cat:[]).map(r => [r.id, vec(r.id)]))
const cos = (a, b) => { let s = 0; for (const [w, x] of V.get(a)) s += x * (V.get(b).get(w) || 0); return s }

// Apply source-verified family changes without renumbering unrelated variants.
if(process.argv.includes('--anchors-only')){
 const book=JSON.parse(readFileSync(process.argv[2],'utf8')),used=new Set(Object.values(book.scenarios).map(x=>x.code))
 for(const [id,[f,sub]] of Object.entries(ANCHOR)){
  const rec=book.scenarios[id],prefix=String(f*10+sub);if(!rec||rec.code.startsWith(prefix))continue;
  let i=1;while(i<=99&&used.has(prefix+String(i).padStart(2,'0')))i++
  if(i>99)throw Error('subfamily full');rec.code=prefix+String(i).padStart(2,'0');used.add(rec.code)
 }
 for(const [k,id] of Object.entries(CORE))if(book.scenarios[id])book.core[k]=book.scenarios[id].code
 console.log(JSON.stringify(book,null,1));process.exit(0)
}
const groups = new Map()
for (const r of cat) {
  const t = text(r), a = ANCHOR[r.id], f = a ? [a[0]] : famOf(r), s = a ? [a[1]] : pick(SUBS, t)
  const k = f[0] * 10 + s[0]; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r.id)
}
const out = { format: 'FFSVV: family, sub-family, variant; similar scenarios get near codes', families: Object.fromEntries(FAMILIES.map(f => [f[0], f[1]])), subs: Object.fromEntries(SUBS.map(s => [s[0], s[1]])), scenarios: {}, core: {} }
for (const [k, ids] of [...groups].sort((a, b) => a[0] - b[0])) {
  // order: start at the scenario most like the rest, then always step to the nearest unvisited one
  const centre = ids.map(a => [a, ids.reduce((s, b) => s + cos(a, b), 0)]).sort((a, b) => b[1] - a[1])[0][0]
  const order = [centre], left = new Set(ids.filter(x => x !== centre))
  while (left.size) { const last = order.at(-1); let best = null, bv = -1; for (const b of left) { const c = cos(last, b); if (c > bv) { bv = c; best = b } } order.push(best); left.delete(best) }
  const step = Math.max(1, Math.min(5, Math.floor(98 / order.length)))   // gaps leave room to insert similar scenarios later
  order.forEach((id, i) => { const r = cat.find(x => x.id === id); out.scenarios[id] = { code: String(k * 100 + 1 + i * step).padStart(5, '0'), title: r.title } })
}
for (const [g, id] of Object.entries(CORE)) out.core[g] = out.scenarios[id]?.code
console.log(JSON.stringify(out, null, 1))
