// Evaluate game dice before shield subtraction: an average of two hits is not
// the same as zero chance of beating two shields. No RNG consumed by scoring.
export function addPool(p,n,chance,lock){
  const h=lock?chance*(2-chance):chance;
  for(let i=0;i<n;i++)for(let j=p.length;j>=0;j--)p[j]=(1-h)*(p[j]||0)+h*(p[j-1]||0);
}
export function valuePool(p,t,hp,shield,points){
  const credit=k=>k>=hp?1:hp>t.maxHp/2&&hp-k<=t.maxHp/2?.25:0;
  const keep=t.braced?.5:1;
  let v=0;
  for(let i=1;i<p.length;i++){
    const hull=Math.min(hp,Math.max(0,i-shield)*keep),k=Math.floor(hull);
    // Include progress outside the VP thresholds and shield stripping for the next battery.
    v+=p[i]*((credit(k)*(1-hull+k)+credit(k+1)*(hull-k)-credit(0))+(hull*.25+Math.min(i,shield)*.08)/t.maxHp);
  }
  return v*points;
}
// Pick a legal template centre, rating clustered bases, shields and scatter risk.
export function template(s,ships,aim,shields,outer,hole,cm){
  let best=null,score=0;
  for(const t of ships){
    if(t.team===s.team||t.off||t.dead||!!t.low!==!!s.low)continue;
    const point=[t.x,t.z], a=aim(s,point);
    if(a.why||Math.hypot(t.x-a.x,t.z-a.z)>outer+t.base)continue;
    const scatter=a.L<=45*cm?1:a.L<=60*cm?2:3;
    let value=0;
    for(const q of ships){
      if(q.dead||q.off||!!q.low!==!!s.low)continue;
      const d=Math.hypot(q.x-a.x,q.z-a.z)-q.base;
      if(q.team===s.team){if(d<outer+scatter*6*cm)value-=.4;continue;}
      if(d<outer)value+=(d<hole?3.5:1)*(q.braced?.5:1)/(1+.25*shields(q));
    }
    value/=1+.22*scatter;
    if(value>score){score=value;best=point;}
  }
  return best;
}
