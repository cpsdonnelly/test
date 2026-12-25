/* Cerberus Scenario 4: Apotheosis, BFG Magazine 14 p.29-31. Two fleets race to land troops on Alurmen. Data and sums only. */
export const alurmen={x:0,z:3,planetZ:-4,clear:4.5,rolls:4,reach:30,guard:45,lead:8,per:500,ordnance:30,umbros:150}
/* The four 100cm lines on the map: from Alurmen to both ends of each triangle's long side, on a 180 x 120 table. */
export const cornerLeg=9-Math.sqrt(100-(alurmen.z+6)**2)
export const inCorner=(right,x,z)=>(right?9-x:9+x)+(z+6)<=cornerLeg+1e-6
export const stationCount=points=>Math.floor(points/alurmen.per)
const station=(title,weapon)=>({title,escort:true,ground:true,fixed:true,stationary50:true,craftDefence:true,hp:1,speed:0,pivot:0,turn:0,shields:0,armorFront:5,armor:5,turrets:0,ldFix:8,fac:'eldar',
 weapons:[{mount:'dorsal',arcs:['front'],range:45,...weapon}]})
export const apotheosisHulls={
 craftBattery:station('Eldar Defence Station · battery',{name:'Eldar weapons battery',fp:6}),
 craftPulsar:station('Eldar Defence Station · pulsar',{name:'Pulsar lances',lance:2,pulsar:true}),
 /* Magazine 13 p.29. Lysander is Ld 8, and her sensors add 1. */
 hawking:{title:'Hawking-class Exploration Cruiser',kind:'cr',fac:'imperial',hp:6,speed:25,pivot:10,turn:90,shields:2,armorFront:5,armor:5,turrets:2,ldFix:9,fightersOnly:true,venturer:true,
  weapons:[{name:'Port macrobatteries',arc:'left',range:30,fp:4},{name:'Starboard macrobatteries',arc:'right',range:30,fp:4},
   {name:'Launch bays (Furies)',bays:2,mount:'bays',arc:'front',loaded:true},{name:'Prow torpedoes',arc:'front',torp:6,speed:30,loaded:true}]}
}
export const venturer={ld:9,rerolls:2,aid:15,reach:45}
/* A ship scores only if it kept quiet: no orders, no guns, and no station left within 45cm. */
export function landing(ship,{edge,station}){
 if(ship.escort||ship.fixed||ship.order||ship.braced||edge>alurmen.reach||station<=alurmen.guard)return 0
 return ship.hp*2<=ship.maxHp?1:2
}
export const conqueror=([a,b])=>Math.abs(a-b)>=alurmen.lead?(a>b?0:1):null
/* The nearest target in reach; a die settles ties. Fighters flying alone are ignored, other ordnance counts within 30cm. */
export function nearestMark(marks,roll){
 const open=marks.filter(m=>m.d<=(m.ship?45:alurmen.ordnance)&&!m.fighters),best=Math.min(...open.map(m=>m.d))
 const tied=open.filter(m=>m.d<=best+1e-6)
 return tied[tied.length>1?(roll()-1)%tied.length:0]??null
}
/* One squadron of up to four Gladius or Sword escorts in a Marine fleet carries troops. */
export const canCarry=u=>u.ships.length<=4&&u.ships.every(s=>s.cls==='gladius'||s.cls==='sword')
