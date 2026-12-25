/* Saved games, packed without losing a value. A game's positions are nearly alike, so each field of each ship is kept as
   its value over time and only where it changes: [first position, value, next position, new value, ...]. The same field of
   every ship sits together, and a hundred games are compressed as one block, so what games share is stored once.
   unpackGame(packGame(rec)) has every value of rec; only the order of keys inside a position differs. */
import {createReadStream,readFileSync,writeFileSync,appendFileSync,renameSync,unlinkSync,readdirSync} from 'node:fs'
import {createGunzip,createBrotliDecompress,gzipSync,brotliCompressSync,gunzipSync,constants as Z} from 'node:zlib'
const GONE='~',SAME='='
const mark=v=>typeof v==='string'&&v.startsWith(GONE)?GONE+v:v,unmark=v=>typeof v==='string'&&v.startsWith(GONE)?v.slice(1):v
function series(values){
 const out=[];let last=GONE
 values.forEach((v,i)=>{
  const now=v===undefined?GONE:mark(v),text=JSON.stringify(now)
  if(i===0?now!==GONE:text!==last)out.push(i,now)
  last=text
 })
 return out
}
function* spans(s,count){for(let i=0;i<s.length;i+=2)if(s[i+1]!==GONE)for(let t=s[i],end=s[i+2]??count;t<end;t++)yield [t,unmark(s[i+1])]}
const keysOf=rows=>[...new Set(rows.flatMap(r=>Object.keys(r)))]
/* One table per kind: {field: [series of ship 0, series of ship 1, ...]}. */
function table(snaps,kind){
 const ships=Math.max(0,...snaps.map(s=>s[kind].length)),out={}
 for(const k of keysOf(snaps.flatMap(s=>s[kind])))out[k]=Array.from({length:ships},(_,i)=>series(snaps.map(s=>s[kind][i]?.[k])))
 return out
}
function untable(cols,snaps,kind,lengths){
 for(const [t,n] of spans(lengths,snaps.length))snaps[t][kind]=Array.from({length:n},()=>({}))
 for(const [k,rows] of Object.entries(cols))rows.forEach((s,i)=>{for(const [t,v] of spans(s,snaps.length))snaps[t][kind][i][k]=v})
}
const KINDS=['raw','ships']
export function packGame(record){
 const {snaps,...head}=JSON.parse(JSON.stringify(record)),top={},g={}
 for(const k of keysOf(snaps))if(k!=='g'&&!KINDS.includes(k))top[k]=series(snaps.map(s=>s[k]))
 for(const k of keysOf(snaps.map(s=>s.g)))g[k]=series(snaps.map(s=>s.g[k]))
 const raw=table(snaps,'raw'),ships=table(snaps,'ships')
 /* The two ship tables repeat each other: name the twin instead of storing it again. */
 for(const k in ships)if(raw[k])ships[k]=ships[k].map((s,i)=>JSON.stringify(s)===JSON.stringify(raw[k][i])?SAME:s)
 return {...head,packed:1,count:snaps.length,lengths:KINDS.map(k=>series(snaps.map(s=>s[k].length))),g,raw,ships,top}
}
export function unpackGame(rec){
 if(!rec.packed)return rec
 if(rec.packed!==1)throw Error('unknown packing '+rec.packed)
 const {packed,count,lengths,g,raw,ships,top,...head}=rec,snaps=Array.from({length:count},()=>({g:{}}))
 for(const [k,s] of Object.entries(top))for(const [t,v] of spans(s,count))snaps[t][k]=v
 for(const [k,s] of Object.entries(g))for(const [t,v] of spans(s,count))snaps[t].g[k]=v
 untable(raw,snaps,'raw',lengths[0])
 untable(Object.fromEntries(Object.entries(ships).map(([k,rows])=>[k,rows.map((s,i)=>s===SAME?raw[k][i]:s)])),snaps,'ships',lengths[1])
 return {...head,snaps}
}
/* One line of a saved-games file. */
export const readGame=line=>unpackGame(JSON.parse(line))
/* Each game is written the moment it ends, so a crash costs nothing already played. Once BLOCK games are waiting they are
   pressed together into a finished file. A crash between the two steps leaves both; the exporter drops exact repeats. */
export const BLOCK=100
export function recorder(stem){
 let waiting=0,blocks=0
 const live=stem+'.ndjson.gz'
 return rec=>{
  appendFileSync(live,gzipSync(JSON.stringify(packGame(rec))+'\n'))
  if(++waiting<BLOCK)return
  const text=gunzipSync(readFileSync(live)),file=stem+'-'+blocks+++'.ndjson.br'
  writeFileSync(file+'.part',brotliCompressSync(text,{params:{[Z.BROTLI_PARAM_QUALITY]:9,[Z.BROTLI_PARAM_LGWIN]:24,[Z.BROTLI_PARAM_SIZE_HINT]:text.length}}))
  renameSync(file+'.part',file);unlinkSync(live);waiting=0
 }
}
/* Games to learn from. From 22 to 25 December the tuner's own games were labelled 'independent' by mistake; their keys name the tuning stage. */
export const forTraining=rec=>!rec.purpose||rec.purpose==='candidate'||/^(?:stage-|sharp2m4545-)/.test(rec.key)
export const savedFiles=dir=>readdirSync(dir).filter(f=>/\.ndjson\.(gz|br)$/.test(f)).sort()
/* Every whole game in one file. A crash can cut the last game short: the ones before it still count, and onCut hears of it. */
export async function* gamesIn(file,onCut=()=>{}){
 const source=createReadStream(file),plain=source.pipe(file.endsWith('.br')?createBrotliDecompress():createGunzip());source.on('error',e=>plain.destroy(e))
 plain.setEncoding('utf8');let rest=''
 try{
  for await(const text of plain){const lines=(rest+text).split('\n');rest=lines.pop();for(const line of lines)if(line.trim())yield readGame(line)}
 }catch(e){if(e.code!=='Z_BUF_ERROR')throw e;onCut(file);return}
 if(rest.trim())yield readGame(rest)
}
