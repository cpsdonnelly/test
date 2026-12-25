/* Siege of Fularis, Warp Rift 5 p.32-34. Numbers and sums only. */
export const fularis={blackstones:2,ring:6,reach:75,near:1000,away:750,dice:3}
/* The D6 needed for Exterminatus by range in cm; 0 is contact, null is out of reach. */
export function exterminatus(cm){
 if(cm<=.1)return 0
 if(cm>fularis.reach)return null
 return cm>60?6:cm>45?5:cm>30?4:cm>15?3:2
}
/* The page prints up to 20, up to 25, and 30 or more; 26 to 29 takes the easier row it has passed. */
export const patrolNeed=speed=>speed<=20?5:speed<=25?4:3
/* 1-2 top, 3-4 bottom, 5-6 the edge the attacker came from. Edges: 0 top, 1 bottom, 3 right. */
export const patrolEdge=roll=>roll<3?0:roll<5?1:3
/* Which groups fly the patrol: as near half as the printed ceilings allow. */
export function patrolPick(points){
 const all=points.reduce((n,p)=>n+p,0);let best=[],score=1e9
 for(let mask=0;mask<1<<Math.min(points.length,12);mask++){
  const pick=points.map((p,i)=>i).filter(i=>mask>>i&1),out=pick.reduce((n,i)=>n+points[i],0)
  const over=Math.max(0,out-fularis.away)+Math.max(0,all-out-fularis.near),v=over*100+Math.abs(out-500)
  if(v<score){score=v;best=pick}
 }
 return best
}
export const patrolIssue=(all,out)=>out>fularis.away?'At most '+fularis.away+' points on patrol':all-out>fularis.near?'At most '+fularis.near+' points at the planet':''
const forts=ships=>ships.filter(s=>s.fularis)
export const broken=(ships,crippled)=>forts(ships).some(s=>s.dead||s.off||crippled(s))
/* The winner, or undefined while the siege goes on. */
export function siegeWinner(g,atk,{crippled,present}){
 if(g.fularisDead)return atk
 if(broken(g.ships,crippled))return 1-atk
 if(!present(1-atk))return atk
 if(!present(atk))return 1-atk
}
