import {forge2534} from './scrap2534.js'
import {material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,detailRange=[.25,1],shader=material()
export function mesh(m,lod){forge2534(m,lod,'killkroozer')}
