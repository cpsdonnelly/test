// XR12:82–90, Tau allies
const both=(fp,n)=>['left','right'].flatMap(arc=>[{name:'Macrobatteries',arc,fp,range:30},...(n?[{name:'Lances',arc,lance:n,range:60}]:[])])
const fore=fp=>({name:'Prow batteries',arc:'front',fp,range:45})
const beam={name:'Cutting beam',arc:'front',range:15,lance:1,beam499:true}
const tubes=(torp,dual74=false)=>({name:'Dorsal torpedoes',allround:true,arcs:['front','left','right','rear'],mount:'dorsal',range:30,torp,loaded:true,dual74})
const deck=bays=>({name:'Dorsal bays',arc:'front',mount:'dorsal',bays,loaded:true,dual74:bays===2})
function ship(title,hp,shields,turrets,premium499,weapons){const large=hp===10;return {title:title+' Commerce Vessel',large,fac:'demiurg',demi499:true,hp,speed:large?15:20,pivot:large?15:10,turn:45,shields,turrets,armorFront:6,armor:5,ldFix:large?10:9,ponderous:true,premium499,weapons}}
export const commerce499={strong499:ship('Stronghold',10,4,4,400,[...both(12,3),fore(14),beam,tubes(6),deck(3)]),bast499:ship('Bastion',8,2,2,300,[...both(6,2),fore(8),deck(2),tubes(4,true)]),cit499:ship('Citadel',6,2,3,200,[...both(6,0),fore(8),beam,tubes(4)])}
export function charge499(s,count){s.caught499=count;const w=s.weapons.find(q=>q.beam499);if(w){w.range=count>=2?30:15;w.lance=Math.min(8,1+count)}}
