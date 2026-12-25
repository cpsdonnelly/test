/* The Fate of the Abhorrence, Fanatic Online 34 p.1-2: two fleets fight in low orbit to tow a wrecked battleship away.
   Distances in table units (10cm). The planet is the top long edge; the attackers' own edge is the right, the defenders' the left. */
export const abhor={hits:4,full:12,armour:5,base:.3,z:5.6,fall:.8,pull:4.5,prize:500,relief:5,wakes:6,battery:3,range:60,held:4}
export const ownSide=(team,atk)=>team===atk?1:-1
/* The defenders "set up on the battlefield": anywhere short of the attackers' 45cm strip. The attackers' own area is not printed. */
export const abhorZone=(team,atk,hw=9,hd=6)=>team===atk?[{x0:hw-4.5,x1:hw,z0:abhor.pull-hd,z1:hd,yaw:Math.PI/2,div:0}]:[{x0:-hw,x1:hw-6,z0:abhor.pull-hd,z1:hd,yaw:-Math.PI/2,div:0}]
/* "Any of the three table edges": every edge but the planet's. */
export const reliefEdges=(hw=9,hd=6)=>[
 {x0:-hw,x1:.6-hw,z0:-hd,z1:hd,yaw:-Math.PI/2,div:0},{x0:hw-.6,x1:hw,z0:-hd,z1:hd,yaw:Math.PI/2,div:0},{x0:-hw,x1:hw,z0:hd-.6,z1:hd,yaw:0,div:0}]
/* The printed towing table: the best line these ships meet, as a share of full speed. */
export function towRate(ships){
 const most=(list,key)=>Math.max(0,...list.map(s=>list.filter(q=>q[key]===s[key]).length))
 const escorts=ships.filter(s=>s.escort),big=ships.filter(s=>!s.escort&&s.large),cruisers=ships.filter(s=>!s.escort&&!s.large),alike=most(escorts,'cls')
 return Math.max(0,big.length?.5:0,cruisers.length?.25:0,most(cruisers,'speed')>1?1:0,alike>1?.5:0,alike>2||escorts.length>3?1:0)
}
export const towers=ships=>ships.filter(s=>s.tow40&&!s.dead&&!s.off).sort((a,b)=>rank(b)-rank(a)||a.tow40-b.tow40)
const rank=s=>s.escort?0:s.large?2:1
export const adrift=w=>!!w&&!w.end
/* On the table from the start: the four printed groups, or, in a points match, the dearest ships up to 45% of the fleet. */
export function onStation(points,printed){
 if(printed)return points.map((_,i)=>i<abhor.held)
 const room=points.reduce((a,b)=>a+b,0)*.45,order=points.map((_,k)=>k).sort((a,b)=>points[b]-points[a])
 const stay=order.reduce(({sum,ids},i)=>!sum||sum+points[i]<=room?{sum:sum+points[i],ids:[...ids,i]}:{sum,ids},{sum:0,ids:[]}).ids
 return points.map((_,i)=>stay.includes(i))
}
export const abhorScore=(w,team)=>w?.end==='towed'&&w.by===team?abhor.prize:0
export const abhorReport=w=>({towed:'Abhorrence towed off · +500 VP',lost:'Abhorrence towed off the wrong edge',fallen:'Abhorrence fell into the planet',destroyed:'Abhorrence destroyed'})[w?.end]||'Abhorrence still adrift'
