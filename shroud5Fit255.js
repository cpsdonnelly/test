import {tomb255} from './necronYard255.js'
export {shader} from './necronYard255.js'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,detailRange=[.25,1]
export function mesh(m,lod){tomb255(m,lod,'shroud',5)}
