// Which ships of a squadron still hold together (XR p.43): links of up to 15cm, hull to hull along the chain.
// The groups come back largest first; a group the player has named as the main body comes before any other.
export function links(ships,range){
 const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)<=range+1e-4
 const grow=(group,rest)=>{const next=rest.filter(m=>group.some(q=>near(m,q)));return next.length?grow([...group,...next],rest.filter(m=>!next.includes(m))):[group,rest]}
 const split=rest=>{if(!rest.length)return [];const [group,left]=grow([rest[0]],rest.slice(1));return [group,...split(left)]}
 const named=g=>g.filter(m=>m.mainBody).length
 return split(ships).toSorted((a,b)=>named(b)-named(a)||b.length-a.length)
}
