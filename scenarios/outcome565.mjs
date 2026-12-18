// Review library only. A scenario's end rule is not a VP bonus. Units arrive from the caller,
// with a unique ID and printed points (including purchases). No guessed result on a tie.
const opposite={top:'bottom',bottom:'top',left:'right',right:'left'}
const need=(ok,key)=>{if(!ok)throw Error('invalid review '+key)}
export function through565(unit,edge,entry){
 if(edge==='opposite'){need(Object.hasOwn(opposite,entry),'entry');edge=opposite[entry]}
 return !!(!unit.dead && unit.exit===edge)
}
export function outcome565(rule){
 if(!rule)return {}
 if(rule.count==='maskedCargo'){
  need(['a','d'].includes(rule.side)&&rule.type,'masked cargo objective')
  // BBGM Raiders pp.72-73. The visible cargo total is locked before any fire, not revalued on reveal.
  return {outcome({units,end}){
   const ships=units.filter(u=>u.side!==rule.side&&u.type===rule.type),seen=new Set()
   let target=0,real=0,destroyed=0,losses=0;need(ships.length,'empty convoy')
   for(const u of ships){need(u.id&&!seen.has(u.id)&&['a','d'].includes(u.side),'unit');seen.add(u.id)
    need(Number.isInteger(u.manifest)&&u.manifest>0&&Number.isInteger(u.capacity)&&u.capacity>=0&&u.capacity<=u.manifest,'manifest')
    target+=u.manifest;real+=u.capacity;if(u.dead){losses++;destroyed+=u.capacity}
   }
   if(!end)return {target,winner:null}
   const impossible=2*real<=target,won=impossible?losses===ships.length:2*destroyed>target
   return {target,real,destroyed,impossible,winner:won?rule.side:rule.side==='a'?'d':'a'}
  }}
 }
 need(['a','d'].includes(rule.side)&&['ships','capacity'].includes(rule.count)&&rule.type,'threshold objective')
 need(rule.edge==='opposite'||Object.hasOwn(opposite,rule.edge),'edge')
 need(Array.isArray(rule.bands)&&rule.bands.length>0&&rule.bands[0].min===0,'bands')
 for(const [i,b] of rule.bands.entries())need(Number.isInteger(b.min)&&(!i||b.min>rule.bands[i-1].min)&&['a','d'].includes(b.winner)&&['full','marginal'].includes(b.grade),'band')
 return {outcome({units,entry,end}){
  const ids=new Set;let raw=0
  for(const u of units){need(u.id&&!ids.has(u.id),'unit id');ids.add(u.id);if(u.side!==rule.side||u.type!==rule.type||!through565(u,rule.edge,entry))continue
   const v=rule.count==='ships'?1:u.capacity;need(Number.isFinite(v)&&v>=0,'capacity');raw+=v
  }
  const count=Math.floor(raw),band=rule.bands.filter(b=>count>=b.min).at(-1)
  return {count,winner:end?band.winner:null,grade:end?band.grade:null}
 }}
}
