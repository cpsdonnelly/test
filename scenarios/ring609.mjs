// Tactica Voidis p75. Offline only. A failed draw leaves the prior three-roll ledger untouched.
export function ring609(r){
 if(r.code!=='50116'||!r.reviewOnly)throw Error('wrong sheet')
 function die(x,n=6){if(!Number.isInteger(x)||x<1||x>n)throw Error('die');return x}
 const markers=r.map.filter(s=>s.startsWith('o ')).map(s=>s.split(' ').slice(1,3).map(Number))
 let draws=0,counts={};const cap=r.defence.maximum
 function draw(a,b,n,types=[]){if(draws>=3)throw Error('complete');die(a);die(b);const next={...counts},add=k=>next[k]=(next[k]||0)+1
 if(a<=3){if(b<=3){for(let i=0;i<die(n,3);i++)add(r.defence.platforms[die(types[i],3)-1])}else{if(b>=5)add('monitor');if(b!==5)for(let i=0;i<die(n,3);i++)add('fireship')}}else add(r.defence.high[b-1]);if(Object.keys(cap).some(k=>next[k]>cap[k]))return {reroll:true};counts=next;draws++;return {draws,counts:{...counts}}}
 return {draw,central:n=>die(n)<=4?'dock':'station',entry:n=>markers[die(n)-1].slice(),legal:(x,y,nearestCm)=>x>=0&&x<=180&&y>=0&&y<=120&&(nearestCm===null||nearestCm>=0&&nearestCm<=15),winner:(dead,withdrawn,completed)=>dead?'a':withdrawn||completed>=6?'d':null}
}
