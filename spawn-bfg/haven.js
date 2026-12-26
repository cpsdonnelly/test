/* The Eldar Haven, Warp Rift 16 pp.47-49: two linked battles. Distances in table units (10cm). */
export const haven={fields:6,strip:1.5,inner:3,outer:4.5,hits:20,shields:5,turrets:5,battery:20,pulsars:5,bays:5,torps:5,ld:10,wear:4,parts:5,pts:500}
/* One field to each sixth of the table, clear of both deployment strips. */
export function fieldSpot(i,w,h,r,random){
 const col=i%3,row=i<3?-1:1,third=2*w/3,x0=col?-w+col*third:-w+haven.strip,x1=col<2?-w+(col+1)*third:w-haven.strip
 const at=(a,b)=>a+r>b-r?(a+b)/2:a+r+random()*(b-a-2*r)
 const z=at(0,h)
 return {x:at(x0,x1),z:row*z}
}
/* A field counts as searched when a searcher ship or craft is in it and no Eldar ship or craft is. */
export function newlySearched(fields,pieces,atk,inside){
 return fields.filter(f=>!f.done&&pieces.some(p=>p.team===atk&&inside(f,p))&&!pieces.some(p=>p.team!==atk&&inside(f,p)))
}
export const searched=fields=>(fields||[]).filter(f=>f.done).length
/* Every four damage points take a fifth off the Haven's fire, craft, turrets and shields. */
export const worn=(value,hp,max=haven.hits)=>Math.ceil(value*Math.max(0,haven.parts-Math.floor((max-Math.max(0,hp))/haven.wear))/haven.parts)
const strengths=['fp','lance','bays','torp']
const scaled=(w,hp)=>Object.fromEntries(strengths.filter(k=>w.full?.[k]).map(k=>[k,worn(w.full[k],hp)]))
export const wear=s=>({shields:worn(haven.shields,s.hp),turrets:worn(haven.turrets,s.hp),weapons:s.weapons.map(w=>scaled(w,s.hp))})
export function havenProfile(){
 const all={allround:true,arc:'front',arcs:['left','right','front','rear'],fired:false}
 const weapons=[
  {name:'Pulsar lances',range:30,lance:haven.pulsars,pulsar:true,mount:'starboard'},
  {name:'Weapons batteries',range:45,fp:haven.battery,mount:'port'},
  {name:'Launch bays',bays:haven.bays,loaded:true,mount:'keel'},
  {name:'Torpedoes',torp:haven.torps,speed:30,loaded:true,mount:'prow'}
 ].map(w=>({...w,...all,full:Object.fromEntries(strengths.filter(k=>w[k]).map(k=>[k,w[k]]))}))
 return {title:'Haven Spire',spire290:false,havenBase:true,fifths:true,hp:haven.hits,maxHp:haven.hits,speed:5,spd:null,free:true,turn:360,armor:5,armorFront:5,armorRear:5,shields:haven.shields,turrets:haven.turrets,ld:haven.ld,ldFix:haven.ld,lowestDrill:haven.ld,pts:haven.pts,weapons}
}
/* Outside the ring for the searchers, inside the clearing for the Eldar. */
export function havenZone(attacker,w,h){
 return [{x0:-w,x1:w,z0:-h,z1:h,yaw:attacker?-Math.PI/2:Math.PI/2,div:0,ring:attacker?{x:0,z:0,planet:haven.outer,band:2*w}:{x:0,z:0,planet:0,band:haven.inner-.31}}]
}
/* Which ships of the first battle go on: by place in the fleet list, with the damage they carry. */
export function movedOn(units,lists,crippled,lost){
 return lists.map((list,team)=>({list,keep:units.filter(u=>u.team===team).map(u=>u.ships.map(s=>lost(s)||crippled(s)?0:s.hp))}))
}
export const anyMoved=rows=>rows.every(r=>r.keep.some(u=>u.some(Boolean)))
export const fieldLine=fields=>searched(fields)+'/'+haven.fields+' fields searched'
export function fieldVerdict(fields,hunters,eldar){return searched(fields)===haven.fields||!eldar&&hunters?'hunters':'eldar'}
