// XR §§23-26. Types describe attack role; fighter behaviour depends also on carrier.
export function intercepts(k,s){return k==='F'||k==='G'||k==='O'||(s?.storm270||s?.hawk34||s?.faction==='marines'&&s?.cls!=='va480')||s?.faction==='tyranids'}
import {craftSpeed,isHawkCarrier} from './rules.js'
export const flySpeed=craftSpeed, hawk=isHawkCarrier
export const flightRank=(k,s)=>!intercepts(k,s)?2:k==='F'&&!hawk(s)?0:1;
export const mms=(k,s)=>k==='F'&&(s?.faction==='eldar'||s?.shadow5||s?.faction==='darkeldar');
// A second hostile wave renews the MMS save, not the marker's movement.
// Which resilient saves a craft has: its own kind's (native), Superior Pilots (ace), Excellent Pilots (trained) and the
// Eldar/Dark Eldar fighters' MMS. save is the D6 score that saves it (0: none). Used by interceptLoss and by the
// training snapshots, so the learned evaluation sees the same rule the game rolls.
export function craftSaves(k,src,part){
  const f=src?.faction
  const ace=!!((part?.combinedAce356??src?.ups?.includes('ace'))&&['F','B','O','T'].includes(k)),trained=!!(k==='F'&&src?.ups?.includes('pilots'))
  const native=!!(src?.impaler5||k==='G'||src?.storm270||src?.hawk34||f==='marines'&&src?.cls!=='va480'||f==='tau'&&(k==='B'||k==='T')||(f==='eldar'||f==='darkeldar')&&k==='F')
  const any=native||ace||trained||mms(k,src)
  return {ace,trained,native,mms:!!mms(k,src),save:any?(native&&ace?3:4):0}
}
export function interceptLoss(w,i,key,d6,foe){
  const k=w.sq[i], src=w.parts?.[i]?.carrier18||w.from, f=src?.faction;
  if(w.saveKey!==key){w.saveKey=key;w.saved=[]}
  const {ace,trained,native}=craftSaves(k,src,w.parts?.[i]);
  let available=!w.saved[i];
  if(mms(k,src)){
    const part=w.parts?.[i]||w;
    let seen=part.encounters51;
    if(!seen||seen.key!==key){seen={key,waves:new WeakSet()};part.encounters51=seen}
    // Salvos and mines are consumed at first contact, each its own interaction.
    available=!foe||!seen.waves.has(foe);
    if(foe)seen.waves.add(foe);
  }
  if(available&&(native||ace||trained||mms(k,src))&&d6(native&&ace?3:4)>=(native&&ace?3:4)){w.saved[i]=true;return false}
  w.saved.splice(i,1);w.sq.splice(i,1);return true;
}
export function stalled(w,key){return w.saveKey===key&&w.saved?.some(Boolean)}
// Conditional expected attack value. Convolve each individual turret (allies may use a different BS).
export function sortie(sq,cap,needs,tv,armor,eldar){
  const p=[1];for(const need of needs){const h=(7-need)/6;for(let j=p.length;j>=0;j--)p[j]=(1-h)*(p[j]||0)+h*(p[j-1]||0)}
  const avg=Math.max(6-tv,0)*Math.max(7-tv,0)/12;
  let score=0;
  for(let j=0;j<p.length;j++){
    let f=0,n=0,boats=0;
    for(let i=cap+j;i<sq.length;i++){
      const k=sq[i];if(k==='F')f++;else if(k==='B'){
        if(f&&tv){n+=eldar?4:3;f--}else n+=eldar?avg+.6:avg;
      }else if(k==='O')n+=([2,3,4].reduce((a,v)=>a+Math.max(1,v-tv),0)/3);else boats++;
    }
    score+=p[j]*(n*(7-armor)/6+boats*.55);
  }return score;
}

// Distant Darkness, chapter command rules. Contact and timing provisional.
export function cadreJoin(leader,a,b,contact){
 if(!leader||leader.hunter1389!=='T'||leader.dead||leader.off||leader.gone||leader.commandLost79||leader.bridge||a===b)return false
 if(Math.hypot(a.x-b.x,a.z-b.z)>contact+1e-6||!!a.low!==!!b.low)return false
 const others=new Set()
 for(const w of [a,b]){
  if(w.team!==leader.team||w.cap||w.goal?.cap||w.release||w.orders?.length||!w.sq.length||w.parts.length!==w.sq.length||w.drop1044||w.patrol991)return false
  for(const p of w.parts){const src=p.carrier18||w.from;if(!src||src.team!==leader.team||src.faction!=='tau')return false;if(src!==leader)others.add(src)}
 }
 return others.size<=3
}
