import {mesh as ring} from './yards.js'
export {shader,attributes} from './yards.js'
export const schema='bool',local=true
export function mesh(m,lod){ring(m,lod,{yards:3})}
