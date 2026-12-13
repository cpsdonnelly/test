function line(title,speed,armorFront,turrets,weapons){return {title:title+'-class Battleship',kind:'bb',hp:12,large:true,ponderous:true,pivot:15,shields:4,speed,armorFront,armor:5,turrets,weapons}}
function sides(range,p,l=false){return ['left','right'].map(arc=>({name:(arc==='left'?'Port ':'Starboard ')+(l?'lances':'macrobatteries'),arc,range,...(l?{lance:p}:{fp:p})}))}
function top(p,l=false,mount='dorsal'){return {name:(mount==='prow'?'Prow ':'Dorsal ')+(l?'lances':'macrobatteries'),mount,range:60,arcs:['left','front','right'],...(l?{lance:p}:{fp:p})}}
const deck=bays=>({name:'Launch bays S'+bays,bays,mount:'bays',arc:'left',loaded:true})
export const capitals85={
 emperor:line('Emperor',15,5,5,[...sides(60,6),top(5),top(5,false,'prow'),deck(8)]),
 oberon:line('Oberon',15,5,5,[...sides(60,6),...sides(60,2,true),top(5),top(5,false,'prow'),deck(4)]),
 retribution:line('Retribution',20,6,4,[...sides(45,18),top(3,true),{name:'Prow torpedoes',arc:'front',torp:9,speed:30,loaded:true}]),
 apocalypse:line('Apocalypse',15,6,4,[...sides(60,6,true),top(9),{name:'Prow nova cannon',arc:'front',nova:true,min:30,range:150}]),
 despoiler:line('Despoiler',20,5,4,[...sides(60,10),top(3,true),deck(8)])}
