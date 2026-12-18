import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m,lod){build(m,g=>{for(let i=-1;i<=1;i++){const z=i*.28,r=i?.23:.31;g.color(.36,.07,149);g.sphere([0,0,z],[r,r,.21],lod?10:18);g.color(.71,.11,63);g.torus([0,0,z],[0,0,1],r,.023,20);for(let j=0;j<6;j++){g.save();g.rotate(0,0,j*Math.PI/3+i*.4);g.color(.46,.08,66);g.cylinder([0,r-.08,z],[0,r+.06,z],.055,.04,8);g.color(.86,.15,164);g.sphere([0,r+.06,z],.036,8);g.restore()}}})}
