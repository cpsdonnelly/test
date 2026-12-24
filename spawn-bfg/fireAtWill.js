/* Auto Fire at Will: which guns fire next, and at what. Pure: the battle hands over the shots each gun has. */
// options: [{m,w,t,d}] for every loaded gun and every enemy it bears on, d in cm.
// Each gun wants its own closest enemy, so target priority needs no test. The closest shot of all goes first,
// joined by every gun whose closest enemy is that ship or a squadron-mate it also bears on.
export function closestVolley(options){
 const best=new Map()
 for(const o of options){const b=best.get(o.w);if(!b||o.d<b.d)best.set(o.w,o)}
 let lead=null
 for(const o of best.values())if(!lead||o.d<lead.d)lead=o
 if(!lead)return null
 const {t}=lead
 const joins=o=>o.t===t&&(best.get(o.w).t===t||best.get(o.w).t.unit===t.unit)
 return {t,shots:options.filter(joins).map(({m,w})=>({m,w}))}
}
