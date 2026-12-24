// Load game.js in Node with the same stubs sharpbench uses, and hand back its tables. For audits.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
export async function loadGame(names, {simulation=false}={}) {
  const dir = mkdtempSync(join(tmpdir(), 'gameaudit-')), root = pathToFileURL(process.cwd() + '/').href
  Object.assign(globalThis, { canvas: { width: 1280, height: 720 }, on() {}, spawn: t => t, having: () => [], destroy() {}, opened: () => false, scenery() {}, capture() {}, project() {}, me: { name: simulation?'bench':'audit' } })
  const src = readFileSync('game.js', 'utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm, '').replaceAll(/from (['"])\.\//g, `from $1${root}`)
  /* The adapter removes platform imports and exposes bindings. Never edit a rule body. */
  const setup=simulation?'\nexport function setup(g){G=g}':''
  try {
    writeFileSync(dir + '/a.mjs', src + `\nexport {${names.join(',')}}` + setup)
    return await import(pathToFileURL(join(dir, 'a.mjs')).href)
  } finally { rmSync(dir, {recursive:true}) }
}
