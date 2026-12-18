// Checks every "Grid sketch" against its scenario's own text and renders it booklet-style, to scale.
//   node atlas/check.mjs <dir of scenarios/fanzine texts at the queue's commit> <out dir>
// For each sketch it lists the distances the drawing implies (zone depths, sizes and offsets from the table edges,
// ring radii, arrow lengths, line offsets, marker offsets) and flags any that the scenario text never states:
// a flagged distance is either an illustration choice that should not look like a rule, or a mistake.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { svg, parse } from './draw.mjs'
const [src, out] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const q = JSON.parse(readFileSync('audit/missionQueue984.json', 'utf8')), sheets = JSON.parse(readFileSync('audit/blueprintMaps991.json', 'utf8')).sheets
const near = (a, list) => list.some(b => Math.abs(a - b) < .6)
const report = []
for (const row of q) {
  const sh = sheets[row.id]; if (!sh || sh.kind !== 'Grid sketch') continue
  const [W, H] = sh.frame || [180, 120]
  const path = src + '/' + row.url.split(/\/[0-9a-f]{40}\//)[1]
  const text = existsSync(path) ? readFileSync(path, 'utf8') : ''
  // distances the text states: "45cm", "45 cm", "45-cm", "45 centimetres", also inches converted
  // Strip paired words in quotes before looking for inches. “4-6” is a die band, not six inches.
  const withoutQuotes = text.replace(/(?:^|[\s(])"([^"\n]+)"/gm, ' $1 ')
  const stated = [...text.matchAll(/(\d+(?:\.\d+)?)\s*-?\s*(?:cm|centimet)/gi)].map(m => +m[1])
    .concat([...withoutQuotes.matchAll(/(?<![\d.\-–])(\d+(?:\.\d+)?)(?:["″]|''|\s*inch(?:es)?\b)/gi)].map(m => +m[1] * 2.54))
  const radii=[...text.matchAll(/(\d+(?:\.\d+)?)\s*cm\s+diameter\s+circle/gi)].map(m=>+m[1]/2)
  if(row.id==='wr-the-corpse'&&/60mm base/i.test(text))radii.push(60/20)
  const implied = []
  const edge = (v, lo, hi) => Math.min(Math.abs(v - lo), Math.abs(hi - v))
  for (const { op, n, label } of parse(sh.drawing)) {
    if ('abr'.includes(op)) {
      const [x, y, w, h] = n, fullW = w >= W - .01, fullH = h >= H - .01
      if (fullW && !fullH) { implied.push(['zone depth', h, label]); if (y > .01 && y + h < H - .01) implied.push(['zone offset', Math.min(y, H - y - h), label]) }
      else if (fullH && !fullW) { implied.push(['zone width', w, label]); if (x > .01 && x + w < W - .01) implied.push(['zone offset', Math.min(x, W - x - w), label]) }
      else if (op !== 'r') { implied.push(['zone size', w, label], ['zone size', h, label]); for (const v of [x, W - x - w, y, H - y - h]) if (v > .01) implied.push(['zone offset', v, label]) }
    } else if (op === 'c') implied.push(['ring radius', n[2], label])
    else if (op === 'l') { if (n[1] > .01 && n[1] < H - .01) implied.push(['line offset', edge(n[1], 0, H), label]) }
    else if (op === 'v') { if (n[0] > .01 && n[0] < W - .01) implied.push(['line offset', edge(n[0], 0, W), label]) }
    else if (op === 'p' || op === 'o') {
      const [x, y] = n
      if (Math.abs(x - W / 2) > .01) implied.push(['marker offset', edge(x, 0, W), label])
      if (Math.abs(y - H / 2) > .01) implied.push(['marker offset', edge(y, 0, H), label])
    }
  }
  // the table's own measures and the centre are not claims; anything else the text never states is flagged
  const free = [W, H, W / 2, H / 2], comp = stated.flatMap(v => [W - v, H - v])
  const flags = implied.filter(([k, v, l]) => l !== '?' && !(k==='ring radius'&&near(v,radii)) && !near(v, stated) && !near(v, free) && !near(v, comp)).map(([k, v, l]) => `${k} ${Math.round(v * 10) / 10}cm${l && l !== '-' ? ' (' + l.replace(/_/g, ' ') + ')' : ''}`)
  report.push({ sheet: sh.sheet, id: row.id, title: row.title, text: !!text, ...(radii.length?{radii}:{}), stated: [...new Set(stated)].sort((a, b) => a - b), flags })
  writeFileSync(`${out}/${String(sh.sheet).padStart(3, '0')}-${row.id}.svg`, svg(sh, String(sh.sheet).padStart(3, '0') + ' ' + row.title, [...stated,...radii]))
}
writeFileSync(out + '/report.json', JSON.stringify(report, null, 1))
const bad = report.filter(r => r.flags.length)
console.log(report.length, 'sketches;', bad.length, 'with distances the text never states;', report.filter(r => !r.text).length, 'without text')
