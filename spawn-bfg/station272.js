// XR 01:76–104, 03:122–144, 18:7–34. Index 0 forward, clockwise in x/z.
export function station272(marine,rotation,ld){
 return {marine,rotation:Math.sign(rotation),yaw:0,ld:marine?10:ld,rerolls:marine?0:1,blasts:[],basilica:true,q:Array.from({length:4},()=>({hp:12,orders:[],faults:{}}))}
}
export function turn272(f){f.yaw+=f.rotation*Math.PI/4}
export function sector272(f,dx,dz){return (Math.floor((Math.atan2(dx,-dz)-f.yaw)*2/Math.PI+.5)%4+4)%4}
export function profile272(f,i,docked=0){const s=f.q[i],c=s.faults,live=s.hp>0,fit=s.hp>6,half=v=>Math.ceil(v/2),n=v=>!live?0:fit?v:half(v),side=k=>Number(f.q[(k+4)%4].hp>6)
 const adjacent=f.blasts.filter(b=>sector272(f,b.x,b.z)!==(i+2)%4).length
 return {field:!live,teleport:fit,shield:c.collapse?0:Math.max(0,n(c.reactor?2:4)-adjacent),turrets:n(c.reactor?2:4),mass:live?Math.min(3,side(i+1)+side(i-1)+(f.rotation?0:docked)):0,bays:c.bay?0:n(f.marine?3:4),lance:c.lance?0:n(f.marine?3:5),battery:n((f.marine?18:12)/(c.gun?2:1))}
}
export function damage272(f,i,hits,crit,roll){
 const s=f.q[i];if(!s.hp)return
 const lose=(q,n)=>q.hp=Math.max(0,q.hp-n);lose(s,hits)
 while(crit){const k=[null,null,'lance','lance','gun','bay','reactor','fire',null,null,'collapse'][crit];if(k)s.faults[k]=(s.faults[k]||0)+1
 if(crit===6)lose(s,1);if(crit===8)lose(s,Math.ceil(roll()/2));if(crit===9)f.ld=Math.max(0,f.ld-2)
 if(crit===11||crit===12){const n=crit===11?Math.ceil(roll()/2):roll();if(crit===11)f.basilica=false;for(const q of f.q)lose(q,n)}
 crit=crit===12&&f.q.some(q=>q.hp)?roll()+roll():0
 }
 if(f.q.every(q=>!q.hp)&&!f.wreck){f.basilica=false;const d=roll();f.wreck=d<=2?'wreck':d===3?'collapse':d===6?'implosion':'meltdown';return f.wreck}
}
// XR08:197–212, XR09:298–313. Keep temporary circuit penalties separate from permanent loss.
export function spire272(dark){return {dark,hp:10,faults:Array(11).fill(0),commanderLost:false}}
export function strike272(s,k,d6){if(!s.hp)return;if(k<=10)s.faults[k]++;if(k===9&&s.dark)s.commanderLost=true;s.hp=Math.max(0,s.hp-(k===12?d6():k===11?Math.ceil(d6()/2):Number(k===7||k===9)))}
export function repair272(s,k){if(k>=2&&k<=8&&s.faults[k])s.faults[k]--}
export function spireProfile272(s){const c=s.faults,n=v=>s.hp?Math.ceil(v/2**(Number(!!c[6])+Number(s.hp<=5))):0
 return {ld:Math.max(0,8-c[2]-3*c[9]),field:!c[10],polarized:!c[8],drift:c[8]?5:0,battery:c[3]?0:n(12),lance:c[4]?0:n(3),bay:c[5]?0:n(4),impaler:s.dark&&!c[5]?n(2):0,torp:s.dark&&!c[5]?n(4):0}}
// XR 00:931 and 18:7–34. Keep player repair priorities; no repairs across quadrants.
export function control282(f,i,priorities,roll){
 const q=f.q[i],c=q.faults;if(!q.hp)return
 const contact=f.blasts.some(b=>sector272(f,b.x,b.z)!==(i+2)%4)
 const dice=Math.ceil(q.hp/(contact?2:1)),fixed=[]
 for(let n=0;n<dice;n++)if(roll()===6){const k=priorities.find(x=>['fire','gun','reactor','lance','bay'].includes(x)&&c[x]);if(!k)break;c[k]--;fixed.push(k)}
 const wreck=c.fire?damage272(f,i,c.fire,0,roll):null
 return {dice,fixed,wreck}
}
export function dock282(f,turns,braced){return {bonus:f.rotation?0:4,reload:!f.rotation&&!braced&&turns>=2&&turns%2===0}}
export function catastrophe282(f,roll){
 if(!f.wreck)return null
 if(f.event)return f.event
 const d=n=>Array.from({length:n},roll).reduce((a,b)=>a+b,0)
 return f.event=f.wreck==='wreck'?{block:true,rocks:true}:f.wreck==='collapse'?{rocks:true,diameter:15}:f.wreck==='meltdown'?{range:d(4),shots:8,clear:true,flare:true,markers:d(2)}:{range:d(4),shots:4,rift:true,pull:15}
}
export function strain282(s,roll){if(s.hp&&s.faults[7]&&roll()===1)s.hp--;return s.hp}
