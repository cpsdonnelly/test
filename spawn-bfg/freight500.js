// XR06:81–86. Trade a whole hold for a pair of half holds or two for a heavy.
const broad=(fp,range)=>({name:'Macrobatteries',fp,range,arcs:['front','left','right']})
const stock={escort:true,transport:.5,hp:1,speed:15,pivot:0,turn:45,shields:1,armorFront:5,armor:5,turrets:1}
// Magazine 4, p12. Printed Ld including the penalty belongs to the manifest.
export const forgeTender={title:'Goliath Forge Tender',kind:'cr',transport:1,tender1081:true,hp:6,speed:15,pivot:10,turn:45,shields:2,armor:5,armorFront:5,turrets:2,weapons:[
 ...['port','starboard'].map((mount,j)=>({mount,name:mount+' battery',range:15,fp:3,arc:j?'right':'left'})),{...broad(3,15),mount:'dorsal'}]}
/* Magazine 6 p7, Super Heavy Fuel Transport. Printed Ld 7 already belongs to the manifest.
   No page prints a stellar liner. It uses the Super Heavy Troop Transport, Magazine 6 p6, whose Magazine 7 price is the liner's 20. */
const superHeavy=title=>({title,kind:'cr',transport:1,thrustDice:3,hp:2,speed:15,pivot:10,turn:45,shields:1,armor:5,armorFront:5,turrets:1,
 weapons:[{...broad(2,15),mount:'dorsal'}]})
export const fuelTanker={...superHeavy('Super Heavy Fuel Transport'),volatile:2}
export const starLiner=superHeavy('Stellar Liner')
/* Navis Mercantilis, Warp Rift 19 p.4-8. `holds` is the printed transport capacity. */
const merchant=(title,holds,hp,armor,shields,turrets,side,top=side)=>({title,holds,...(hp===1?{escort:true}:{kind:'cr'}),transport:1,tender1081:true,hp,speed:15,pivot:0,turn:45,shields,armor,armorFront:armor,turrets,weapons:[
 ...['port','starboard'].map((mount,j)=>({mount,name:mount+' battery',range:15,fp:side,arc:j?'right':'left'})),{...broad(top,15),mount:'dorsal'}]})
export const merchants={mercClipper:merchant('Clipper',1,1,4,1,1,1),mercFreighter:merchant('Freighter',2,1,5,1,1,1),
 mercCarrack:merchant('Carrack',6,6,5,2,2,2),mercBarge:merchant('Barge',8,8,5,2,2,3),mercHeavy:merchant('Heavy Barge',10,10,5,2,2,3)}
/* Mixes worth fifteen holds, the printed 1.5 per 100 points of a 1,000 point escort. */
const F='mercFreighter',C='mercClipper',K='mercCarrack'
export const merchantMixes=[['Seven freighters, one clipper',[F,F,F,F,F,F,F,C]],['Two carracks, one freighter, one clipper',[K,K,F,C]],
 ['Barge, carrack, clipper',['mercBarge',K,C]],['Heavy barge, two freighters, one clipper',['mercHeavy',F,F,C]]]
export const merchantManifest=mix=>mix.map(cls=>({cls,fee:0,solo:!merchants[cls].escort}))
/* Evacuation, Magazine 4 p.8-12 and Warp Storm p.19: 200 points of transports, ten or more,
   three of a type at most except the 10 point normal transport. */
const tarask={...stock,title:'Tarask Merchantman',speed:20,transport:1,weapons:[{...broad(1,30),mount:'dorsal'}]}
export const evacuees={transport:10,armed500:20,tarask:20,clip500:30,forgeTender:30,decoy502:60,escort501:60}
export const evacuationRules={budget:200,least:10,most:3}
export const evacuationMixes=[
 ['Two Q-ships, eight transports',{decoy502:2,transport:8}],
 ['Clipper, Q-ship, two Galaxies, tender, five transports',{clip500:1,decoy502:1,armed500:2,forgeTender:1,transport:5}],
 ['Three clippers, three Galaxies, one Tarask, three transports',{clip500:3,armed500:3,tarask:1,transport:3}],
 ['Escort carrier, Q-ship, eight transports',{escort501:1,decoy502:1,transport:8}],
 ['Twenty transports',{transport:20}]]
const evacCount=mix=>Object.values(mix).reduce((n,v)=>n+v,0)
export const evacCost=mix=>Object.entries(mix).reduce((n,[k,v])=>n+evacuees[k]*v,0)
export const evacLegal=mix=>evacCount(mix)>=evacuationRules.least&&evacCost(mix)<=evacuationRules.budget&&
 Object.entries(mix).every(([k,v])=>k==='transport'||v<=evacuationRules.most)
export const evacManifest=mix=>Object.entries(mix).flatMap(([cls,n])=>Array.from({length:n},()=>({cls,value:evacuees[cls],fee:0,solo:true})))
/* What a merchant may be added or swapped in for a normal transport, keeping the convoy legal. */
export function evacOptions(mix){
 const out=[]
 for(const cls of Object.keys(evacuees)){
  const added={...mix,[cls]:(mix[cls]||0)+1}
  if(evacLegal(added)){out.push({cls,mix:added});continue}
  if(cls==='transport'||!mix.transport)continue
  const swapped={...added,transport:mix.transport-1}
  if(evacLegal(swapped))out.push({cls,mix:swapped,swap:true})
 }
 return out
}
/* The D6 table: what a roll may buy from one fleet list. 1 and 2 are attack craft. */
const raidLimit={3:100,4:150,5:200,6:210}
export function raidOptions(roll,ships,classes,points){
 const limit=raidLimit[roll],known=ships.filter(k=>points[k]>0&&points[k]<=limit)
 if(roll===6)return known.filter(k=>['cr','hc','bc'].includes(classes[k].kind)).map(k=>[k])
 return known.filter(k=>classes[k].escort&&points[k]*2<=limit).map(k=>Array(Math.min(6,Math.floor(limit/points[k]))).fill(k))
}
export const evacuationEscorts=[[['lunar'],Array(4).fill('cobra')],[['gothic'],Array(4).fill('cobra')],[['dauntless'],['dauntless'],['cobra','cobra']],
 [Array(4).fill('sword'),Array(4).fill('sword')]]
export const freight500={tarask,forgeTender,fuelTanker,starLiner,...merchants,decoy502:{...stock,title:'Q-Ship',transport:1,noCredit501:true,shields:2,turrets:2,weapons:[broad(3,30),{name:'Lance',arc:'front',range:30,lance:1}]},escort501:{...stock,title:'Escort Carrier',transport:1,noCredit501:true,hp:2,turrets:2,weapons:[{...broad(2,15),mount:'dorsal'},{name:'Launch bays',mount:'bays',bays:2,arc:'front',decks45:{port:1,starboard:1},loaded:true}]},clip500:{...stock,title:'Fast Clipper',speed:20,weapons:[]},armed500:{...stock,title:'Armed Freighter',weapons:[broad(3,30)]},bulk500:{...stock,escort:false,title:'Heavy Transport',transport:2,kind:'cv',hp:6,pivot:10,shields:2,turrets:2,weapons:[...['left','right'].map(arc=>({name:'Side batteries',fp:3,range:15,arc})),{...broad(2,15),mount:'dorsal'}]}}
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

// Warp Rift 38, Commerce Raiders. Only cargo-bearing swaps. Keep the
// squadron's purchased hulls distinct from similarly named fleet auxiliaries.
export async function commerceManifest(limit,spent,prices,choose){
 let remaining=Math.ceil(limit/100),left=Math.max(0,limit-(spent??limit))
 const cargo=[]
 const options=[['Heavy transport',2,['bulk500']],['Two fast clippers',1,['clip500','clip500']],['Clipper + armed freighter',1,['clip500','armed500']],['Two armed freighters',1,['armed500','armed500']]]
 while(choose&&remaining){
  const available=options.filter(([,holds,types])=>holds<=remaining&&types.reduce((p,k)=>p+prices[k],0)<=left)
  if(!available.length)break
  let index=0
  for(;;){
   const [name,holds,types]=available[index],fee=types.reduce((p,k)=>p+prices[k],0)
   const result=await choose({title:'Convoy · '+left+' pts left',body:name+' · replaces '+holds+' of '+remaining,yes:'BUY '+fee,no:'KEEP STANDARD',...(available.length>1?{alt:'NEXT'}:{})})
   if(result==='alt'){index=(index+1)%available.length;continue}
   if(result!==true){choose=null;break}
   for(const cls of types)cargo.push({cls,fee:prices[cls]})
   remaining-=holds;left-=fee;break
  }
 }
 while(remaining-->0)cargo.push({cls:'transport',fee:0})
 return cargo
}

// Commerce Raiders: optional armed decoys are extra ships, never cargo replacements.
export async function commerceDecoys(limit,force,team,freightFee,price,choose,muster){
 let left=limit-(force.total294??limit)-freightFee,count=0
 while(choose&&price>0&&left>=price){
  const buy=await choose({title:'Convoy · '+left+' pts left',body:'Q-ship · no cargo',yes:'BUY '+price,no:'DONE'})
  if(buy!==true)break
  const name='Merchant '+(++count)
  muster(force,team,{name,missionRole:'commerceDecoy',ships:[['decoy502',name]]})
  left-=price
 }
 return count*price
}

// XR Support Assets, Who may use them. This is the generic pool only.
export function commerceSupport(list){
 return !!list&&!['necrons','tyranids','eldar','darkeldar'].includes(list.fac)
}
