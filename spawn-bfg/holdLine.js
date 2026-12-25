/* Cerberus Scenario 3: Hold the Line, BFG Magazine 14 p.23-26. A fleet that arrives by dice against one that must sell itself dearly. Data and sums only. */
export const holdLine={goal:2000,gap:20,step:1,half:9,wing:4,umbros:{title:'Warmaster Umbros',ld:9,rerolls:1,pts:150,marks:['tzeentch','khorne']},
 marek:{title:'Inquisitor Marek',ld:10,pts:50,fee:25,most:3},refits:2}
/* Printed p.25. A row is [lowest total, choices]; a choice is [what, how many]. */
const sleepers=[[2,[['dirge',1]]],[4,[['esc',1]]],[6,[['lc',1],['esc',2]]],[8,[['esc',3]]],[10,[['lc',1],['cr',1]]],[12,[['cr',1]]],[13,[['cr',2]]],[15,[['bb',1]]],[16,[['bb',1]]]]
const timelost=[[2,[['craft',1]]],[5,[['esc',1]]],[7,[['esc',2]]],[10,[['esc',3],['cr',1]]],[11,[['cr',1]]],[12,[['cr',2],['hc',1]]],[14,[['gc',1],['hc',1]]],[15,[['bb',1]]]]
export const tableFor=necron=>necron?sleepers:timelost
/* "Use the next lowest item on the table instead" when the fleet has nothing of that kind. */
export function arrivalsFor(necron,total,has){
 const rows=tableFor(necron).filter(([least])=>least<=total).reverse()
 for(const [,choices] of rows){const open=choices.filter(([k])=>has(k));if(open.length)return open}
 return []
}
/* Which hulls answer to a row. Other races add their light cruisers, as the page suggests; the four named Chaos flagships and the Planet Killer stay away. */
const barred=['pk102','slav486','est485','scion484','wage482','blackstone','transport']
export function hullsFor(what,ships,{kindOf,necron,chaos,craft}){
 if(what==='craft')return craft?['craft']:[]
 if(what==='dirge')return ships.filter(c=>c==='dirge')
 const kinds={esc:['esc'],lc:['lc'],cr:necron||chaos?['cr']:['cr','lc'],hc:['hc','bc'],gc:['gc'],bb:['bb']}[what]
 return ships.filter(c=>!barred.includes(c)&&kinds.includes(kindOf(c)))
}
/* Cm-tenths along each long edge that the attackers may use: none on turn one, then 10cm more each turn, to halfway. */
export const reachOf=turn=>Math.min(holdLine.half,Math.max(0,turn-1)*holdLine.step)
export function defendZone(left,w,h){const a=left?3-w:0,b=left?0:w-3;return {x0:a,x1:b,z0:-h,z1:h,yaw:left?-Math.PI/2:Math.PI/2,div:0}}
/* The edges open to the attackers, who come from the end the defenders face. */
export function entryZones(left,turn,w,h,depth=1){
 const reach=reachOf(turn),x0=left?w-reach:-w,x1=left?w:reach-w,out=[{name:'Short edge',x0:left?w-depth:-w,x1:left?w:depth-w,z0:-h,z1:h,yaw:left?Math.PI/2:-Math.PI/2}]
 if(reach)out.push({name:'Top edge',x0,x1,z0:-h,z1:depth-h,yaw:Math.PI},{name:'Bottom edge',x0,x1,z0:h-depth,z1:h,yaw:0})
 return out
}
/* Destroyed and disengaged defenders come off the defender's own total. */
export const spent=(ships,def,price)=>ships.filter(s=>s.team===def&&(s.dead||s.disengaged)).reduce((n,s)=>n+price(s),0)
const battery=side=>({name:side+' macrobatteries',arc:side==='Port'?'left':'right',range:45,fp:8})
export const inquisitionHulls={
 /* Magazine 9 p.17: 270 points, a cruiser of 8 hits that always passes for All Ahead Full. */
 blackShip9:{title:'Inquisition Black Ship',kind:'cr',fac:'marines',ldt:[8,8,9,9,10,10],hp:8,speed:25,pivot:10,turn:45,shields:2,armorFront:6,armor:6,turrets:2,surge:true,inquisition:true,
  weapons:[{name:'Prow launch bays',bays:2,mount:'bays',arc:'front',loaded:true},battery('Port'),battery('Starboard'),
   {name:'Dorsal bombardment cannon',arcs:['left','front','right'],mount:'dorsal',range:30,fp:6,bomb:true},{name:'Prow torpedoes',arc:'front',torp:6,speed:30,loaded:true}]}
}
export const deathwatch=strike=>({...strike,title:'Deathwatch Strike Cruiser',fac:'marines',ldt:[8,8,9,9,10,10],inquisition:true})
