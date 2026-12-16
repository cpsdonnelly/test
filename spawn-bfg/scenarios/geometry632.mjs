import {scan643} from './scan643.mjs'
export function geometry632(n){
 if(n===1)return {entry(side,turn,x,y){return side==='a'?turn===1&&x===0:x===180||turn>1&&(y===0||y===120)&&x>=180-30*(turn-1)},zone:d=>d<3?'primary':'outer'}
 if(n===4)return {formation(units,roll){return [0,1,2].every(i=>units.some(u=>u.sector===i&&(u.capital||u.squadron)))&&units.every(u=>u.direction===(roll<=3?'right':'left'))}}
 if(n===8)return {opposite:{A:'D',B:'C',C:'B',D:'A'},arrivals(turn,reserve,delayed,rolls){if(turn!==3)return [];return reserve.filter(g=>g.id!==delayed).map(g=>{const edge=[null,'left','top','top','bottom','bottom','right'][rolls[g.id]];if(!edge)throw Error('roll per division');return {...g,edge}})}}
 if(n===118||n===123)return {recon:scan643(),scan:(target,dist)=>dist<=(target.alert?45:30)?target.points*.25:0}
 return {}
}
