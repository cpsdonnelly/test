/* Looting the Hulk, options A and B, Warp Rift 28 p.18-19. Numbers and sums only; metres from the table's centre. */
export const hulkLoot={hits:8,armour:5,base:.13,tech:50,tow:75,band:.2}
/* "The hulk is set in the centre". B prints no place, so it sits 10cm towards the attackers to leave the far areas room. */
export const hulkSpot=race=>({x:race?0:-1,z:0})
/* A: "set up 40cm from the hulk on opposite sides of the table", drawn as a 10cm band along each long side. */
export const raceZones=team=>[{x0:-9,x1:9,z0:team?-5:4,z1:team?-4:5,yaw:team?Math.PI:0,div:0}]
/* B: area 5 starts 40cm from area 4, the 20cm around the hulk. */
export const raidZone={x0:-9,x1:-7,z0:-6,z1:6,yaw:-Math.PI/2,div:0}
/* B: "no ships can be any closer to area 4 than 60 cms". 1 and 2 face area 3's short edge; 3 faces a long one. */
export const watchAreas={
 1:[{x0:5.7,x1:9,z0:-6,z1:-4.5,yaw:-Math.PI/2,div:0}],
 2:[{x0:5.7,x1:9,z0:4.5,z1:6,yaw:-Math.PI/2,div:0}],
 3:[{x0:7,x1:9,z0:-4,z1:0,yaw:0,div:0},{x0:7,x1:9,z0:0,z1:4,yaw:Math.PI,div:0}]}
/* "Deployed equally through areas 1, 2 and 3": the dearest first, each to the area with the fewest points. */
export function shareAreas(points){
 const sum=[0,0,0],out=[]
 for(const i of points.map((_,k)=>k).sort((a,b)=>points[b]-points[a])){const k=sum.indexOf(Math.min(...sum));sum[k]+=points[i];out[i]=k+1}
 return out
}
/* Recovered: aboard a ship that left the table alive. A also pays D6 x 75 for towing the hulk off. */
export const techHome=(ships,team)=>ships.reduce((n,s)=>n+(s.team===team&&!s.dead&&(s.edge33||s.disengaged)?s.tech33||0:0),0)
export const lootScore=(ships,h,team)=>techHome(ships,team)*hulkLoot.tech+(h?.towedOff&&h.towTeam===team?(h.prize||0)*hulkLoot.tow:0)
export const lootReport=(ships,h,atk)=>`Tech recovered ${techHome(ships,atk)} : ${techHome(ships,1-atk)} · 50 VP each`+(h?.towedOff?' · hulk towed off, '+(h.prize||0)*hulkLoot.tow+' VP':h?.destroyed?' · hulk destroyed':h?.off?' · hulk lost':'')
