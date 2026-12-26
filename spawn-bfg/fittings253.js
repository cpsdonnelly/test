import {presets as warrantPresets} from './expedition.js'
import {markerTypes,colonyHulls} from './rules.js'
// Only recognized display identities. The replay loader checks the base class in both paths.
const aliases253={cutterFish492:'rtcutter',courier487:'transport',tube446:'hellebore',wyrmKeel440:'wyrm4',hunter430:'hunt4',inqOne413:'inqcruiser',inqTwo413:'inqcruiser',inqBoth413:'inqcruiser',arm396Nova244:"arm396",exorcist396Fish280:"exorcist396",vengeance396Fish280:"vengeance396",avenger396Fish280:"avenger396",executorFish280:'executor',nephilimFish280:'nephilim',retaliatorFish280:'retaliator',mercuryFish257:'mercury',smWing2532:'smstrike',murderLance249:'murder',despoilerFish249:'despoiler',scope251:'cobra',forgeNova250:'mretribution',victoryHull247:'victory',victoryFish250:'victory',dauntfish235:'dauntless',sunCargo253:'hellebore',thornCargo253:'hook5',trader62Ion2530:'trader62',hero4Mine2530:'hero4',protectorMine2530:'protector'}
Object.assign(aliases253,{relicVault:'abase',surfaceGun:'wplat',supplyDepot:'wplat',webwayGate:'wplat',mantisDive:'emissary',marauderVolley:'emissary',revivalEnvoy:'emissary',ryzonProtector:'protector',revivalProtector:'protector',lytanExplorer:'explorer4',lytanGuard:'warden5',revivalCarrier:'custodian',heroRails257:'hero4',heroRailsMine257:'hero4',borKan257:'explorer4'})
for(const key of ['lunar','tyrant','mgothic','mlunar','mtyrant','mdictator'])aliases253[key+'Nova244']=key
for(const key of ['mendeavour','mendurance','mdefiant'])aliases253[key+'Step251']=key
for(const key of ['dragon4','wraith4'])for(const suffix of ['L','B','LB','G','LG'])aliases253[key+suffix+'253']=key
aliases253.envoyTrap='emissary';aliases253.picketTrap='castellan'
for(const suffix of ['Ion','Mine','MineIon','Grav','GravIon'])aliases253['emissary'+suffix+'2530']='emissary'
for(let i=1;i<=7;i++)aliases253['shroud'+i+'Fit255']='shroud'
export const forgeEscorts={forgeSword:'sword',forgeFalchion:'falchion',forgeFirestorm:'firestorm',forgeCobra:'cobra',forgeScope:'cobra',forgeNova:'nova',forgeGladius:'gladius',forgeHunter:'hunter'}
Object.assign(aliases253,forgeEscorts,{fraCutter:'rtcutter',pthCutter:'rtcutter',nekCutter:'rtcutter'})
export function base253(k){return Object.hasOwn(aliases253,k)?aliases253[k]:k}
export function yard253(s){
 if(s.cls==="victory")return s.weapons?.some(w=>w.torp)?"victoryFish250":"victoryHull247"
 if(s.cls==='Commander')return 'commanderStudy'
 if(s.cls==='Defender')return s.ringTorp?'ringFish':'ringGuard'
 if(s.cls==='Enforcer')return 'ringControl'
 if(s.faction==='mechanicus'){
  if(s.cls==='cobra')return s.skin79==='scope251'||s.ups?.includes('array83')?'forgeScope':'forgeCobra'
  if(s.cls==='sword')return 'forgeSword'
  if(s.cls==='firestorm')return 'forgeFirestorm'
  if(s.cls==='falchion')return 'forgeFalchion'
  if(s.cls==='nova')return 'forgeNova'
  if(s.cls==='gladius')return 'forgeGladius'
  if(s.cls==='hunter')return 'forgeHunter'
 }
 if(s.cls==='rtcutter'){
  if(s.ups?.includes('fish492'))return 'cutterFish492'
  if(s.ups?.includes('fra492'))return 'fraCutter'
  if(s.ups?.includes('pth492'))return 'pthCutter'
  if(s.ups?.includes('nek492'))return 'nekCutter'
 }
 const k=s.cls,has=a=>s.ups?.includes(a)
 if(k==='mretribution'&&(has('forgeNova250')||s.weapons?.some(w=>w.nova)))return 'forgeNova250'
 if(['mlunar','mdictator','mgothic','mtyrant'].includes(k)&&(has('novaSwap')||s.weapons?.some(w=>w.nova)))return k+'Nova244'
 if(['mendeavour','mdefiant','mendurance'].includes(k)&&has('dorsal83'))return k+'Step251'
 if(k==='despoiler'&&has('prow85'))return 'despoilerFish249'
 if(['retaliator','nephilim','executor'].includes(k)&&has('fish280'))return k+'Fish280'
 if(k==='wyrm4'&&has('keel440'))return 'wyrmKeel440'
 if(k==='hellebore'&&has('tube446'))return 'tube446'
 if(k==='hunt4'&&has('hunter430'))return 'hunter430'
 if(k==='inqcruiser'&&(has('fish413')||has('bomb413')))return has('fish413')?(has('bomb413')?'inqBoth413':'inqOne413'):'inqTwo413'
 if(k==='hero4'&&has('heroRails'))return has('mineSwap')?'heroRailsMine257':'heroRails257'
 if(k==='explorer4'&&has('borKan'))return 'borKan257'
 if(k==='shroud'){const mask=Number(!!has('khopesh'))+2*Number(!!has('cartouche'))+4*Number(!!has('warShell'));if(mask)return 'shroud'+mask+'Fit255'}
 if(k==='smstrike'&&has('wingDeck'))return 'smWing2532'
 if(k==='emissary'){
  const variant=(has('grav62')?'Grav':has('mineSwap')||has('mine5')?'Mine':'')+(has('ion62')||has('mine5')?'Ion':'');if(variant)return k+variant+'2530'
 }
 if((k==='hero4'||k==='protector')&&has('mineSwap'))return k+'Mine2530'
 if(k==='trader62'&&has('dal62'))return 'trader62Ion2530'
 if(k==='dragon4'||k==='wraith4'){
  const variant=(has('cwL')?'L':'')+(has('cwB')?'B':has('ghost53')?'G':'');if(variant)return k+variant+'253'
 }
 return s.skin79
}
export const broods253=['charybdis','scylla','guardian','prowler','carnivore','kraken','duct5','vdrone','edrone']
// Stable visual data, never a rule input: bits for installed organs and spore count.
export function genes253(s){
 if(!broods253.includes(s.cls)||(!s.ups?.length&&!s.brood1387))return 0
 const a=s.weapons,prow=a.find(w=>w.mount==='prow'),thorax=a.filter(w=>['thorax','dorsal'].includes(w.mount)),port=a.filter(w=>w.arc==='left'&&!w.bays)
 const has=k=>Number(s.ups.includes(k)),decks=a.find(w=>w.bays),split=decks?.decks45||decks?.split57
 return (prow?.torp?1:prow?.lance?2:prow?.fp?3:0)|(Number(!!s.claws5)<<2)|(Number(!!s.tendrils5)<<3)|(Number(thorax.some(w=>w.torp))<<4)|(Number(thorax.some(w=>w.fp))<<5)|(Number(thorax.some(w=>w.lance))<<6)|(Number(!!split?.thorax)<<7)|(Math.min(3,Math.ceil((port.find(w=>w.fp)?.fp||0)/4))<<8)|(Math.min(3,Math.ceil((port.find(w=>w.lance)?.lance||0)/2))<<10)|(Math.min(3,split?.port||0)<<12)|(has('vanes62')<<14)|(has('shell62')<<15)|(has('vents62')<<16)|(has('cysts62')<<17)|(Number(s.claws5>2)<<18)|(Math.min(s.tendrils5||0,3)<<19)|(Number((prow?.torp||0)>4||has('bare468'))<<21)|(1<<22)
}
/* Printed hulls without a model of their own borrow the nearest one. */
const borrowed={blackShip9:'inqcruiser',deathwatch14:'smstrike',hawking:'dauntfish235',craftBattery:'wplat',craftPulsar:'lplat',tarask:'transport',naravona:'station504',cmdCenter:'wplat',flakPlat:'wplat',watchStation:'security489',wayRail:'security489',wayIon:'security489',wayBay:'security489',civYard:'security489',mercClipper:'clip500',mercFreighter:'transport',mercCarrack:'bulk500',mercBarge:'bulk500',mercHeavy:'bulk500'}
Object.assign(aliases253,borrowed)
export function draw253(cls,genes,fit){cls=borrowed[cls]??cls;if(colonyHulls[cls])return {colonyHull:colonyHulls[cls].rig};if(markerTypes[cls])return {tauToken:markerTypes[cls].token};if(fit&&valid255(cls,fit)&&!(Object.hasOwn(warrantPresets,cls)&&warrantPresets[cls].every((v,i)=>v===((fit>>>(i*4))&15))))return {yardFit255:{kind:yards257.indexOf(cls),fit}};const i=broods253.indexOf(cls);return genes&&i!==-1?{broodFit253:{kind:i,genes}}:{[cls]:true}}
export const hulls255=['basha','killkroozer','terrorship','rtbrig','rtgalleon','rtgcarrier','rtgrandbay','rtgrand','rtline']
// Keep 0..8 and old film codes stable. Low three bits = main swap; upper bits are independent kit.
export const yards257=[...hulls255,'grunt','brute','ravager','onslaught','zzons','savage','hammer74','kroolboy','gorbag','slamblasta','dethdeala']
const kit257=[['ram78','krush78'],['fast78','rush78','boost78'],['flak78'],['grab78'],['beam78'],['kff','kffBig']]
function limit257(i){return i<3?(i===0?8:0)|16|64|128|256:i>=15?(i===15?16:0)|64|128|256:32|(i===14?0:16)|(i===9?64|128:i===10?8:0)}
export const options255=['','tube','zap','double','sideZap']
export function decode255(f){return Array.from({length:8},(_,i)=>(f>>>(i*4))&15)}
export function fit255(k,a,up=[],tk){
 const i=yards257.indexOf(k);if(i<0)return 0
 if(i<3||i>=9){
  const kit=kit257.reduce((a,n,j)=>n.some(k=>up.includes(k))?a|(8<<j):a,0)&limit257(i)
  if(i>=9)return kit
  return kit+(['double','doubleLoot'].includes(tk)?3:['tube','loot'].includes(tk)?up.includes('zzS70')?4:1:up.includes('zzP70')?2:0)
 }
 if(!a&&k==='rtbrig'&&up.some(v=>['rtfish','rtguns','rtbay'].includes(v)))a=[0,1,0,0,up.includes('rtfish')?3:1,up.includes('rtbay')?4:up.includes('rtguns')?1:2,0,0]
 return a?a.reduce((n,v,j)=>n+v*16**j,0):0
}
export function valid255(k,f){const i=yards257.indexOf(k);if(i<0||!Number.isInteger(f)||f<=0||f>0xffffffff)return false
 if(i<3||i>=9)return !(f&~(7|limit257(i)))&&(f&7)<=(i>=9?0:i===1?4:2)
 const a=decode255(f);return a[5]>0&&a.every((v,j)=>v<=[2,3,1,2,3,10,10,10][j])}
export const displayVariants=Object.keys(aliases253)
