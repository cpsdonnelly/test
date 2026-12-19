// XR06:81–86. Trade a whole hold for a pair of half holds or two for a heavy.
const broad=(fp,range)=>({name:'Macrobatteries',fp,range,arcs:['front','left','right']})
const stock={escort:true,transport:.5,hp:1,speed:15,pivot:0,turn:45,shields:1,armorFront:5,armor:5,turrets:1}
// Magazine 4, p12. Printed Ld including the penalty belongs to the manifest.
export const forgeTender={title:'Goliath Forge Tender',kind:'cr',transport:1,tender1081:true,hp:6,speed:15,pivot:10,turn:45,shields:2,armor:5,armorFront:5,turrets:2,weapons:[
 ...['port','starboard'].map((mount,j)=>({mount,name:mount+' battery',range:15,fp:3,arc:j?'right':'left'})),{...broad(3,15),mount:'dorsal'}]}
export const freight500={forgeTender,decoy502:{...stock,title:'Q-Ship',transport:1,noCredit501:true,shields:2,turrets:2,weapons:[broad(3,30),{name:'Lance',arc:'front',range:30,lance:1}]},escort501:{...stock,title:'Escort Carrier',transport:1,noCredit501:true,hp:2,turrets:2,weapons:[{...broad(2,15),mount:'dorsal'},{name:'Launch bays',mount:'bays',bays:2,arc:'front',decks45:{port:1,starboard:1},loaded:true}]},clip500:{...stock,title:'Fast Clipper',speed:20,weapons:[]},armed500:{...stock,title:'Armed Freighter',weapons:[broad(3,30)]},bulk500:{...stock,escort:false,title:'Heavy Transport',transport:2,kind:'cv',hp:6,pivot:10,shields:2,turrets:2,weapons:[...['left','right'].map(arc=>({name:'Side batteries',fp:3,range:15,arc})),{...broad(2,15),mount:'dorsal'}]}}
export async function book500(fs,d,capacity,left,ask,charge=()=>{}){
 const initial=left;
 const full=[],heavy=[];let n=capacity;
 for(const [name,price,types] of [['Q-Ship · no delivered cargo',60,['decoy502']],['Escort carrier · no delivered cargo',60,['escort501']],['Heavy transport',40,['bulk500']],['Two fast clippers',40,['clip500','clip500']],['Clipper + armed freighter',30,['clip500','armed500']],['Two armed freighters',20,['armed500','armed500']]]){
 const big=types[0]==='bulk500',carrier=types[0]==='escort501'||types[0]==='decoy502';
 while((!carrier||full.length<Math.min(4,capacity-1))&&left>=price&&n>=(big?2:1)&&(!big||(heavy.length+1)*6<=capacity)){
 const r=await ask({title:'Convoy · '+left+' fleet pts left',body:name+' · replaces '+(big?2:1)+' standard holds\n'+n+' capacity still to fill. Standard transports are free.',yes:'BUY '+price,no:'NEXT',alt:'USE FREE'});if(r==='alt')return finish();if(!r)break;
 if(big)heavy.push(['bulk500','Leviathan '+(heavy.length+1)]);else for(const c of types)full.push([c,(c==='decoy502'?'Pilgrim':freight500[c].title)+' '+(full.length+1)]);left-=price;n-=big?2:1
 }}return finish();
 function finish(){charge(initial-left);for(let i=0;i<n;i++)full.push(['transport','Pilgrim '+(full.length+1)]);const u=fs[d].units;for(const ship of heavy)u.push({name:ship[1],ships:[ship]});let i=0;while(full.length)u.push({name:'Convoy '+(++i),ships:full.splice(0,full.length===7?5:6)});return fs}
}
