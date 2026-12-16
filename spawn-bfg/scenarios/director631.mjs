import {gate652} from './conditions652.mjs'
// Feed resolved tabletop actions straight to a rehearsal, preserving event order and simultaneous effects.
export function director631(record,session){
 let outcome=null
 const near=(a,b,d)=>Math.hypot(a.x-b.x,a.y-b.y)<=d
 function event(e){if(outcome)return outcome
  if(e.kind!=='resolve'){const s=session.command(e);return s}
  const snapshot=session.read(),units=snapshot.units,live=u=>!u.dead&&!u.off&&!u.reserve,group=side=>units.filter(u=>u.side===side),survivors=side=>group(side).filter(live),tally=(us,f)=>us.filter(f).length
  const a=group('a'),d=group('d'),cargo=units.filter(u=>u.transport),x={...e.facts};const on=survivors('a'),other=survivors('d')
  const sum=(us,k)=>us.reduce((v,u)=>v+(u[k]||0),0)
  switch(record.sheet){
   case 2:if(units.some(u=>u.primary&&u.dead))x.primaryDestroyed=true;break
   case 3:if(a.length){x.total=a.length;x.escaped=tally(a,u=>u.exit===e.escapeEdge&&!!e.escapeEdge)}break
   case 6:if(x.gate)Object.assign(x,gate652(x.gate,units,x.eldar));break
   case 7:if(e.possession){const owner=u=>u.inactive||u.disengaged?e.possession:u.capturedBy||u.side;x.attackerCargo=tally(cargo,u=>owner(u)==='a'&&!u.dead);x.defenderCargo=tally(cargo,u=>owner(u)==='d'&&!u.dead)}break
   case 31:if(a.length){x.onTable=live(a[0]);x.undamaged=!a[0].damaged&&!a[0].crippled;x.destroyedAsteroids=tally(d,u=>u.asteroid&&u.dead)}break
   case 35:x.eggsA=sum(on,'eggs');x.eggsD=sum(other,'eggs');break
   case 40:case 41:x.convoy=(record.sheet===40?cargo:d).map(u=>({...u,cost:u.points,opposite:!!e.escapeEdge&&u.exit===e.escapeEdge}));break
   case 55:if(d.some(u=>u.target))x.targetsGone=d.filter(u=>u.target).every(u=>u.dead||u.forcedOff);break
   case 80:if(cargo.length){x.escaped=tally(cargo,u=>u.exit==='right');x.noImperialWarships=!other.some(u=>!u.transport);if(on.some(u=>u.ryzon&&cargo.some(t=>live(t)&&near(u,t,45))))x.objectiveActive=true}break
   case 86:if(a.length){x.allImperialsDead=a.every(u=>u.dead);x.shipsOnTable=on.length}break
   case 91:x.merchants=d.filter(u=>u.merchant).map(u=>({...u,disengaged:u.off}));break
   case 124:x.stationDestroyed=d.some(u=>u.station&&u.dead);x.attackersGone=a.length>0&&a.every(u=>u.dead||u.off);break
   case 138:x.escapedTransports=tally(cargo,u=>!!u.exit);break
   case 148:if(e.escapeEdge)x.oppositeEscapes=tally(a,u=>u.protector&&u.exit===e.escapeEdge);break
   case 152:x.castellanEscaped=a.some(u=>u.castellan&&u.exit);break
   case 155:case 157:{const naval=units.filter(u=>u.imperial);if(naval.length)x.imperialsGone=!naval.some(live);if(record.sheet===157&&units.some(u=>u.gork))x.gorkDestroyed=units.some(u=>u.gork&&u.dead);break}
   case 156:{const orks=units.filter(u=>u.ork);if(orks.length)x.orksDestroyed=orks.every(u=>u.dead);break}
   case 154:x.shipsA=on.length;x.shipsD=other.length;break
   case 167:x.boardedCentre=d.some(u=>u.centre&&u.boardedBy==='a');x.disengaged=tally(a,u=>u.off);break
   case 176:x.grandCruisersDestroyed=tally(d,u=>u.grandCruiser&&u.dead);break
   case 184:case 196:x.cargo=cargo;break
  }
  const s=session.command({...e,facts:x});if(s.result)outcome=s;return s
 }
 return {event,run(actions){let s=session.read();for(const e of actions){s=event(e);if(s.result)break}return s}}
}
