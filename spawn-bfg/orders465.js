// XR15 Build-up: one type decision, then one independent table roll.
export function dispatch465(high,other,raider,choice,die){
 const right=(high>=21)===(other>=21)?'roll':high>=21?'you':'rival';
 const kind=right==='roll'||!choice?die():choice==='raid'?1:3;
 const major=!!raider&&kind>=3,raid=kind<=2||major;
 const face=die(),key=(raid?['raid','blockade','convoy','rear','navigate','docks']:['purge','alien135','surprise136','assault','escalation','engage'])[face-1];
 return {right,kind,face,raid,major,key}
}
