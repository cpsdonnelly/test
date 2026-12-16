// BBGM Raiders. Supply actual dice; caller chooses the two Eldar squadrons. No random replacements.
export function manifest(table,column,rolls=[]){
 const die=x=>{if(!Number.isInteger(x)||x<1||x>6)throw Error('expected D6');return x}
 const ships=[]
 function add(kind){const capacity=table.real[kind],manifest=table.disguise[kind]??capacity;if(!manifest)throw Error('bad cargo');ships.push({id:'t'+ships.length,side:'d',type:'transport',kind,capacity,manifest,ld:kind==='eldar'?7:6})}
 if(column==='eldar')for(let i=0;i<table.eldar;i++)add('eldar')
 else{
  if(rolls.length!==table.rolls)throw Error('three independent draws')
  for(const r of rolls){const n=die(r.pick),j=n<=2?0:n<=4?1:n-3
   if(column==='tau'||column==='ork'){
    const large=n>=(column==='tau'?5:6);for(let i=0;i<(large?1:3);i++)add(table[column][+large])
   }else if(column==='standard'){
    if(die(r.group)<=4)for(const k of table.escort[j])add(k)
    else{const k=table.capital[j];add(k!=='high'&&die(r.decoy)>=table.decoyOn?'decoy':k)}
   }else throw Error('unknown table')
  }
 }
 return ships
}
