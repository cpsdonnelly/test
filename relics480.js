// XR03:55–64. These are Marine profiles, not refits of the Navy originals.
const top=(fp,bomb=false)=>({name:bomb?'Dorsal bombardment cannon':'Dorsal macrobatteries',mount:'dorsal',range:bomb?30:60,arcs:['left','front','right'],fp,bomb})
const side=(fp,bomb=true,range=30,lance=0)=>['left','right'].flatMap(arc=>[{name:bomb?'Bombardment cannon':'Macrobatteries',arc,fp,bomb,range},...lance?[{name:'Lances',arc,lance,range}]:[]]);
const fish={name:'Prow torpedoes',arc:'front',mount:'prow',speed:30,torp:9,loaded:true};
const deck=(n,prow=0)=>({name:n===8?'Assault boats':'Thunderhawks',arc:'front',mount:'bays',loaded:true,bays:n,decks45:{port:(n-prow)/2,starboard:(n-prow)/2,prow}})
const hull=(name,weapons,speed=20)=>({title:name+' Battle Barge',venerable480:true,kind:'bb',large:true,ponderous:true,hp:12,speed,pivot:15,turn:45,armor:6,armorFront:6,shields:4,turrets:4,weapons});
export const relics480={
 va480:hull('Emperor',[...side(4),deck(8),top(5),{...top(5),mount:'prow',name:'Prow macrobatteries'}]),
 vb480:hull('Apocalypse',[...side(12),top(9),{name:'Nova cannon',nova:true,arc:'front',min:30,range:150}]),
 vc480:hull('Oberon',[...side(6,false,60,2),top(8,true),deck(3,1)]),
 vd480:hull('Desecrator',[...side(8),top(9),fish,deck(2)]),
 ve480:hull('Retribution',[...side(10),{name:'Dorsal lances',mount:'dorsal',arcs:['left','front','right'],range:60,lance:3},fish]),
 vf480:hull('Relictor',[...side(12,false,30,2),top(8,true),fish],25)
}
