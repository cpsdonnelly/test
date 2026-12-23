// XR 05, worked builds 1–6. Each hull's yard changes the example, not its chassis.
export const presets={rtbrig:[0,1,0,0,1,2,0,0],rtgalleon:[0,1,1,2,3,6,9,0],rtgcarrier:[1,1,1,2,3,4,10,0],rtgrandbay:[1,1,0,0,2,4,10,0],rtgrand:[2,3,0,0,2,9,7,7],rtline:[2,3,0,2,2,9,6,7]};
const hull=c=>c==='rtbrig'?0:c==='rtline'?3:c.startsWith('rtgrand')?2:1;
const origins=['Exiled from Power','Imperial Trade Mandate','Recognition of Service','Cloak and Dagger Scheme','Ministorum Bequest','Self-Promotion'];
const notes=['+1 per allied capital','Convoy ×1½ ↓','Imperial refits only · max 3','Xenos refits only · max 3','Convoy ×½ ↑','1 cost per allied capital'];
const sets=['None','Macros 30cm FP6','Macros 45cm FP4','Cargo +2 · 30cm FP4','Bays S1','Large 30cm FP10','Large 45cm FP6','Large 60cm FP4','Heavy lances 30cm S4','Long lances 45cm S2','Bays S2'];
const cost=[0,15,15,20,25,30,30,30,45,45,50];
export const man=c=>Object.hasOwn(presets,c);
const ref=k=>['engine','ship','weapon'].includes(k);
export function trade(c,up=[],a=presets[c]){
 const h=hull(c),[t,s,r,d,p,...b]=a,n=i=>b.filter(x=>x===i).length;
 const pts=60+h*20+10*t+15*s+20*r+[0,25,35][d]+(p?25:0)+b.reduce((v,i)=>v+cost[i],0);
 const fortune=h*2+s+Number(p===1)+2*(n(8)+n(9)+Math.max(0,b.filter(Boolean).length-(h>=2?2:1)));
 return {pts,fortune,cargo:2*n(3),bays:n(4)*2+n(10)*4,fish:p===3};
}
function why(c,a){const h=hull(c),[t,s,r,d,p,...b]=a;
 if(a.length!==8||a.some((v,i)=>!Number.isInteger(v)||v<0||v>[2,h<2?1:3,1,h%2?2:0,3,10,h?10:0,h>=2?10:0][i]))return 'Wrong options for this chassis';
 if(!b[0]||b[2]&&!b[1])return 'Fit earlier P/S sets first';
 if(!h&&b[0]>4||!h&&p===2||h&&p===1)return 'Wrong weapons for this chassis';
 if(p===2&&r)return 'Prow macros exclude 6+ armour';
 if(d===2&&b.includes(8))return 'No heavy with dorsal lances';
 if(b.every(i=>i>=5&&i<=7))return 'Two large macro sets maximum';
 if(b.some((i,j)=>[4,8,9,10].includes(i)&&b.indexOf(i)!==j))return 'Only one set of this type';return ''}
export function delta(u){return u.yard&&man(u.ships[0])?(trade(u.ships[0],[],u.yard).pts-trade(u.ships[0]).pts)*u.ships.length:0}
function fortuneRef(up,UPS){const seen={};let sum=0;for(const k of up||[]){const cat=UPS[k]?.cat;if(ref(cat)){seen[cat]=(seen[cat]||0)+1;sum+=seen[cat]}}return sum}
export function ledger(B,UPS){let tc=0,scenarioOnly=0,allied=0,spent=0,error='';const w=B.originRT??2;
 if(!Number.isInteger(w)||!origins[w])error='Choose a Warrant of Trade';
 for(const u of B.units){const up=u.up||[],refs=up.filter(k=>ref(UPS[k]?.cat));
 if(u.yard&&!u.ships.every(c=>man(c)&&c===u.ships[0]))error='Split unlike hulls before fitting';
 for(const c of u.ships){
 if(u.support66&&!u.escort66)allied++;
 tc+=({rtconveyor:8,rtcarrack:2,rtcaravel:1,rtsloop:.5})[c]||0;
 if(['lunar','tyrant','murder','carnage'].includes(c))spent++;
 if(['rtcarrier','rtmonitor'].includes(c)){spent+=2;scenarioOnly++}
 if(c==='rtcarrack'){spent+=refs.length;if(refs.length>1)error='One Carrack refit maximum'}
 if(!man(c))continue;
 if(u.yard){error=error||why(c,u.yard);if(up.some(k=>['rtfish','rtguns','rtbay'].includes(k)))error='Remove legacy Brig fit first'}
 const m=trade(c,up,u.yard);spent+=m.fortune+fortuneRef(up,UPS)-Number(up.includes('rtfish'));tc+=m.cargo;
 if(refs.length>(w===2||w===3?3:2))error='Too many refits for this Warrant';
 }}tc=Math.floor(tc);if(w===5)spent+=allied;const rating=[1,3,5,5,7,9][w]+(w===0?allied:0)+(w===1?Math.floor(tc*1.5):w===4?Math.ceil(tc/2):tc);
 return {spent,rating,tc,scenarioCapacity:tc+scenarioOnly,error,w}}
export function refRule(B,u,k,U){if(!ref(U.cat)||!u.ships.every(c=>man(c)||c==='rtcarrack'))return null;
 if(u.ships.some(man)){const w=B.originRT??2;if(w===2&&U.t==='xen'||w===3&&U.t==='imp')return 'Not under this Warrant'}
 if(k==='autol'&&!u.ships.every(c=>{if(!man(c))return false;const m=trade(c,u.up,u.yard);return m.bays||m.fish||u.up?.some(q=>['rtfish','rtbay'].includes(q))}))return 'No ordnance';return ''}
export function captain(c,u,UPS){return man(c)?trade(c,u.up,u.yard).fortune+fortuneRef(u.up,UPS)-Number(!!u.up?.includes('rtfish')):0}
export function fitTrade(s,a){if(!a||!man(s.cls))return;
 const [t,v,r,d,p,...b]=a,m=trade(s.cls,[],a);s.pts+=m.pts-trade(s.cls).pts;s.turrets=2+t;s.shields=1+v;s.armorFront=5+r;s.tcap=m.cargo;s.weapons=[];
 const arcs=['left','front','right'];
 if(d)s.weapons.push({name:d===1?'Dorsal macrobatteries':'Dorsal lances',mount:'dorsal',arcs,range:60,...(d===1?{fp:6}:{lance:2})});
 if(p===1)s.weapons.push({name:'Prow lances',arc:'front',range:30,lance:3});
 if(p===2){if(d===1)s.weapons[0].fp+=6;else s.weapons.push({name:'Prow macrobatteries',mount:'prow',arcs,range:60,fp:6})}
 if(p===3)s.weapons.push({name:'Prow torpedoes',arc:'front',torp:6,speed:30,loaded:true});
 for(const arc of ['left','right'])for(const i of b){if(!i||i===4||i===10)continue;
 const key=i>=8?'lance':'fp',range=[0,30,45,30,0,30,45,60,30,45][i],strength=[0,6,4,4,0,10,6,4,4,2][i];
 const w=s.weapons.find(q=>q.arc===arc&&q.range===range&&q[key]);if(w)w[key]+=strength;else s.weapons.push({name:(arc==='left'?'Port ':'Starboard ')+(i>=8?'lances':'macrobatteries'),arc,range,[key]:strength})}
 if(m.bays)s.weapons.push({name:'Launch bays (port S'+m.bays/2+' + starboard S'+m.bays/2+')',mount:'bays',arc:'left',loaded:true,bays:m.bays});
}
// Yard occupies a tab, using the usual requisition panel. Cycle only legal next combinations.
export function yardMenu(B,u,UPS){const {w,spent,rating}=ledger(B,UPS),rows=[[origins[w]+'  ›',()=>B.originRT=(w+1)%6],[notes[w]+' · Fortune '+spent+'/'+rating,()=>B.originRT=(w+1)%6]],c=u.ships[0];
 if(!man(c)||!u.ships.every(x=>x===c))return rows;
 const a=u.yard||[...presets[c]],h=hull(c);
 if(u.up?.includes('rtfish'))a[4]=3;if(u.up?.includes('rtguns'))a[5]=1;if(u.up?.includes('rtbay'))a[5]=4;
 const m=trade(c,[],a);
 rows.push([m.pts+' pts · '+m.fortune+' Fortune   /   Reset hull',()=>{delete u.yard;u.up=u.up?.filter(k=>!['rtbay','rtfish','rtguns'].includes(k))}]);
 function cycle(i,label,n,text){rows.push([label+'  ·  '+text+'  ›',()=>{for(let x=1;x<n;x++){const b=[...a];b[i]=(a[i]+x)%n;if(why(c,b))continue;u.yard=b;u.up=u.up?.filter(k=>!['rtbay','rtfish','rtguns'].includes(k));return}}])}
 cycle(0,'Turrets',3,2+a[0]);cycle(1,'Shields',h<2?2:4,1+a[1]);cycle(2,'Prow armour',2,(5+a[2])+'+');
 if(h%2)cycle(3,'Dorsal',3,['None','Macros FP6','Lances S2'][a[3]]);
 cycle(4,'Prow',4,['None','Lances S3','Macros FP6','Torpedoes S6'][a[4]]);
 for(let i=5;i<=5+Math.min(h,2)&&(i===5||a[i-1]);i++)cycle(i,'P/S '+(i-4),11,sets[a[i]]);
 return rows}
