// Gather saved training games from any runs into one small folder, exact repeats left out, every value kept.
//   node tools/pack-saves.mjs <new folder> <snaps folder> [<snaps folder> ...]
// Reads old and new recordings. Each game is read back and compared before the result counts; the originals stay put.
import {existsSync,mkdirSync,statSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {isDeepStrictEqual as same} from 'node:util'
import {gamesIn,packGame,readGame,recorder,savedFiles} from '../learned/packing.mjs'
import {inventory} from '../learned/recordings.mjs'
const [out,...dirs]=process.argv.slice(2)
if(!out||!dirs.length)throw Error('pack-saves <new folder> <snaps folder> ...')
if(existsSync(out)&&savedFiles(out).length)throw Error(out+' already holds saved games')
mkdirSync(out,{recursive:true})
const size=d=>savedFiles(d).reduce((n,f)=>n+statSync(d+'/'+f).size,0),first=inventory(),report={games:0,repeats:0,cutShort:0,rules:{}}
const print=r=>createHash('sha1').update(JSON.stringify(packGame(r))).digest('hex'),written=new Set()
const save=recorder(out+'/games')
for(const dir of dirs)for(const f of savedFiles(dir))for await(const rec of gamesIn(dir+'/'+f,()=>report.cutShort++)){
 if(!first(rec)){report.repeats++;continue}
 if(!same(readGame(JSON.stringify(packGame(rec))),rec))throw Error('packing changed '+rec.key)
 save(rec);written.add(print(rec));report.games++;report.rules[rec.rules]=(report.rules[rec.rules]||0)+1
}
let back=0;for(const f of savedFiles(out))for await(const rec of gamesIn(out+'/'+f)){if(!written.has(print(rec)))throw Error('damaged copy of '+rec.key);back++}
if(back!==report.games)throw Error('only '+back+' of '+report.games+' games came back')
const before=dirs.reduce((n,d)=>n+size(d),0),after=size(out)
console.log(JSON.stringify({...report,beforeMB:+(before/1e6).toFixed(2),afterMB:+(after/1e6).toFixed(2),bytesPerGame:Math.round(after/Math.max(1,back))}))
