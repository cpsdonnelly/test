// D/E original rules, separate from XR variants. Review table in printed cm.
const need=v=>{if(!v)throw Error('missing scenario input')}
const best=(a,d,margin=0)=>Math.abs(a-d)<=margin?'draw':a>d?'a':'d'
export function convoy620(r){
 switch(r.mode){
 case 'commerce':return {
  capacity:pts=>Math.ceil(pts/100),
  entry:(side,turn,x,y)=>side==='d'?turn===2&&x===0:turn===1&&x===180||(y===0||y===120)&&turn>=1&&x>=180-30*turn,
  outcome({cargo,drivenOff,defenceVP}){let a=0,d=defenceVP;need(Number.isFinite(d));for(const s of cargo){const vp=100+(s.upgrade||0);if(s.dead)a+=vp;else if((s.exit==='right'&&s.y>=30&&s.y<=90)||(!s.exit&&!s.off&&drivenOff))d+=vp}return {a,d,winner:best(a,d)}}}
 case 'gauntlet':return {
  budget:n=>{need(Number.isInteger(n)&&n>=2);return Math.floor(n/2)*100},
  belt(objects,face,roll){need(['left','right'].includes(face)&&Number.isInteger(roll)&&roll>=1&&roll<=6);return {next:objects.map(o=>{if(o.off||o.dead)return o;const x=o.x+(face==='left'?20:-20);return {...o,x,off:x<0||x>180}}),addNonPlanet:roll===6?face:null}},
  outcome({cargo,running,turn,end}){if(!end&&!(running&&turn===10))return null;return cargo.filter(s=>!s.dead&&(running?!s.off&&!s.exit:s.exit==='left')).length>=r.required?'d':'a'}}
 case 'hunter':return {
  limits(pts,d6){need(Number.isInteger(d6)&&d6>0&&d6<=6);return {hunter:pts,raiders:pts/2,orbit:10*d6}},
  activate:(d,voluntary,onOrders)=>voluntary?(onOrders?2:1):d<=30,
  outcome({hunterVP,raiderVP,hunters,disengagedPoints}){const a=hunterVP+hunters.filter(s=>!s.dead&&!s.off&&s.overBase).reduce((p,s)=>p+s.points,0),d=raiderVP+.1*disengagedPoints;return {a,d,winner:best(a,d)}}}
 case 'variant':return {
  formations(a,d){return a!==d?{a,d}:a==='picket'?{a:'guard',d}:a==='stealth'?{a,d:'guard'}:{a,d}},
  decoys:n=>Math.floor(n/3),detect:(type,d,contact)=>type==='craft'?contact:d<=(type==='station'?50:30),
  first(a,d){const bonus=(s,t)=>['admiral','escorts','fastest'].filter(k=>s[k]>t[k]).length;const x=best(a.roll+bonus(a,d),d.roll+bonus(d,a));return x==='draw'?'reroll':x},
  outcome:({a,d,limit})=>best(a,d,r.margin*limit)}
 case 'hulks':return {separation:60,outcome:({lostA,lostD})=>lostA&&lostD?'draw':lostA?'d':lostD?'a':null}
 case 'race':case 'poi':return {outcome:({a,d,end,target})=>end||r.mode==='race'&&target>0&&Math.max(a,d)>=target?(a>=target&&d>=target&&r.mode==='race'?'draw':best(a,d)):null}
 default:return {}
 }
}
