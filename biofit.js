// Xenos pp111–113. Deltas from one included acid pair on a Scylla or Charybdis.
export const choices57={};
function choice(key,types,cat,pts,name){choices57[key]={types:types.split(' '),cat,pts,name,tip:'Bio-configuration · '+name}}
const both='charybdis scylla';
choice('duct57','charybdis','prow',-5,'Hull-borers S8');choice('claw57','charybdis','prow',-15,'Massive claws S3');
choice('cduct57','scylla','prow',5,'Hull-borers S4');choice('cclaw57','scylla','prow',0,'Massive claws S2');
choice('feed57','scylla prowler','prow',-5,'Feeder tendrils +1');
choice('feedC57','carnivore','prow',-10,'Feeder tendrils +1');
choice('throat57','prowler','thorax',-5,'Feeder tendrils +1');choice('ctube57','scylla guardian','thorax',5,'Excretion ducts S4');
choice('nod57',both,'sides',-20,'No flank weapons');
for(let slot of [2,3])for(let k of ['acid','plasma','gland'])choice(k+slot+'x',slot===2?both:'charybdis','pair'+slot,20,({acid:'Acid FP4',plasma:'Plasma S2',gland:'Glands S1'})[k]+' each side');
const pairs467={ad467:'ad',pd467:'pd',at467:'at',pt467:'pt',dt467:'dt'};
for(const [id,pair] of Object.entries(pairs467))choice(id,'carnivore','thorax',5*(Number(pair.includes('d'))-Number(pair.includes('t'))),[...pair].map(c=>({a:'Acid FP4',p:'Plasma S2',d:'Ducts S4',t:'Tendril'})[c]).join(' + '));
choice('gp467','guardian','thorax',0,'Bio-plasma S2');
choice('ga467','guardian','sides',0,'Pyro-acid FP4 each');
choice('gg467','guardian','sides',0,'Launch glands S1 each');
export function check57(u,k){const a=u.up||[];
 if(a.some(x=>['carrier5','spore5','guard5','guardT5'].includes(x))&&choices57[k])return 'Complete package · remove it first';
 if(choices57[k]?.cat?.startsWith('pair')&&a.includes('nod57'))return 'Restore first flank pair';
 if(choices57[k]?.cat==='pair3'&&!a.some(x=>choices57[x]?.cat==='pair2'))return 'Select second flank pair first';
 return '';
}
export function profile57(s){
 const a=s.ups||[];if(!a.some(k=>choices57[k])&&s.cls!=='charybdis')return;
 const has=k=>a.includes(k);if(has('carrier5'))return;
 const cut=k=>{s.weapons=s.weapons.filter(w=>w.mount!==k)};
 const ducts=(k,n)=>({name:(k==='prow'?'Prow':'Thorax')+' excretion ducts',mount:k,arc:'front',torp:n,speed:20,loaded:true});
 const pair=pairs467[a.find(k=>pairs467[k])];
 if(pair){s.weapons=s.weapons.filter(w=>w.mount!=='dorsal'||(w.fp?pair.includes('a'):pair.includes('p')));if(pair.includes('d'))s.weapons.push(ducts('thorax',4));if(pair.includes('t')){s.thoraxFeed467=1;s.tendrils5=(s.tendrils5||0)+1}}
 if(has('gp467'))s.weapons[0]={name:'Thorax bio-plasma spines',mount:'dorsal',arc:'front',lance:2,warp:true,bio:true,range:30};
 if(has('ga467')||has('gg467')){s.weapons=s.weapons.slice(0,1);if(has('gg467'))s.weapons.push({name:'Launch glands',bays:2,mount:'bays',loaded:true,arc:'front',split57:{port:1,starboard:1}});else for(const arc of ['left','right'])s.weapons.push({arc,mount:arc==='left'?'port':'starboard',fp:4,range:30,name:'Pyro-acid battery'})}
 if(has('claw57')||has('cclaw57')){cut('prow');s.claws5=has('claw57')?3:2}
 if(has('duct57')||has('cduct57')){cut('prow');s.weapons.unshift(ducts('prow',has('duct57')?8:4))}
 if(has('feed57')||has('feedC57')){cut('prow');s.tendrils5=(s.tendrils5||0)+1}
 if(has('throat57')){cut('dorsal');s.thoraxFeed467=1;s.tendrils5++}
 if(has('ctube57')){cut('dorsal');s.weapons.push(ducts('thorax',4))}
 if(!['scylla','charybdis'].includes(s.cls))return;
 const first=has('nod57')?null:has('glands')?'gland':has('discharge')?'plasma':'acid';
 const pairs=[first,...a.filter(x=>/^(acid|plasma|gland)[23]x$/.test(x)).map(x=>x.slice(0,-2))];
 const n=k=>pairs.filter(q=>q===k).length;
 s.weapons=s.weapons.filter(w=>!w.bays&&!['left','right'].includes(w.arc));
 for(const arc of ['left','right']){
  const mount=arc==='left'?'port':'starboard';
  if(n('acid'))s.weapons.push({arc,mount,name:mount+' pyro-acid',fp:n('acid')*4,range:30});
  if(n('plasma'))s.weapons.push({arc,mount,name:mount+' bio-plasma',lance:n('plasma')*2,bio:true,warp:true,range:15});
 }
 const t=s.cls==='charybdis'&&!has('acid')&&!has('spine')?2:0,g=n('gland');
 if(g||t)s.weapons.push({name:'Launch glands',arc:'front',mount:'bays',bays:2*g+t,loaded:true,split57:{thorax:t,port:g,starboard:g}});
}

// XR Xenos p109. Naked chassis before weapon and gene template purchases.
const base62={charybdis:165,scylla:70,guardian:70,prowler:70,carnivore:70,kraken:30,duct5:30,vdrone:30,edrone:20};
const esc62=c=>base62[c]<=30;
export const morph62={};
function morph(k,name,pts,tip,escort=0,cat='bio'){
 morph62[k]={name,pts,tip,cat,escort,types:Object.keys(base62).filter(c=>esc62(c)?escort!==0:k==='scream62'?both.split(' ').includes(c):k!=='cysts62'||c!=='carnivore')};
}
morph('vanes62','Solar Vanes',10,'+5cm speed',5);
morph('sacs62','Adrenaline Sacs',10,'All Ahead Full: +2D6cm',5);
morph('scream62','Psychic Scream',15,'Enemies within 30cm: −1 Ld (up to −3)');
morph('vents62','Extra Discharge Vents',10,'Turn 5cm sooner');
morph('link62','Vanguard Link',20,'Acid: left shift near another friendly sprayer (15cm)',10);
morph('tenacity62','Tenacity',0,'Full direct fire on Full, Retros and New Heading',-1);
morph('cysts62','Extra Spore Cysts',15,'+1 turret and spore shield',0,'hide62');
morph('shell62','Reinforced Carapace',20,'+2 starting hits',0,'hide62');
morph('mucous62','Mucous Membrane',0,'Boats −1 raid, bombers −1 attack, +1 armour vs torps',-1,'hide62');
morph('heal62','Accelerated Healing',10,'+2 critical repair dice',0,'hide62');
morph('drive62','Spore Overdrive',10,'Full cyst strength even when crippled',0,'hide62');
export function fee62(ships,k){const m=morph62[k];if(m.pts)return ships.reduce((n,c)=>n+(esc62(c)?m.escort:m.pts),0);
 const caps=c=>Math.ceil((base62[c]||0)/50)*5;
 return esc62(ships[0])?Math.ceil(ships.reduce((n,c)=>n+base62[c],0)/50)*5:ships.reduce((n,c)=>n+caps(c),0);
}
export function why62(B,u,k){const a=u.up||[],c=u.ships[0];
 if(!['hivefleet','gestating','vanguard4'].includes(B.list)||!u.ships.every(x=>morph62[k].types.includes(x)))return 'Wrong hull';
 if(k==='shell62'&&a.includes('carrier5')||k==='vents62'&&a.includes('vents4'))return 'Already included in fit';
 const cap=esc62(c)?1:!a.includes('bare468')&&u.ships.every(x=>x==='scylla'||x==='charybdis')?3:2;
 const count=a.filter(x=>morph62[x]||x==='carrier5'||x==='vents4').length;
 return count+Number(!a.includes(k))>cap?'Biomorph limit: '+cap:'';
}
export function fit62(s,ships,i){
 for(const k of s.ups){if(!morph62[k])continue;
 // Escort squadron percentage rounds once. Spread remainder in roster order.
 const n=s.escort?ships.length:1,p=fee62(s.escort?ships:[s.cls],k);
 s.pts+=Math.floor(p/n)+Number(i<p%n);
 if(k==='shell62'){s.hp+=2;s.maxHp+=2}
 if(k==='vanes62')s.speed+=5;
 if(k==='vents62')s.pivot=Math.max(0,s.pivot-5);
 if(k==='cysts62'){s.shields++;s.turrets++}
 }
}
