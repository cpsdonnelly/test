/* Going back in the solo menus: Battle, Fleets, Battlefield. Back moves one step and keeps the choices. */
export const turnNames=['Standard','Dice Bag','Initiative','Adjusted Dice Bag']
const kept=['auto','hard193','homeMode204','agreed','pointsKey','pointStride','pts747','watch225','filters679','holds517']
/* A campaign battle goes back to its sector map, then to the Campaigns page. The editor has its own door. */
export function backStep(g){
 const campaign=(g.campaignList||g.service||g.sectorSlot)&&!g.scriptedOrder&&!g.edit109
 if(campaign&&g.phase==='build')return 'campaigns'
 if(campaign&&(g.phase==='terrain'||g.phase==='deploy'))return 'sector'
 if(g.phase==='build'&&!g.edit109&&!g.sectorSlot&&!g.campaignList&&!g.scriptedOrder)return 'battle'
 if((g.phase==='terrain'||g.phase==='deploy')&&!g.sectorSlot&&!g.service&&!g.scriptedOrder&&!g.custom823)return 'fleets'
 return ''
}
export function backLabel(g){return g.phase==='scenario'||g.phase!=='deploy'&&backStep(g)?'◂ BACK':'EXIT'}
export function keepChoices(g,scenario,attacker,limit){
 const choices={scen:scenario,atk:attacker,limit112:limit}
 for(const key of kept)if(g[key]!=null)choices[key]=g[key]
 return choices
}
