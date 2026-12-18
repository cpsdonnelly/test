import {base672} from './base672.mjs'
// References without independent geometry inherit only the named plate. Never treat a sector as a deployment zone.
export const parents659={36:{choice:'rolled raid'},64:{choice:'planetary assault'},208:{campaign:true},209:{choice:'marine variant'},210:{legs:[124,125,127,129]},211:{legs:[123,126,128]},123:{parent:118},126:{parent:30},128:{choice:'agreed raid'}}
export function references659(deck,r){const base=base672(r);if(base)return base;const ref=parents659[r.sheet];if(!ref)return [deck.atlas(r)];const sheets=ref.legs??(ref.parent?[ref.parent]:[]);return sheets.length?sheets.flatMap(sheet=>references659(deck,[...deck.ids.values()].find(v=>v.sheet===sheet))):[deck.atlas(r)]}
