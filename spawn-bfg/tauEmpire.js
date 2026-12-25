// XR Xenos 77–78, 99–101. Each tab keeps its own opening roster.
const merchants=['explorer4','hero4','trader62','defender62','messenger4','orca4'];
const protectors=['custodian','protector','emissary','castellan','warden5'];
export const merchant62=c=>merchants.includes(c);
export function wrongDivision(b){
 const barred=b.list==='merchantfleet'?protectors:b.list==='kororvesh'?merchants:null
 if(!barred)return ''
 return b.units.some(u=>u.ships.some(c=>barred.includes(c)))?(b.list==='merchantfleet'?'Protector ships cannot join Merchant Fleet':'Merchant ships cannot join Protector Fleet'):''
}
export function combine62(lists,cmd,cap,hiredAlone=()=>false){
 for(const k of ['kororvesh','merchantfleet'])Object.assign(lists[k],{
  ships:(k==='kororvesh'?protectors:merchants).concat('dhow488','rig495','caravan497','kroot2530','strong499','bast499','cit499'),cmdAt:751,esc:[1,6],
  note:k==='kororvesh'?'Protector Fleet · no teleport · Custodian 20cm tracking':'Merchant Fleet · half troops · no teleport · Messenger 10cm tracking',
  rule(n,p,b){
   const issue=wrongDivision(b);if(issue)return issue;
   const num=k=>n.cls[k]||0;let ward=3*num('custodian'),orca=3*num('explorer4');
   if(num('strong499')>num('bast499')&&!hiredAlone(b))return 'Each Stronghold requires a Bastion';
   for(const u of b.units){
    if(u.ships.some(c=>['strong499','bast499','cit499'].includes(c))){if(u.ships.some(c=>!['strong499','bast499','cit499'].includes(c)))return 'Demiurg squadron only';continue}
    const has=k=>u.up?.includes(k),a=u.ships;
    if(a.includes('kroot2530')){if(num('kroot2530')>2||a.length!==1)return 'Two independent Warspheres maximum';continue}
    if(a.includes('caravan497')){if(a.length!==1)return 'Deploy each Caravan separately';continue}
    if(a.includes('rig495')){if(a.length!==1)return 'Nicassar · each Rig deploys separately';continue}
    if(a.includes('dhow488')){if(a.length<2||a.length>6||a.some(c=>c!=='dhow488'))return 'Nicassar · 2–6 Dhows alone';continue}
    if(a.some(c=>!protectors.includes(c)&&!merchants.includes(c)))return 'Tau hulls only';
    if(a.includes('warden5')&&a.some(merchant62)||a.includes('orca4')&&a.some(c=>!merchant62(c)))return 'Towed escorts stay with their own division';
    if(a.length===1&&['warden5','castellan','orca4','defender62'].includes(a[0]))return 'Only Messengers can deploy alone';
    const kind=c=>['custodian','explorer4'].includes(c)?0:['hero4','trader62','emissary','protector'].includes(c)?1:2;
    if(a.some(c=>kind(c)!==kind(a[0])))return 'Keep battleships, cruisers and escorts separate';
    if(!has('mine5')&&!has('ion62'))ward+=2*a.filter(c=>c==='emissary').length;
    if(!has('dal62'))orca+=2*a.filter(c=>c==='trader62').length;
    if(has('mine5')&&['ion62','grav62','defl62'].some(has))return 'Ion mine package already replaces these systems';
    if(has('grav62')&&['mineSwap','ace','pilots'].some(has))return 'Gravitic launcher replaces all bays';
    if(u.tk)return 'Gravitic launchers only fire Tau missiles';
   }
   const towed=4*num('rig495');if(num('dhow488')<towed)return 'Nicassar · four Dhows per Rig ('+towed+' required)';
   if(num('dhow488')-towed+num('orca4')>orca&&num('dhow488'))return orca+' shared hooks · Dhows and Orcas';
   if(num('orca4')>orca)return orca+' Orca hooks available';
   if(num('warden5')>ward)return ward+' Warden hooks available';
   if(num('messenger4')>Math.ceil(cap(b.team)/500))return 'One Messenger per 500 pts or part';
   if(num('custodian')){
    if(!b.cmd||(cmd(b).career?cmd(b).ld<9:cmd(b).ld!==9))return 'Custodian requires a Kor’O';
    if(num('custodian')*750>p-cmd(b).pts-45*num('dhow488')-20*num('rig495')-200*num('caravan497')-350*num('strong499')-255*num('bast499')-185*num('cit499')-b.units.reduce((r,u)=>r+(u.ships.includes('kroot2530')?145+(u.up||[]).reduce((v,k)=>v+(k.startsWith('krootHP')?(Number(k.slice(7))-10)*10:k==='flak498'?5:k==='shell498'?15:25),0):0),0))return 'Each Custodian needs 750 pts of Tau ships';
    if(b.units[b.adm?.u]?.ships[b.adm?.s]!=='custodian')return 'Seat the Kor’O on the Custodian';
   }
   return '';
  }
 });
}
export function caste62(base){const ranks=[{...base,title:base.ld===9?"Kor’O":"Kor’el"}];for(const ld of [8,9])for(let r=0;r<3;r++){
 if(ld===base.ld&&r+1===base.rerolls)continue;
 ranks.push({title:ld===9?'Kor’O':'Kor’el',ld,pts:(ld===9?70:50)+25*r,rerolls:r+1});}return ranks}
export const systems62={
 dal62:['trader62','sides',10,'Dal’yth · ions, no hooks'],arm62:['trader62','ship',20,'Advanced hull · +2 HP'],
 ion62:['emissary','sides',0,'Ion pair · no hooks'],grav62:['emissary','bay',0,'Bays → S3 missiles'],defl62:['emissary','ship',10,'Deflector · 6+ front'],
 reach62:['protector','prow',0,'FP4 prow · 45cm ions'],sharks62:['explorer4','bay',40,'Tiger Sharks']};
const pair=(lance)=>['left','right'].map((a,i)=>({mount:i?'starboard':'port',arcs:[a,'front'],range:lance?30:45,...(lance?{lance:1,name:'Ion cannon'}:{fp:2,name:'Railguns'})}));
export function hulls62(C,rail){
 C.trader62={title:'Merchant Starship',kind:'cr',hp:6,speed:15,pivot:10,turn:45,shields:1,armorFront:5,armor:5,turrets:2,ponderous:true,weapons:[rail(2),...pair(false)]};
 C.defender62={...C.castellan,title:'Defender Starship',hp:2,speed:20,turn:45,weapons:[{...rail(5),range:30},{name:'Gravitic launcher',arc:'front',torp:1,loaded:true,speed:30}]};
}
export function outfit62(s){
 const has=k=>s.ups?.includes(k);
 if(has('ion62')||has('dal62'))s.weapons.push(...pair(true));
 if(has('arm62')){s.hp+=2;s.maxHp+=2}
 if(has('grav62'))s.weapons=s.weapons.filter(w=>!w.bays).concat({arc:'front',mount:'prow',name:'Gravitic launcher',torp:3,loaded:true,speed:30});
 if(has('defl62')){s.armorFront=6;s.defl=true}
 if(has('reach62'))for(const w of s.weapons){if(w.lance)w.range=45;if(w.fp&&w.arc==='front')w.fp=4}
}
