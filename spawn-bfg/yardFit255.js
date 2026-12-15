import {forge2534} from './scrap2534.js'
import {warrant} from './warrant2535.js'
import {yards257,options255,decode255} from './fittings253.js'
export {attributes} from 'lib/mesh'
import {material} from 'lib/mesh'
export const schema={kind:'u8',fit:'u32'},local=true,detailRange=[.25,1],shader=material()
export function mesh(m,lod,t){const i=t.yardFit255.kind,k=yards257[i],f=t.yardFit255.fit
 if(i<3||i>=9)forge2534(m,lod,k,options255[f&7],f);else warrant(m,lod,k.slice(2),decode255(f))}
