// Reads one split written by export.mjs. Entity rows are the bulk (about 8 KB a position), so they stay on disk as half
// floats and are read and decoded a position at a time; everything else is held in memory.
import { readFileSync, existsSync, openSync, readSync, fstatSync } from 'node:fs'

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
  const off = buf('off.u32', Uint32Array), n = off.length - 1, F = meta.ENT_N
  /* Only the filled slots of a row are on disk: ents.f16 their values, cols.u16 their columns, starts.f64 where each row begins. */
  const starts = buf('starts.f64', Float64Array), fd = openSync(dir + '/ents.f16', 'r'), fc = openSync(dir + '/cols.u16', 'r')
  if (starts.length !== off[n] + 1 || [fd, fc].some(f => fstatSync(f).size !== starts[off[n]] * 2)) throw Error('entity rows do not match their index in ' + dir)
  const cells = (f, from, to) => {
    const h = new Uint16Array(to - from), bytes = new Uint8Array(h.buffer)
    for (let got = 0; got < bytes.length;) { const k = readSync(f, bytes, got, bytes.length - got, from * 2 + got); if (!k) throw Error('entity rows cut short in ' + dir); got += k }
    return h
  }
  return {
    n, off, glob: buf('glob.f32', Float32Array), scen: buf('scen.u8', Uint8Array), ctx: existsSync(dir + '/ctx.u16') ? buf('ctx.u16', Uint16Array) : null,
    margin: buf('margin.f32', Float32Array), result: buf('result.u8', Uint8Array), game: buf('game.u32', Uint32Array), own: existsSync(dir + '/selfplay.u8') ? buf('selfplay.u8', Uint8Array) : null, judged: existsSync(dir + '/judged.f32') ? buf('judged.f32', Float32Array) : null,
    ENT_N: meta.ENT_N, GLOB_N: meta.GLOB_N,
    // the entity rows of position i, as arrays of numbers (what features.encode returned)
    rows(i) {
      const a = this.off[i], b = this.off[i + 1], from = starts[a], h = cells(fd, from, starts[b]), c = cells(fc, from, starts[b]), out = []
      for (let r = a; r < b; r++) { const row = new Array(F).fill(0); for (let k = starts[r] - from; k < starts[r + 1] - from; k++) row[c[k]] = HALF[h[k]]; out.push(row) }
      return out
    },
    ctxRow(i) { return this.ctx ? Array.from(this.ctx.subarray(i * 6, i * 6 + 6)) : [0, 0, 0, 0, 0, 0] },
    globRow(i) { return Array.from(this.glob.subarray(i * this.GLOB_N, (i + 1) * this.GLOB_N)) },
  }
}

export function loadAll(root) {
  const meta = JSON.parse(readFileSync(root + '/meta.json', 'utf8'))
  return { meta, ...Object.fromEntries(['train', 'val', 'test', 'holdout'].map(s => [s, loadSplit(root + '/' + s, meta)]).filter(([, v]) => v)) }
}
