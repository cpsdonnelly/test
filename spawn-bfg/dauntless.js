import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m,lod){light235(m,lod,false)}
export function light235(m,lod,fish){build(m,g=>{
 const steel=[.59,.04,242],blue=[.4,.044,246],bone=[.8,.026,90],brass=[.76,.108,77],black=[.205,.018,252],red=[.41,.115,28];
 function plate(c,x,y,z,w,h,d,b=.009){g.color(...c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function tube(c,a,b,r){g.color(...c);g.cylinder(a,b,r,r,10)}
 g.metalness(.38);g.roughness(.5);plate(blue,0,-.08,0,.55,.41,.79,.07);plate(steel,0,.08,0,.61,.19,.71,.034);plate(brass,0,.09,0,.64,.028,.68);plate(blue,0,.17,0,.43,.1,.59,.02);
 plate(red,0,-.05,-.365,.72,.56,.19,.055);plate(bone,0,-.05,-.285,.73,.54,.04);plate(brass,0,-.05,-.315,.74,.54,.016);
 for(const i of [-1,1]){
 plate(steel,i*.263,-.05,-.43,.094,.47,.07,.02);
 for(let j=0;j<4;j++){const z=-.175+j*.092;plate(steel,i*.303,-.06,z,.098,.246,.088);plate(black,i*.355,-.05,z,.024,.154,.064);tube(blue,[i*.35,-.05,z],[i*.442,-.05,z],.024);tube(brass,[i*.427,-.05,z],[i*.451,-.05,z],.026);plate(steel,i*.198,.206,z,.055,.066,.034)}
 for(let j=0;j<3;j++)plate(steel,i*.31,-.05,.219+j*.048,.077,.36,.026);
 tube(steel,[i*.175,-.065,.32],[i*.175,-.065,.461],.134);tube(brass,[i*.175,-.065,.445],[i*.175,-.065,.47],.14);g.emissive(.81,.15,45,1.8);tube(red,[i*.175,-.065,.47],[i*.175,-.065,.48],.097);g.emissive(0,0,0,0)
 }
 plate(blue,0,.235,.251,.41,.22,.145,.03);plate(steel,0,.344,.25,.36,.09,.117);plate(black,0,.361,.19,.32,.027,.015);plate(bone,0,.406,.25,.41,.036,.14);for(let i=-1;i<=1;i++)g.cylinder([i*.12,.42,.25],[i*.12,i?.469:.5,.25],.026,.006,8);
 if(fish){for(let i of [-1,1])for(let j=-1;j<=1;j++){tube(brass,[i*.108,j*.11-.045,-.452],[i*.108,j*.11-.045,-.475],.05);tube(black,[i*.108,j*.11-.045,-.47],[i*.108,j*.11-.045,-.481],.037)}}else{plate(blue,0,-.044,-.456,.34,.21,.044);for(let i=-1;i<=1;i++)tube(brass,[i*.1,-.04,-.47],[i*.1,-.04,-.5],.039)}
})}
