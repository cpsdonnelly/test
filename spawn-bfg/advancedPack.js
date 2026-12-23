/* BFG Advanced Scenarios, the booklet by Paolo Barbero. General rules from PDF p.5, one row per mission.
   Data and arithmetic only: the battle reports facts, this file turns them into Battle Points. */
const deep=30,shallow=20
const band=cm=>[`a 0 0 180 ${cm} A`,`b 0 ${120-cm} 180 ${cm} B`]
const grid=(xs,zs)=>xs.flatMap(x=>zs.map(z=>[x,z]))
export const packLimit=1250
export const packSheets={
 '10151':{gravityWell:true,advanced:{map:band(deep),fixed:[['rift',0,0]],pieces:{moon:2,rocks:4,cloud:4},
  spots:grid([-7.2,-4.7,-2.2,2.2,4.7,7.2],[-2,2]),
  rule:'Black hole on a random short edge · both fleets pulled one D6 cm per turn number · ships that fall in are destroyed',
  bonus:{hole:4,zone:2,boarding:2}}},
 '90036':{advanced:{map:band(shallow),world:'medium',pieces:{rift:1,rocks:3,cloud:3,small:1},
  spots:grid([-7.3,-5,5,7.3],[-2.7,0,2.7]),salvage:true,
  rule:'Seven wrecks · touch one after moving · 2+ salvages it for 75 VP · on a 1 its core hits every ship within 3D6 cm',
  bonus:{farWreck:4,admiral:2,boarding:2}}},
 '90113':{advanced:{map:band(deep),fixed:[['rift',-3,0],['rift',3,0]],pieces:{rocks:4,cloud:4},
  spots:grid([-7.2,-5.2,0,5.2,7.2],[-2.1,2.1]),stabilise:true,
  rule:'Two warp rifts · end a move fully within 20 cm of one to deploy a Stabilizer',
  bonus:{stabiliser:4,kill:2,admiral:2}}},
 '90051':{advanced:{map:band(shallow),pieces:{medium:1,moon:1,rift:1,rocks:4,cloud:4},
  spots:grid([-7.2,-4.9,4.9,7.2],[-2.5,0,2.5]),
  station:{name:'Archaeotech Research Station',guns:10,lances:4,range:30,hits:2,turrets:3,core:50},
  rule:'Research Station · end in contact to board it for data-cores, 50 VP each · each ship may try once · it fires on the two nearest ships every turn',
  bonus:{stationKill:4,admiral:2,core:2}}},
 '90141':{stoneStorm:true,advanced:{map:band(shallow),pieces:{rocks:6,cloud:3},
  spots:grid([-7,-4.2,-1.4,1.4,4.2,7],[-2.4,2.4]),fragments:3,
  rule:'D3 hurtling asteroids a turn from a random short edge · 30 cm each · fields they cross throw out three more',
  bonus:{unhurt:4,ownAdmiral:2,zone:2}}},
}
export const packCodesAdvanced=Object.keys(packSheets)
const labels={
 stationKill:'Enemy destroyed touching the station',core:'Data-core retrieved',
 hole:'No ship lost to the Black Hole',zone:'Ship in the enemy deployment zone',boarding:'Boarding action won',
 farWreck:'Wreck salvaged in the enemy half',admiral:'Enemy Admiral killed or gone',stabiliser:'Rift Stabilizer deployed',
 kill:'Capital ship or squadron destroyed',unhurt:'No hull damage from Hurtling Asteroids',ownAdmiral:'Your Admiral alive and present'
}
export function bonusRows(rule,facts){
 return Object.entries(rule.bonus).map(([key,points])=>({key,points,text:labels[key],done:!!facts[key]}))
}
export const bonusTotal=(rule,facts)=>bonusRows(rule,facts).reduce((n,q)=>n+(q.done?q.points:0),0)
/* Victory Point difference to Battle Points: 0-50, 51-200, 201-450, 451 or more. */
export function battlePoints(mine,theirs){
 const d=Math.abs(mine-theirs),[high,low]=d<=50?[7,7]:d<=200?[9,5]:d<=450?[11,3]:[13,1]
 return mine>=theirs?[high,low]:[low,high]
}
/* Extra VP when the opponent has nothing on the table at the end of game turns 1 to 4. */
export const emptyTableVP=turn=>[0,1000,800,600,400][turn]||0
export function packTerrain(rule,make,add,random){
 if(rule.world){
  const world=make('planet',rule.world);add(world,0,0,true)
  add({kind:'ring',type:'rocks',rin:world.r+.2,rout:world.r+.5},0,0,true)
 }
 for(const [kind,x,z] of rule.fixed||[])add(make(kind),x,z,true)
 const spots=[...rule.spots]
 for(const [kind,count] of Object.entries(rule.pieces))for(let i=0;i<count;i++){
  const [x,z]=spots.splice(Math.floor(random()*spots.length),1)[0]
  add(kind==='small'||kind==='medium'?make('planet',kind):make(kind),x,z,true)
 }
}
