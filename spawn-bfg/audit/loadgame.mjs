// Load game.js in Node with the same stubs sharpbench uses, and hand back its tables. For audits.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
export async function loadGame(names) {
  const dir = mkdtempSync('/tmp/gameaudit-'), root = pathToFileURL(process.cwd() + '/').href
  Object.assign(globalThis, { canvas: { width: 1280, height: 720 }, on() {}, spawn: t => t, having: () => [], destroy() {}, opened: () => false, scenery() {}, capture() {}, project() {}, me: { name: 'audit' } })
  const src = readFileSync('game.js', 'utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm, '').replaceAll(/from (['"])\.\//g, `from $1${root}`)
  writeFileSync(dir + '/a.mjs', src + `\nexport {${names.join(',')}}`)
  const a = await import(dir + '/a.mjs'); rmSync(dir, { recursive: true }); return a
}
