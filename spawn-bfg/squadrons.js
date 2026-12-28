// Which ships of a squadron still hold together (XR p.43): links of up to 15cm, hull to hull along the chain.
// The groups come back largest first; a group the player has named as the main body comes before any other.
export function links(ships,range){
 const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)<=range+1e-4
 const grow=(group,rest)=>{const next=rest.filter(m=>group.some(q=>near(m,q)));return next.length?grow([...group,...next],rest.filter(m=>!next.includes(m))):[group,rest]}
 const split=rest=>{if(!rest.length)return [];const [group,left]=grow([rest[0]],rest.slice(1));return [group,...split(left)]}
 const named=g=>g.filter(m=>m.mainBody).length
 return split(ships).toSorted((a,b)=>named(b)-named(a)||b.length-a.length)
}
/* Placing a squadron one ship at a time: why a ship can't join those already down, or '' if it can. */
export function nextSpot(down,v,range){
 const gap=q=>Math.hypot(q.x-v.x,q.z-v.z)
 if(down.some(q=>gap(q)<q.s.base+v.s.base+.01))return 'touching'
 return down.length&&!down.some(q=>gap(q)<=range+1e-6)?'apart':''
}
/* Arrivals and missions that arrange a squadron by their own rules. */
const ARRANGED=['plans','commerce','armada','override','relicHunt'],ARRIVING=['landing','wing','opening'],FIXED=['zone71','barrier58']
export const ownFormation=(D,u,plans)=>ARRIVING.some(k=>D[k])||FIXED.some(k=>u[k])||plans.some(p=>ARRANGED.some(k=>p[k]))

/* The fleet builder keeps a row for each fitting, so ships with different upgrades stay in their own rows and share a `link`:
   linked rows are one squadron on the table. XR p.58: cruisers of every sort mix, 2 to 4; battleships and grand cruisers go
   in twos and threes and don't mix with each other or with cruisers. Allies of convenience never share a squadron (p.44).
   `h` tells the module about hulls: type(c), solo(row), faction(B,c), clan(row). */
export const squadRows=(B,u)=>u.link?B.units.filter(v=>v.link===u.link):[u]
const crew=rows=>rows.reduce((n,u)=>n+u.ships.length,0)
export const squadCap=type=>type==='cruiser'?4:3
export function squadWhy(B,rows,h){
 if(rows.length<2)return ''
 const hulls=rows.flatMap(u=>u.ships),types=new Set(hulls.map(h.type))
 if(rows.some(h.solo))return 'A ship that must fly alone is in a squadron'
 if(types.size>1)return 'A squadron is all cruisers, all grand cruisers or all battleships'
 if(new Set(hulls.map(c=>h.faction(B,c))).size>1)return 'Allies cannot join your squadrons'
 if(new Set(rows.map(h.clan).filter(Boolean)).size>1)return 'One clan to a squadron'
 if(rows.some(u=>!!u.web138!==!!rows[0].web138))return 'A squadron starts together · match GATE'
 return crew(rows)>squadCap([...types][0])?'too many ships in one capital squadron':''
}
export const linksWhy=(B,h)=>[...new Set(B.units.map(u=>u.link).filter(Boolean))].map(k=>squadWhy(B,B.units.filter(u=>u.link===k),h)).find(Boolean)||''
/* The row a capital row would join next: the nearest above that can take it, then the ones above that. -1 if none. */
export function joinRow(B,j,h){
 const u=B.units[j],mine=squadRows(B,u),from=u.link?B.units.indexOf(mine[0]):j
 for(let k=Math.min(from,j)-1;k>=0;k--){
  const v=B.units[k]
  if(mine.includes(v)||squadWhy(B,[...squadRows(B,v),u],h))continue
  return k
 }
 return -1
}
/* The letter shown on linked rows, in the order the squadrons stand in the list. */
export function linkMark(B,u){
 if(squadRows(B,u).length<2)return ''
 const shown=[...new Set(B.units.filter(v=>squadRows(B,v).length>1).map(v=>v.link))]
 return 'SQUADRON '+String.fromCharCode(65+shown.indexOf(u.link))+' · '
}
/* On the table: which mustered units make one squadron, first to last. `pairs` are [row, unit]. */
export const linkedUnits=pairs=>[...new Set(pairs.map(([U])=>U.link).filter(Boolean))].map(k=>pairs.filter(([U])=>U.link===k).map(([,u])=>u)).filter(g=>g.length>1)
