// Tournament pack originals, not Advanced. Caller supplies rolls, contact events and ordinary VP.
export function tournament617(r){
 if(!r.tournament)return {}
 const need=b=>{if(!b)throw Error(r.id+' invalid tournament input')},die=(v,n=6)=>{need(Number.isInteger(v)&&v>0&&v<=n);return v},kind=r.sheet,t=r.tournament
 need(r.reviewOnly&&[197,198,199,200,201].includes(kind))
 const live=s=>!s.dead&&!s.off&&!s.hulk
 function secondary(roll,x){
  const key=t.secondary.length===1?t.secondary[0]:t.secondary[Math.floor((die(roll)-1)/2)]
  const rank=(a,b)=>a?'full':b?'partial':'failed'
  switch(key){
   case 'rift':return rank(x.through,x.lost)
   case 'planet':return rank(x.eligible>0&&x.enemy===0,x.eligible>x.enemy)
   case 'protect':if(x.bridgeSmashed)return 'failed'
   case 'flag':return x.flag.dead?'failed':rank(!x.flag.crippled&&!x.flag.off,true)
   case 'headhunt':return x.ldLoss!=null?rank(x.ldLoss>=4,x.ldLoss>=2):rank(x.enemyFlags.some(f=>f.dead),x.enemyFlags.some(f=>f.crippled||f.forcedOff))
   case 'escort':return x.total?rank(x.removed===x.total,2*x.removed>=x.total):'reroll'
   case 'break':{const n=4*x.battleships+2*x.cruisers+x.escortGroups.reduce((a,b)=>a+Math.floor(b/3),0);return rank(n>=4,n>=2)}
   case 'auxiliary':need(typeof x.survived==='boolean'&&typeof x.firstBlood==='boolean');return +x.survived + +x.firstBlood
   case 'wrecks':return Math.min(3,x.claimed)+Number(!!x.auxClaim)
  }
 }
 function gravity(edge,turn,dice,ships){need(kind===198&&['left','right'].includes(edge)&&turn>=1&&turn<=8&&dice.length===turn)
  const dx=dice.reduce((a,b)=>a+die(b),0)*(edge==='left'?-1:1)
  return ships.map(s=>{if(!live(s))return s;const x=s.x+dx;return x<0||x>180?{...s,x,dead:true,hole:true,enemyVP:s.points/2}:{...s,x}})
 }
 function reserves(){need(kind===199);let first;const used={a:[],d:[]}
  return (side,turn,det,roll)=>{const u=used[side];need(u&&turn===u.length+1&&!u.includes(die(det,3)));const i=die(roll)-1
   if(turn===1&&first===i)return 'reroll';if(turn===1)first=i;u.push(det)
   const col=i%3,row=Math.floor(i/3),edges=[row?'bottom':'top'];if(col!==1)edges.push(col?'right':'left')
   return {x:col*60,y:row*60,width:60,height:60,edges:turn===1?[]:edges}}
 }
 function rocks(origins,d3,rolls){need(kind===200&&origins.length===11&&rolls.length===die(d3,3));return rolls.map(([a,b])=>{const y=origins[die(a)+die(b)-2];need(y>=0&&y<=120);return {x:0,y,heading:0}})}
 function impact(o,d){need(kind===200)
  const test=a=>die(a[0])+die(a[1])<=o.ld
  switch(o.type){case 'ship':return {hits:test(d.test)||o.escort&&d.retry&&test(d.retry)?0:die(d.hits)}
   case 'ordnance':return {remove:die(d.roll)===6}
   case 'planet':return {blast:o.point,removeRock:true}
   case 'field':need(d.headings.length===die(d.count,3));return {spawn:d.headings.map(heading=>({...o.exit,heading}))}
   case 'gas':return {};default:throw Error('unknown contact')}
 }
 function wrecks(radius,angle){need(kind===201&&radius>0&&radius+10<=60&&Number.isFinite(angle));const pieces=Array.from({length:7},(_,i)=>{const a=angle+i*Math.PI*2/7;return {token:i+1,x:90+Math.cos(a)*(radius+10),y:60+Math.sin(a)*(radius+10)}})
  return {pieces,salvage(token,s,contact,d6,cat){const w=pieces[token-1];need(w&&!w.claim&&!w.destroyed&&!w.pending&&contact&&live(s)&&['a','d'].includes(s.side));if(die(d6)===1){w.pending=die(cat[0])+die(cat[1]);return {catastrophe:w.pending}}
   w.claim=s.side;w.aux=!!s.aux;return {vp:200,token}},damage(token,effect){const w=pieces[token-1];need(w&&!w.destroyed&&effect);delete w.pending;w.effect=effect;if(effect.destroyed)w.destroyed=true}}
 }
 return {pack:{secondary,gravity,reserves,rocks,impact,wrecks,riftSetup:distance=>kind===197&&distance>=50,riftVP:(s,distance)=>kind===197&&live(s)&&!s.crippled&&distance<=20?s.points:0}}
}
