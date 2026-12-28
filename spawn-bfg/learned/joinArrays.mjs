// Puts the parts of a shared export together: node learned/joinArrays.mjs <outDir> <partDir> <partDir> ...   (see SHARE in export.mjs)
// Each part keeps its own positions; only the row, cell and game numbers move along. The parts must not hold the same game.
import { appendFileSync, createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pipeline } from 'node:stream/promises'
const [out, ...parts] = process.argv.slice(2)
if (!out || parts.length < 2 || existsSync(out + '/meta.json')) throw Error('joinArrays <new folder> <part> <part> ...')
const metas = parts.map(p => JSON.parse(readFileSync(p + '/meta.json', 'utf8'))), shape = m => JSON.stringify([m.rules, m.version, m.ENT_N, m.GLOB_N, m.SCENARIOS])
if (metas.some(m => shape(m) !== shape(metas[0]))) throw Error('the parts were exported by different versions')
const read = (f, T) => { const b = readFileSync(f); return new T(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)) }
for (const split of Object.keys(metas[0].splits)) {
  const d = out + '/' + split; mkdirSync(d, { recursive: true })
  for (const f of ['ents.f16', 'cols.u16', 'glob.f32', 'scen.u8', 'ctx.u16', 'margin.f32', 'result.u8', 'selfplay.u8', 'judged.f32']) {
    writeFileSync(d + '/' + f, ''); for (const p of parts) await pipeline(createReadStream(p + '/' + split + '/' + f), createWriteStream(d + '/' + f, { flags: 'a' }))
  }
  let rows = 0, cells = 0, games = 0
  writeFileSync(d + '/off.u32', new Uint32Array([0])); writeFileSync(d + '/starts.f64', new Float64Array([0])); writeFileSync(d + '/game.u32', '')
  parts.forEach((p, i) => {
    const off = read(p + '/' + split + '/off.u32', Uint32Array), starts = read(p + '/' + split + '/starts.f64', Float64Array)
    appendFileSync(d + '/off.u32', off.map(v => v + rows).subarray(1)); appendFileSync(d + '/starts.f64', starts.map(v => v + cells).subarray(1))
    appendFileSync(d + '/game.u32', read(p + '/' + split + '/game.u32', Uint32Array).map(v => v + games))
    rows += off.at(-1); cells += starts.at(-1); games += metas[i].games
  })
}
const sum = (a, b) => typeof a === 'number' && typeof b === 'number' ? a + b : a && b && typeof a === 'object' && !Array.isArray(a) ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(k => [k, k in a && k in b ? sum(a[k], b[k]) : a[k] ?? b[k]])) : a
const counts = ['splits', 'games', 'usable', 'skipped', 'positions', 'overflow', 'codes', 'scen', 'duplicates', 'filled', 'olderSaves', 'oldRules'], meta = { ...metas[0] }
for (const k of counts) if (metas.some(m => m[k] !== undefined)) meta[k] = metas.map(m => m[k] ?? (typeof metas[0][k] === 'object' ? {} : 0)).reduce(sum)
writeFileSync(out + '/meta.json', JSON.stringify(meta, null, 1)); console.log(JSON.stringify({ games: meta.games, positions: meta.positions, splits: meta.splits }))
