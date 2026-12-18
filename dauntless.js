import {material} from 'lib/mesh'
import {patrol1373} from './patrol1373.js'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material(),detailRange=[.25,1]
export function mesh(m,lod){light235(m,lod,false)}
export function light235(m,lod,fish){patrol1373(m,lod,fish?'fish':'dauntless')}
