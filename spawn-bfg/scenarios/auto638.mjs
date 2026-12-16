export {protocol656} from './protocol656.mjs'
// Materialise the source pack and rehearse the parent engagements, never enable drafts in the menu.
import {run637} from './finish637.mjs'
import {records626} from './records626.mjs'
export function plan638(id,choices={}){
 const deck=records626(),r=deck.ids.get(id)||deck.codes.get(id);if(!r||r.blocked&&![123,126,128].includes(r.sheet))throw Error(r?.blocked||'unknown scenario')
 const layout=choices.layout??r.map,setup=choices.setup||{},plan={table:r.table,...choices,layout,first:choices.first??(r.first==='a'?0:r.first==='d'?1:undefined)}
 if(r.sheet===34){plan.caps=[setup.limit,setup.limit];if(!(setup.limit>0&&setup.limit<=1500))throw Error('agree up to 1500')}
 if(r.sheet===4){if(![1,2,3,4,5,6].includes(setup.direction))throw Error('direction roll');plan.yaw=setup.direction<=3?-Math.PI/2:Math.PI/2}
 if(r.tournament){if(!r.limits.includes(setup.limit))throw Error('pack limit');plan.caps=[setup.limit,setup.limit]}
 if(!choices.native&&r.illustrationOnly&&!choices.layout&&!choices.confirmLayout)throw Error('confirm geometry')
 return {record:r,config:plan,run:seed=>run637(r.id,plan,seed)}
}
