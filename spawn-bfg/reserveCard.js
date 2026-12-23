// Actual mustered ships, not the yard template: refits and mixed squadrons matter.
export function reserveCard(unit){
 const ships=Array.isArray(unit.ships)?unit.ships:[unit]
 const arc={front:'Front',left:'Port',right:'Starboard',rear:'Aft'}
 const line=w=>{
  const arcs=w.arcs||[w.arc],zone=w.bays||arcs.length===4?'360°':arcs.map(x=>arc[x]||x).filter(Boolean).join('/')
  const power=w.nova?'Template':w.bays?w.bays+' squadrons':w.torp?'Strength '+w.torp:w.fp?'FP '+w.fp:w.lance?'Strength '+(w.zz70?'D3+'+(w.zzBase73||1):w.lance):w.pulse?'Star pulse':''
  const range=w.range?(w.min?w.min+'–':'')+w.range+' cm':w.speed?w.speed+' cm speed':''
  const name=(w.name||w.direct||'Weapon').replace(/\s*\(\d+cm\)$/i,'')
  return [name,power,range,zone&&!name.toLowerCase().startsWith(zone.toLowerCase()+' ')?zone:''].filter(Boolean).join(' · ')
 }
 const groups=new Map()
 for(const s of ships){
  const speed=Array.isArray(s.spd)?s.spd.join('/'):s.speed
  const hull=[(s.hp??s.maxHp)+' hits',speed!=null?speed+' cm':'',s.turn?s.turn+'° turn':'',s.ld?'Ld '+s.ld:''].filter(Boolean).join('  ·  ')
  const armour=s.armorFront&&s.armorFront!==s.armor?s.armorFront+'+ front / '+s.armor+'+':s.armor+'+'
  const guns=(s.weapons||[]).map(line)
  if(s.mine5)guns.push('Mines · Strength '+s.mine5)
  if(s.tendrils5)guns.push('Feeder tendrils · '+s.tendrils5)
  if(s.claws5)guns.push('Massive claws · '+s.claws5)
  const body=[s.title||s.cls,hull,'Armour '+armour+'  ·  Shields '+(s.shields||0)+'  ·  Turrets '+(s.turrets||0),...guns].join('\n')
  groups.set(body,(groups.get(body)||0)+1)
 }
 return [...groups].map(([p,n])=>(n>1?n+' × ':'')+p).join('\n\n')
}
