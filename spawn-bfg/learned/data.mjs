// Reads one split written by export.mjs. Entity rows stay as half floats in memory (a quarter of the size of plain
// numbers) and are decoded a batch at a time.
import { readFileSync, existsSync } from 'node:fs'

export function unhalf(h) {
  const s = h & 0x8000 ? -1 : 1, e = (h >>> 10) & 0x1f, m = h & 0x3ff
  if (e === 0) return s * m * 2 ** -24
  if (e === 31) return m ? NaN : s * Infinity
  return s * (1 + m / 1024) * 2 ** (e - 15)
}
const HALF = new Float32Array(65536); for (let i = 0; i < 65536; i++) HALF[i] = unhalf(i)

export function loadSplit(dir, meta) {
  if (!existsSync(dir + '/off.u32')) return null
  const buf = (f, T) => { const b = readFileSync(dir + '/' + f); return new T(b.buffer, b.byteOffset, b.byteLength / T.BYTES_PER_ELEMENT) }
  const off = buf('off.u32', Uint32Array), n = off.length - 1
  return {
    n, off, ents: buf('ents.f16', Uint16Array), glob: buf('glob.f32', Float32Array), scen: buf('scen.u8', Uint8Array), ctx: existsSync(dir + '/ctx.u16') ? buf('ctx.u16', Uint16Array) : null,
    margin: buf('margin.f32', Float32Array), result: buf('result.u8', Uint8Array), game: buf('game.u32', Uint32Array),
    ENT_N: meta.ENT_N, GLOB_N: meta.GLOB_N,
    // the entity rows of position i, as arrays of numbers (what features.encode returned)
    rows(i) { const out = [], F = this.ENT_N; for (let r = this.off[i]; r < this.off[i + 1]; r++) { const row = new Array(F); for (let j = 0; j < F; j++) row[j] = HALF[this.ents[r * F + j]]; out.push(row) } return out },
    ctxRow(i) { return this.ctx ? Array.from(this.ctx.subarray(i * 6, i * 6 + 6)) : [0, 0, 0, 0, 0, 0] },
    globRow(i) { return Array.from(this.glob.subarray(i * this.GLOB_N, (i + 1) * this.GLOB_N)) },
  }
}

export function loadAll(root) {
  const meta = JSON.parse(readFileSync(root + '/meta.json', 'utf8'))
  return { meta, ...Object.fromEntries(['train', 'val', 'test', 'holdout'].map(s => [s, loadSplit(root + '/' + s, meta)]).filter(([, v]) => v)) }
}
