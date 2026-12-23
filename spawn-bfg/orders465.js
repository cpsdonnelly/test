// Dev only, source IDs via audit/localScenarioLabels.json. Fixed lineups stay out.
const battles=['storm','clashline','domination','rescue','breaker','spaceport',
 'fan90021','fan90001','fan50041','fan60026','fan90402','fan90011',
 'fan50406','fan80106','fan10093','fan10131','fan90016','fan90169',
 'fan10029','fan10141','fan10256','fan90101','fan70011','fan10146',
 'fan90105','fan10025','fan10102','fan50051','fan70016','fan90046',
 'fan10021','fan10103','fan90041','fan10061','fan90056','fan10171']
const variants={blockade:['fan30006'],engage:['fan10001','fan10002']}
export const trialOrders=[...battles.slice(6),'fan90006','fan90411','fan70106',...variants.blockade,...variants.engage]
export function trialOrder(q,k){return !!((q?.extra||q?.variant)&&q.key===k&&trialOrders.includes(k))}
export function trialPoints(k){return k==='fan70106'?750:k==='fan90411'?600:k==='fan30006'?750:k==='fan90169'?750:k==='fan90006'?750:battles.indexOf(k)>=18?1250:1000}
export const normalRaids=['raid','blockade','convoy','rear','navigate','docks'],normalBattles=['purge','alien135','surprise136','assault','escalation','engage']
const moreRaids=['ambush','bait','fan90006','fan90411','fan70106']
export const sections=[normalRaids,normalBattles,moreRaids,battles,[...variants.engage,...variants.blockade],['fan80102']]
function kept(list,p){return list.filter(k=>!p?.off?.includes(k))}
// XR15 Build-up: one type decision, then one independent table roll.
export function dispatch465(high,other,raider,choice,die,expanded=false,prefs){
 const right=(high>=21)===(other>=21)?'roll':high>=21?'you':'rival';
 const kind=right==='roll'||!choice?die():choice==='raid'?1:3;
 const major=!!raider&&kind>=3,raid=kind<=2||major;
 // House table: only existing standalone missions with campaign muster support.
 const pool=expanded&&prefs?.extras!==false?die():0
 const table=raid?(major?['ambush','fan90006','fan90411','fan70106']:moreRaids):battles
 const enabled=kept(table,prefs),extra=(raid?pool===1:pool>=4)&&enabled.length>0
 const defaults=raid?normalRaids:normalBattles
 const choices=extra?enabled:kept(defaults,prefs)
 const face=die(),bank=extra&&!raid?die():0
 const raw=extra?table[(raid&&table.length>=4?face-1:(face-1)%table.length)+Math.max(0,bank-1)*6]:defaults[face-1]
 const parent=choices.includes(raw)?raw:choices[Math.floor(Math.random()*choices.length)]||defaults[0]
 const options=pool?kept(variants[parent]||[],prefs):[],variantDie=options.length?die():0
 const variant=!!variantDie&&variantDie<=3,key=variant?options[(die()-1)%options.length]:parent
 return {right,kind,face,raid,major,key,...(expanded?{pool,extra,bank,variant,variantDie,parent}:{})}
}
