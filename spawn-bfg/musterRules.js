// XR 01, 07. All rank × re-roll packages, cheapest first.
export function commands(list, base) {
  if(list.cmd || list.fac && !['chaos','imperial'].includes(list.fac)) return [base];
  const titles=list.side?['Chaos Lord','Chaos Warmaster']:['Vice Admiral','Fleet Admiral','Solar Admiral'];
  const fees=list.side?[0,25,50]:[0,25,50,75];
  return titles.flatMap((title,i)=>fees.map((fee,r)=>({title,ld:8+i,pts:50+25*i+fee,rerolls:r+1}))).sort((a,b)=>a.pts-b.pts||b.ld-a.ld);
}
export const planetaryCosts={tomb1160:175,pylon:25,seeds:40,seed:5,spores:50,phage:5,orbmine:5};
export const pylonProfile={title:'Necron Pylon',ground:true,fixed:true,escort:true,fac:'necrons',ldFix:7,hp:1,speed:0,pivot:0,turn:0,shields:0,armorFront:6,armor:6,rh:6,turrets:0,weapons:[{name:'Particle whip',arcs:['left','front','right'],mount:'prow',range:45,lance:3,whip:true}]};
const lone=(cls,title,what)=>({cls,title,what,max:24,where:'HIGH ORBIT · starts in the gravity well · 5 VP when removed'});
const field=(cls,title,what)=>({cls,title,what,max:2,where:'HIGH ORBIT · outside the gravity well · detects on 5+'});
export const genericMine=lone('orbmine','Orbital mine','Homing · 10cm · bypasses shields');
export const planetary={
 necrons:[{cls:'tomb1160',max:1,where:'LOW ORBIT · buried citadel',what:'Ld7 · arc 10 · bays 6 · blast suppression'},{cls:'dirge',title:'Dirge · system picket',max:6,where:'HIGH ORBIT · mobile support',what:'25cm · Ld7 · cargo 1 · lightning arc FP3'},{cls:'pylon',max:4,where:'LOW ORBIT · ground facility',what:'1 hit · 6+ · reactive hull 6+ · particle whip 45cm FP3 L/F/R'},field('seeds','Deathseed minefield','Generates shield-bypassing deathseeds'),lone('seed','Deathseed mine','Homing · 10cm · bypasses shields')],
 tyranids:[field('spores','Spore field','Generates phage mines · each hull hit starts a fire instead of direct damage'),lone('phage','Orbital defence spore','Homing · 10cm · hull hits ignite fires instead of direct damage')]
};
// 1000-point muster variants of the classic lists. No campaign refits needed.
export function fullMuster(b) {
 const u=b.units, set=(j,...ships)=>{u[j]={ships}};
 switch(b.list){
  case 'merchantfleet':u[1].up=['tigerHero'];break;
  case 'gestating':u[4].ships=['prowler'];break;
  case 'craftworld':u[4].ships.pop();b.rank=2;u[0].up=['cwB'];u[1].up=['cwL','cwB'];u[2].up=['cwB'];u[3].up=['cwL'];break;
  case 'gothic':set(4,'firestorm','firestorm','firestorm','firestorm');break;
  case 'armageddon':set(2,'tyrant');set(3,'tyrant');b.rank=1;break;
  case 'bastion':u[4].ships.push('firestorm');break;
  case 'bakka':set(0,'tyrant');set(1,'tyrant');b.rank=1;break;
  case 'explorator':set(5,'firestorm','firestorm','firestorm');break;
  case 'crusade':set(2,'vanguard');u[4].ships.push('hunter');break;
  case 'expedition':set(3,'tyrant');u[6].ships.push('rtcaravel','rtcaravel','rtcaravel');break;
  case 'banisher':set(4,'cobra','cobra','sword');break;
  case 'greentide':u[5].ships.push('savage');break;
  case 'harvest':set(2,'dirge','dirge','dirge','dirge');break;
  case 'corsair':set(4,'hellebore','aconite','aconite');break;
  case 'hivefleet':u[4].ships.push('vdrone');break;
  case 'crusade13':set(1,'carnage');break;
  case 'kororvesh':set(1,'emissary');set(5,'emissary');break;
  case 'renegades':set(5,'havoc','iconoclast');b.rank=1;break;
  case 'incursion':set(4,'infidel','infidel','infidel','iconoclast');break;
 }
 b.full=true;return b;
}

// XR 01 Armageddon: the same muster restrictions in solo and Fleet Duel.
export const marine127=c=>['smbarge','smstrike','nova','gladius','hunter'].includes(c);
export function secondment(B,master,isEsc,isFort){
  for(const u of B.units)if(u.ships.some(marine127)){
   if(!u.ships.every(marine127))return 'Seconded Marines need a separate squadron';
   if(u.up?.length||u.tk)return 'Seconded Marines cannot use Navy upgrades';
  }
  const joined=B.units.flatMap(u=>u.ships);
  if(joined.filter(c=>c==='smstrike').length>4)return 'At most four Strike Cruisers';
  if(joined.filter(c=>c==='smbarge').length>1)return 'At most one Battle Barge';
  if(master&&B.units[B.adm?.u]?.ships[B.adm?.s]!=='smbarge')return 'Master of the Fleet must command the Battle Barge';
  if(B.cmd&&!master&&marine127(B.units[B.adm?.u]?.ships[B.adm?.s]))return 'Admiral must embark on a Navy vessel';
  if(B.cmd&&!master&&!B.units.some(u=>u.ships.some(c=>!marine127(c)&&!isEsc(c)&&!isFort(c))))return 'Admiral requires a Navy capital ship';
 return '';
}
