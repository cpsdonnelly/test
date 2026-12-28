// Revival pp.11,15. A hidden vessel stays in the fleet, not in the pool of targets.
// The mission owns the entry window. The drive owns the dive, movement and failure.
import {driveFailure} from './rules.js'

export function conceal(ship,remove){
 if(ship.thing)remove(ship.thing)
 ship.thing=null
 ship.hold1396=0
 ship.off=ship.unit.reserve=ship.warpHidden=true
}

export function contactPoint(ship,x,z,free,board,speed){
 const clamp=(p,r)=>Math.max(-r,Math.min(p,r))
 const tx=clamp(x,board.width),tz=clamp(z,board.depth)
 if(free)return {x:tx,z:tz}
 const dx=tx-ship.x,dz=tz-ship.z,d=Math.hypot(dx,dz)
 const scale=d>speed?speed/d:1
 return {x:ship.x+dx*scale,z:ship.z+dz*scale}
}

export function emerge(g,ship,yaw,roll,api){
 if(g.marker1395)api.remove(g.marker1395)
 g.marker1395=null
 ship.driveBroken=ship.warpPenalty=roll>=driveFailure
 ship.warpHidden=ship.unit.reserve=false
 const {width,depth}=api.board
 const clamp=(v,r)=>Math.max(ship.base-r,Math.min(v,r-ship.base))
 const spot={s:ship,x:clamp(ship.x,width),z:clamp(ship.z,depth)}
 api.place(ship.unit,{div:0,yaw,spots:[spot]})
}

export async function driveTurn(g,ship,rule,api){
 if(!ship||g.turn<rule.first||g.diveTurn1395===g.turn||ship.driveBroken||ship.dead||ship.disengaged)return
 if(ship.off&&!ship.warpHidden||ship.lockWith)return
 g.diveTurn1395=g.turn
 const {ai,roll,ask,record,say,point}=api
 if(!ship.warpHidden){
  if(ai?!api.dives:!await ask({title:'Mantis · experimental drive',body:'Dive into the warp? On '+driveFailure+'+ the drive fails permanently.',yes:'DIVE',no:'STAY'}))return
  const r=roll()
  ship.driveBroken=r>=driveFailure
  record('Warp dive · '+r,ship.driveBroken?'Engine failed':'Mantis hidden')
  if(ship.driveBroken){say('Drive failed','Mantis stays in real space');return}
  conceal(ship,api.remove)
 }else if(g.marker1395&&(ai||await ask({title:'Mantis · surface?',body:'Emerge and act normally. On '+driveFailure+'+ lose the drive and count as disengaged for VP.',yes:'EMERGE',no:'HIDDEN'}))){
  let yaw=api.bearing
  if(!ai){const [x,z]=await point('Tap a point to face');yaw=Math.atan2(ship.x-x,ship.z-z)}
  const r=roll()
  emerge(g,ship,yaw,r,api)
  record('Mantis emerges · '+r,ship.driveBroken?'Drive lost · disengaged for VP':'Drive intact')
  say('L’ikei emerges',ship.driveBroken?'No further dives':'Drive ready')
  return
 }
 const free=!!ship.warpInitial
 if(free&&rule.delay&&!ai&&!await ask({title:'L’ikei · Mantis',body:'Place a warp contact now? You can emerge from your next movement phase.',yes:'PLACE',no:'WAIT'}))return
 const hint=free?'Tap to place the marker anywhere':'Tap to move up to '+api.cm+' cm'
 const [x,z]=ai?api.target:await point(hint)
 Object.assign(ship,contactPoint(ship,x,z,free,api.board,api.speed))
 ship.warpInitial=false
 if(g.marker1395)api.remove(g.marker1395)
 g.marker1395=api.marker(ship)
 record('L’ikei · hidden','No shooting or detection')
}

// Read the old trial flag names only at the save boundary.
export function restoreDrive(ship){
 ship.warpDrive=true
 for(const [previous,current] of Object.entries({cloak1394:'warpHidden',initial1395:'warpInitial',
  vpGone1395:'warpPenalty',failed895:'driveBroken'})){
  if(previous in ship){ship[current]=ship[previous];delete ship[previous]}
 }
}
