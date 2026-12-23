// Practice is not an award. Record finished drills separately from the trophy book.
const slot='academy-finished-23'
const done=new Set()
let reading,writing=Promise.resolve(),session=false
export function readDrills23(){
 if(typeof storage==='undefined')return
 if(!reading)reading=storage.read(slot).then(bytes=>{if(bytes)for(const id of bytes)if(id>0&&id!==11)done.add(id===211?11:id)}).catch(()=>{session=true})
 return reading
}
export function recordDrill23(a){
 readDrills23()
 if(a.page!=='done'||a.repeat||a.n===11&&!a.won23||a.surrender23||done.has(a.n))return
 done.add(a.n)
 if(typeof storage==='undefined')return
 writing=writing.then(()=>reading).then(()=>session?null:storage.write(slot,new Uint8Array([...done].map(id=>id===11?211:id)))).catch(()=>{session=true})
 return writing
}
export function drillDone23(id){return done.has(id)}
export function academyHeading23(list){return 'NAVAL ACADEMY   ·   '+list.filter((l,i)=>l&&done.has(i)).length+' / '+(list.length-1)+(session?'  ·  SESSION ONLY':'')}
