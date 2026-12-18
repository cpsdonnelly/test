import {orbit} from "./orbits483.mjs"
// Booklet-style scenario maps from the sketch geometry in audit/blueprintMaps991.json ("Grid sketch" sheets).
// Same look as the booklet's own maps (bfgxr/rules media): white table, thin black outlines, bold capital labels,
// dashed double-headed dimension arrows with "Ncm" on the line. Drawn TO SCALE at 4 px per cm, so a reader can
// check a distance by eye, which the atlas sketches (not to scale) did not allow.
// Grammar (cm, x right, y down, origin top left): a|b x y w h label (deployment zone), r x y w h label (terrain),
// p x y label (planet, station or other major marker), o x y label (minor marker), c x y r label (ring),
// l x y len label (horizontal line), v x y len label (vertical line), h x1 y1 x2 y2 (dimension arrow).
// Label "-" = none, "_" = space. Zones and rings get their dimension arrows automatically.
const S = 4, M = 36
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const lab = s => s === '-' || s == null ? '' : s.replace(/_/g, ' ')
const cm = v => (Math.round(v * 10) / 10) + 'cm'
export function parse(drawing) {
  return drawing.map(d => { const [op, ...a] = d.split(' '); const n = a.map(Number); return { op, n, label: a.at(-1) } })
}
// `stated`: distances (cm) the scenario's text gives. Only those get a dimension label; any other size or position
// is the drawer's illustration and is drawn in grey without a number, so it can't be read as a rule.
export function svg(sheet, title = '', stated = null) {
  const placed = []
  const [W, H] = sheet.frame || [180, 120], X = x => M + x * S, Y = y => M + 28 + y * S
  const ok = v => !stated || [W, H, ...stated, ...stated.flatMap(a => [W - a, H - a])].some(b => Math.abs(b - v) < .6)
  const ink = v => ok(v) ? '#000' : '#9a9a9a'
  const out = [], dims = []
  const text = (x, y, s, o = {}) => s && out.push(`<text x="${x}" y="${y}" font-family="DejaVu Sans" font-weight="${o.bold === false ? 'normal' : 'bold'}" font-size="${o.size || 15}" text-anchor="${o.anchor || 'middle'}" dominant-baseline="middle"${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${esc(s)}</text>`)
  const arrow = (x1, y1, x2, y2, label) => {   // dashed, arrowheads both ends, label sitting on the line
    out.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="1" stroke-dasharray="3 2" marker-start="url(#ah)" marker-end="url(#ah)"/>`)
    if (label) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, vert = Math.abs(x2 - x1) < Math.abs(y2 - y1)
      out.push(`<rect x="${mx - 22}" y="${my - 8}" width="44" height="16" fill="#fff"/>`); text(mx, my, label, { size: 12, bold: false, rot: 0 }) }
  }
  const items = parse(sheet.drawing)
  for (const { op, n, label } of items) {
    if (op === 'a' || op === 'b' || op === 'r') {
      const [x, y, w, h] = n
      const full = w >= W - .01, tallFull = h >= H - .01, sure = !sheet.plate && sheet.sheet!==207 && (full && !tallFull ? ok(h) : tallFull && !full ? ok(w) : ok(w) && ok(h))
      out.push(`<rect x="${X(x)}" y="${Y(y)}" width="${w * S}" height="${h * S}" fill="none" stroke="${op === 'r' || sure ? '#000' : '#9a9a9a'}" stroke-width="1"${op === 'r' ? ' stroke-dasharray="1 3"' : sure ? '' : ' stroke-dasharray="6 4"'}/>`)
      const L = lab(label).toUpperCase(), tall = h > w * 1.6 && h * S > 60
      // a zone label that would sit on a marker moves toward the zone's far side
      const marks = items.filter(i => i.op === 'p' || i.op === 'o').map(i => [X(i.n[0]), Y(i.n[1])])
      let lx = X(x + w / 2), ly = Y(y + h / 2)
      if (marks.some(m => Math.abs(m[0] - lx) < L.length * 6 + 10 && Math.abs(m[1] - ly) < 30)) { if (tall) ly = Y(y + h * .85); else ly = Y(y + h * .2) }
      if(sheet.sheet===192&&op==='a'&&!sheet.contact577){lx=X(75);ly=Y(112.5)}
      text(lx, ly, L, { size: op === 'r' ? 11 : (Math.min(w, h) * S < 40 ? 12 : 16), rot: tall ? -90 : 0 })
      if (op !== 'r' && sheet.sheet!==207) {   // depth of a zone that runs along an edge, else its width and height
        if (sheet.plate) continue
        if (sheet.sheet===189 && op==='b') {for(const [u,v] of [[0,y],[y+h,H]]) dims.push(['v',X(110),Y(u),Y(v),cm(v-u)]);dims.push(['h',Y(60),X(x+w),X(W),cm(W-x-w)])}
        else if (sheet.sheet===193 && op==='b'){for(const [u,v] of [[0,y],[y+h,H]]) dims.push(['v',X(W/2),Y(u),Y(v),cm(v-u)]);for(const [u,v] of [[0,x],[x+w,W]]) dims.push(['h',Y(H/2),X(u),X(v),cm(v-u)])}
        else if (sheet.sheet===187 && full && op==='b') { for(const [u,v] of [[0,y],[y+h,H]]) dims.push(['v',X(W/2),Y(u),Y(v),cm(v-u)]) }
        else if (sheet.sheet===185 && op==='b') { if(x===0)dims.push(['v',X(12),Y(y+h),Y(H),cm(H-y-h)]) }
        else if (full && !tallFull) dims.push(['v', X(x + w * .12), Y(y), Y(y + h), cm(h)])
        else if (tallFull && !full) dims.push(['h', Y(y + h * .12), X(x), X(x + w), cm(w)])
        else if (!full && !tallFull) { dims.push(['h', Y(y) - 9, X(x), X(x + w), cm(w)]); dims.push(['v', X(x) - 9, Y(y), Y(y + h), cm(h)]) }
      }
    } else if (op === 'p' || op === 'o') {
      const [x, y] = n
      out.push(op === 'p' ? `<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="#000"/>` : `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="#fff" stroke="#000" stroke-width="1.2"/>`)
      // a label that would overlap one already placed goes below its marker instead
      const L = lab(label).toUpperCase(), half = L.length * 4.5 + 4
      let ly = Y(y) + (sheet.sheet===152&&op==="o"?22:-17)
      if (placed.some(q => Math.abs(q[0] - X(x)) < half + q[2] && Math.abs(q[1] - ly) < 15)) ly = Y(y) + 24
      placed.push([X(x), ly, half]); text(X(x), ly, L, { size: op === 'p' ? 14 : 12 })
    } else if (op === 'c') {
      const [x, y, r] = n
      out.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="${r * S}" fill="none" stroke="${ink(r)}" stroke-width="1" stroke-dasharray="5 3"/>`)
      const a = -Math.PI / 4; if (ok(r)) dims.push(['r', X(x), Y(y), X(x + r * Math.cos(a)), Y(y + r * Math.sin(a)), cm(r)])
      text(X(x), Y(y + r) + 13, lab(label).toUpperCase(), { size: 12 })
    } else if (op === 'l' || op === 'v') {
      const [x, y, len] = n, x2 = op === 'l' ? x + len : x, y2 = op === 'v' ? y + len : y
      const off = op === 'l' ? Math.min(y, H - y) : Math.min(x, W - x), onEdge = off < .01
      out.push(`<line x1="${X(x)}" y1="${Y(y)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${onEdge ? '#000' : ink(off)}" stroke-width="${onEdge ? 3 : 1}"/>`)   // a line on a table edge marks that edge
      // labels sit on the table side of the line, so an edge's label stays inside the table
      const inX = op === 'v' ? (x > W / 2 ? -14 : 14) : 0, inY = op === 'l' ? (y > H / 2 ? -11 : 13) : 0
      if (lab(label)) text(op === 'l' ? X(x + len / 2) : X(x) + inX, op === 'l' ? Y(y) + inY : Y(y + len / 2), lab(label).toUpperCase(), { size: 12, rot: op === 'v' ? -90 : 0 })
    } else if (op === 'h') {
      const [x1, y1, x2, y2] = n
      out.push(`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="#000" stroke-width="2" marker-end="url(#hd)"/>`)   // a heading or movement arrow, not a measurement
    }
  }
  if(sheet.sheet===192){
    arrow(X(166),Y(0),X(166),Y(60),cm(60))
    if(sheet.contact577){for(const start of [0,30,120,150])arrow(X(start),Y(91),X(start+30),Y(91),cm(30))}
    else {arrow(X(166),Y(60),X(166),Y(120),cm(60));arrow(X(0),Y(75),X(30),Y(75),cm(30))}
  }
  if(sheet.sheet===189)arrow(X(0),Y(10),X(60),Y(10),cm(60))
  if(sheet.plate){
    const horizontal=(x,u,y)=>arrow(X(x),Y(y),X(u),Y(y),cm(u-x)),vertical=(x,y,v)=>arrow(X(x),Y(y),X(x),Y(v),cm(v-y))
    if(sheet.plate==='A'){horizontal(60,120,0);horizontal(30,60,7);horizontal(120,150,7);vertical(90,30,90);vertical(90,90,120)}
    if(sheet.plate==='B'){for(const y of [6,96])horizontal(67.5,112.5,y);vertical(90,30,90)}
    if(sheet.plate==='C'){for(const x of [0,30,120,150])horizontal(x,x+30,6);vertical(90,0,45)}
    if(sheet.plate==='D'){horizontal(0,45,7);horizontal(135,180,7);vertical(90,0,30);vertical(90,30,90);horizontal(60,120,96)}
  }
  if([86,152].includes(sheet.sheet)) out.push(orbit(sheet.sheet,X,Y,S))
  for (const d of dims) {
    if (!ok(parseFloat(d.at(-1)))) continue
    if (d[0] === 'v') arrow(d[1], d[2], d[1], d[3], d[4])
    else if (d[0] === 'h') arrow(d[2], d[1], d[3], d[1], d[4])
    else arrow(d[1], d[2], d[3], d[4], d[5])
  }
  const w = W * S + 2 * M, h = H * S + 2 * M + 28
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><marker id="hd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#000"/></marker></defs>
<rect width="100%" height="100%" fill="#fff"/>
<text x="${M}" y="${M - 6}" font-family="DejaVu Sans" font-weight="bold" font-size="${Math.min(16,Math.floor(W*S/(.67*title.length)))}">${esc(title)}</text>
<text x="${M}" y="${M + 14}" font-family="DejaVu Sans" font-size="12">${sheet.sheet===207?'XR reference only · no Annual map · ':sheet.plate?'Example table · ':[185,187,189,192,193].includes(sheet.sheet)?'Example table · ':''}${W} x ${H}cm · to scale${stated ? ' · grey: illustration only' : ''}</text>
<rect x="${M}" y="${M + 28}" width="${W * S}" height="${H * S}" fill="none" stroke="#000" stroke-width="1.5"/>
${out.join('\n')}
</svg>`
}
