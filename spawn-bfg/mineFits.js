// Fleet purchases, never campaign appeals. Only the represented patterns with compatible bays.
// XR hybrid: follow the owner's booklet_options MINE_SWAP_GROUPS (Corsair Cruisers
// only), not every MMS hull with an optional bay. Tyranid Vanguard's Prowler
// has no side slots for launch glands. Marine Vanguard is a cruiser with S1.
const cruiser={mars:4,dictator:4},chaos={devastation:4,styx:6,hecate:4},inq={inqcruiser:2,gkstrike:1};
const profiles={gothic:cruiser,bastion:cruiser,armageddon:cruiser,explorator:{mdictator:4,mdefiant:2},
 crusade:{smstrike:2,vanguard:1},banisher:inq,banishergk:inq,crusade13:chaos,incursion:{devastation:4,styx:6},renegades:chaos,
 expedition:{rtgrandbay:6,rtgcarrier:6,rtbrig:2},corsair:{eclipse:4,hellebore:1},
 kororvesh:{bast499:2,protector:1,emissary:2,hero4:2},merchantfleet:{bast499:2,hero4:2,protector:1,emissary:2},greentide:{terrorship:4,hammer74:4},kabal5:{iron5:6,fiend5:4,burn5:2,scale349:2}};
export const options46={
 mineSwap:{cat:'mine',pts:0,name:'Bays → mines',tip:'All bays replaced · Reload Ordnance to rearm'},
 helMine:{cat:'mine',pts:5,name:'Hellebores → mines',tip:'Only Hellebores · no stealth · replaces fighters'},
 phage46:{cat:'mine',pts:0,name:'Phage mines',tip:'Glands share one load · hull hits start fires'}
};
export function glands46(c,up){if(c==='proteus506')return 12;
 const extra=2*Number(up.includes('gland2x'))+2*Number(up.includes('gland3x'));
 if(c==='charybdis')return up.includes('carrier5')?8:extra+(up.includes('acid')||up.includes('spine')?0:2)+(up.includes('glands')?2:0);
 if(c==='scylla')return up.includes('spore5')?4:extra+(up.includes('glands')?2:0);
 return c==='guardian'&&(up.includes('guard5')||up.includes('guardT5')||up.includes('gg467'))?2:0;
}
export function fee46(c,up,k){
 if(k==='helMine')return c==='hellebore'?5:0;
 if(k==='phage46')return glands46(c,up)*5;
 // Burning Scale already includes the Voidraven premium: trade it straight across.
 if(c==='iron5')return 60;if(c==='burn5')return 0;if(c==='scale349')return 20;if(c==='fiend5')return 40;
 if(c==='smstrike'&&up.includes('wingDeck'))return 20;
 for(const table of Object.values(profiles))if(table[c])return table[c]*5;
 return 0;
}
export function allowed46(list,u,k){
 const up=u.up||[],ships=u.ships;
 if(k==='helMine')return list==='corsair'&&ships.includes('hellebore')?'':'Hellebore only';
 if(k==='phage46')return (list==='hivefleet'||list==='gestating')&&ships.every(c=>glands46(c,up)>0)&&!up.includes('spore5')?'':'Requires launch glands without phage mines';
 const table=profiles[list];return table&&ships.every(c=>table[c]&&c!=='hellebore'&&(c!=='rtbrig'||up.includes('rtbay')))?'':'No eligible launch bays on this list';
}
export function limit46(B){
 let n=0;
 for(const u of B.units){const a=u.up;if(!a)continue;
  if(a.includes('mineSwap')||a.includes('mine5')){
   if(a.includes('mineSwap')&&a.includes('mine5'))return 'Emissary package already includes mines';
   if(a.some(k=>['tbay','tiger1','tigerHero','pilots','ace'].includes(k)))return 'Remove craft upgrades before replacing bays';
   n+=u.ships.length;
  }
 }
 return n>2&&!['kabal5','greentide'].includes(B.list)?'Two converted ships maximum · squadrons count per hull':'';
}
