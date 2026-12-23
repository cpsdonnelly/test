// FTL is per hull, including allies. Every drive still gets the impact cue.
export const usesRift=s=>!['eldar','darkeldar','necrons','tyranids'].includes(s.arrivalFaction23||s.faction)
export function warpBreak(A,k,s,y,play){
 const span=s.escort?.49:s.base>.22?1.18:.89
 const x=s.x+Math.sin(s.yaw)*span*.42,z=s.z+Math.cos(s.yaw)*span*.42
 if(k>=.16&&!A.cracked){
  A.cracked=true
  play('riftClap',A.gain??.48,(s.escort?1.12:s.base>.22?.86:.97)+.05*Math.sin(x*19+z*11))
 }
 if(!usesRift(s))return
 if(k>=1){if(A.gate?.rift)destroy(A.gate);return}
 if(!A.gate?.rift)A.gate=spawn({rift:true,label:true,at:[1,x,y,z],size:[.01,.01,.01],rotation:[1.08,s.yaw,0],passable:true,ends:time.now+2})
 const radius=.001+span*Math.min(1,k*4,(1-k)*4)**.7
 A.gate.size.x=radius;A.gate.size.y=radius;A.gate.size.z=radius*.85
 A.gate.rotation.z=k*2.2

}
