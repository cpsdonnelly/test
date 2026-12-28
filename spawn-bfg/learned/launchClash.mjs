/* Could a carrier's fighters have shot down a salvo as it left (rules version 260)? The saved actions name every launch, and the
   positions show which ships touched and what still flew afterwards. Errs towards yes. Checked against marked games in audit/launchClash.mjs. */
const WR=.1,near=(a,b,r)=>Math.hypot(a.x-b.x,a.z-b.z)<=r
const always=new Set(['boarding','seeking'])
export function launchClash(rec,why){
 const f=rec.fleet,base=i=>f[i]?.base??.3,all=[...rec.snaps.map(s=>s.tape||''),rec.lastTape||'']
 const screens=(kinds,i)=>/[FGO]/.test(kinds)||['marines','tyranids'].includes(f[i]?.fac)
 for(let k=0;k<all.length;k++){
  const T=[],W=[]
  for(const [,l,i,d] of all[k].matchAll(/(?:^| )([TW])(\d+) ([^:]*):/g))l==='T'?always.has(d.split(',')[0])||T.push(+i):screens(d,i)&&W.push(+i)
  if(!T.length)continue
  const last=k>=rec.snaps.length,views=[rec.snaps[k-1],rec.snaps[k]].filter(Boolean),slack=last?3:0
  for(const v of views)for(const t of T){
   /* A ship that arrived since is missing from the earlier position. The later one has her, unless the battle ended first. */
   if(!v.ships[t]){if(last)return true;continue}
   const me=v.ships[t],crew=new Set([t])
   for(const q of crew)for(let j=0;j<v.ships.length;j++)if(!crew.has(j)&&v.ships[j].team===me.team&&(v.ships[j].unit===me.unit&&me.unit>=0&&near(v.ships[j],me,1.6)||near(v.ships[j],v.ships[q],base(j)+base(q)+.08+slack)))crew.add(j)
   /* A clash always destroys the salvo: if every salvo these ships had is still flying, none met. */
   if(!last){const flying=s=>(s?.salvos||[]).filter(q=>q.team===me.team&&(q.fids.some(i=>crew.has(i))||crew.has(q.fid))).length
    if(flying(rec.snaps[k])>=flying(rec.snaps[k-1])+T.filter(i=>crew.has(i)).length)continue}
   for(const q of crew){
    if(last&&W.some(w=>!v.ships[w]))return true
    for(const w of W)if(v.ships[w]?.team===me.team&&(w===q||near(v.ships[w],v.ships[q],base(w)+base(q)+2*WR+.05+slack)))return true
    for(const w of v.waves)if(w.team===me.team&&screens(w.sq||'',w.fids?.[0])&&near(w,v.ships[q],base(q)+WR+.05+slack))return true
   }
  }
 }
 return false
}
