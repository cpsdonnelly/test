import {holding921} from './draftTally.js'
export {holding921} from './draftTally.js'
import {trail} from './draftPlay.js'
// Invasion, Retrieval 90021. Draft placement uses the published-in-game sketch.
export function seedRelic(g,map,roll){
 if(g.relicWrecks)return
 const pool=[1,2,3,4,5,6];g.relicNumber=roll()
 g.relicWrecks=map.map(line=>{const [,x,z]=line.split(' ');let n;do{n=roll()}while(n>pool.length);return {x:x/10-9,z:z/10-6,id:pool.splice(n-1,1)[0],seen:false}})
}
export function search921(g,s,p){
 if(s.dead||s.hp<=0||s.low||holding921(g))return ''
 const wreck=g.relicEdge22||g.ships.find(q=>q.relic921)
 let text=''
 for(const q of wreck?[wreck]:g.relicWrecks||[]){
 if(!wreck&&q.seen||!(p&&trail(p,q,.5))&&Math.hypot(s.x-q.x,s.z-q.z)>.500001)continue
 if(wreck||q.id===g.relicNumber){if(wreck){q.relic921=false;g.relicEdge22=null;}else q.seen=true;s.relic921=true;return 'ARTEFACT RECOVERED'}
 q.seen=true;text='EMPTY · '+q.id
 }
 return text
}
export const carriesRelic=s=>!!s.relic921
export function pass921(from,to){if(!from.relic921||to.dead||to.hp<=0)return false;from.relic921=false;to.relic921=true;return true}
export function options921(g,s,key){const h=holding921(g);if(!h||s.team!==h.team||g.relicTransfer===key||s.dead||s.off||s.low)return []
 return (s===h?g.ships:[h]).filter(q=>q!==s&&q.team===s.team&&!q.dead&&q.hp>0&&!q.off&&!q.low&&Math.hypot(q.x-s.x,q.z-s.z)<=.500001).map(q=>q===h?s:q)}
export function seek921(g,s,x,z){const h=g.relicEdge22||g.ships.find(q=>q.relic921);if(h===s)return 0
 const goals=h?[h]:(g.relicWrecks||[]).filter(q=>!q.seen);if(!goals.length)return 0
 const d=Math.min(...goals.map(q=>Math.hypot(x-q.x,z-q.z)));return -22*d+(d<=.5?110:0)}
export function legalWreck(list,x,z,gap=2){return Math.abs(x)<=9-gap&&Math.abs(z)<=6-gap&&list.every(t=>Math.hypot(t.x-x,t.z-z)>=gap)}
export function blindSpot(list,random=Math.random,gap=2){
 for(let i=0;i<50;i++){const x=(random()*2-1)*(9-gap),z=(random()*2-1)*(6-gap);if(legalWreck(list,x,z,gap))return [x,z]}
 for(let x=gap-9;x<=9-gap;x+=.25)for(let z=gap-6;z<=6-gap;z+=.25)if(legalWreck(list,x,z,gap))return [x,z]
}
export function dropRelic22(g,s,p){
 // Animated movement already wrote the endpoint to s. Walk forward from the first stem.
 let [x,z]=p.pts?.[0]||[s.x,s.z]
 for(const [a,b] of [...(p.pts?.slice(1)||[]),[p.x,p.z]]){
  const dx=a-x,dz=b-z
  const u=Math.min(dx?((dx>0?9:-9)-x)/dx:Infinity,dz?((dz>0?6:-6)-z)/dz:Infinity)
  if(u>=0&&u<=1){x+=dx*u;z+=dz*u;break}
  x=a;z=b
 }
 g.relicEdge22={x,z};s.relic921=false
}
