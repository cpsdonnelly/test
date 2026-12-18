import {brood2531} from './brood2531.js'
import {broods253} from './fittings253.js'
export {attributes} from 'lib/mesh'
export {shader} from './brood2531.js'
export const schema={kind:'u8',genes:'u32'},local=true,detailRange=[.25,1]
export function mesh(m,lod,t){brood2531(m,lod,broods253[t.broodFit253.kind],t.broodFit253.genes)}
