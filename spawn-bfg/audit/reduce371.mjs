// Keep registered fits, first try only trimming an escort, then whole units.
export function reduce(a,g,b,R){
 const [mine,theirs]=a.briefing375(R,b,null,g.atk).cuts,cap=a.LIMIT_(0)-mine
 const f=g.build.lists[1];if(theirs&&a.buildPts(f)>a.LIMIT_(1)-theirs)g.build.lists[1]=a.muster91(f.list,theirs)??f
 if(a.buildPts(b)<=cap&&!a.buildWhy(b))return
 let best=null,pts=-1;a.bind27(b)
 const probe=q=>{q.adm=null;a.fixAdm(q);let p=a.buildPts(q);if(p<=cap&&p>pts&&!a.buildWhy(q)){pts=p;best=structuredClone(q)}}
 for(let j=0;j<b.units.length;j++){const q=structuredClone(b),u=q.units[j];if(a.isEsc(u.ships[0]))while(u.ships.length>1){a.trim27(q,j);probe(q)}}
 if(b.units.length<15)for(let mask=1;mask<2**b.units.length;mask++){const q=structuredClone(b);q.units=q.units.filter((u,j)=>mask>>j&1);probe(q)}
 if(best){console.log('REDUCE',b.list,pts,cap);Object.assign(b,best)}
}
