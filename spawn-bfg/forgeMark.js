// Gear, skull and augmetic eye. x,y in the seal plane, z towards the observer.
export function mark(g){
 const bone=[.91,.039,85],brass=[.76,.112,74],black=[.19,.02,265],iron=[.52,.035,247],red=[.61,.185,30]
 function slab(c,ring,z,t){
  g.color(...c)
  for(let i=0;i<ring.length;i++){
   const a=ring[i],b=ring[(i+1)%ring.length]
   g.quad([...a,z],[...b,z],[...b,t],[...a,t]);if(i>0&&i+1<ring.length)g.tri([...ring[0],t],[...a,t],[...b,t])
  }
 }
 function disc(c,x,y,z,r,d,n=28){slab(c,Array.from({length:n},(_,i)=>[x+r*Math.cos(2*Math.PI*i/n),y+r*Math.sin(2*Math.PI*i/n)]),z,z+d)}
 disc(black,0,0,-.42,.98,.46);disc(brass,0,0,.035,.962,.068);disc(black,0,0,.1,.87,.05)
 for(let i=0;i<14;i++){
  const v=(a,r)=>[r*Math.sin((i+a)*Math.PI/7),r*Math.cos((i+a)*Math.PI/7)]
  const c=i<7?bone:iron
  slab(c,[v(0,.59),v(0,.76),v(1,.76),v(1,.59)],.145,.21);slab(c,[v(.21,.73),v(.24,1),v(.76,1),v(.79,.73)],.15,.21)
 }
 slab(bone,[[-.4,.05],[-.36,.31],[-.18,.47],[.18,.47],[.36,.31],[.4,.05],[.24,-.18],[-.24,-.18]],.15,.255)
 slab(bone,[[-.21,-.15],[.21,-.15],[.19,-.4],[-.19,-.4]],.15,.253)
 for(const x of [-.19,.19])disc(black,x,.06,.25,.146,.03,12)
 disc(red,.19,.06,.28,.094,.026,10)
 slab(black,[[0,-.025],[-.076,-.21],[.076,-.21]],.25,.273)
 for(const x of [-.1,0,.1])slab(black,[[x-.022,-.4],[x+.022,-.4],[x+.022,-.27],[x-.022,-.27]],.25,.27)
}
