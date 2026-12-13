// Silhouette stays on reduced detail. Fine galleries only on near models.
export function galleries(g,chaos,escort,lod){
 if(lod>1||detail<.65)return;
 g.save();g.metalness(.58);g.roughness(.43);
 const gold=()=>g.color(.79,.115,78), plate=()=>g.color(...(chaos?[.43,.155,9]:[.63,.043,217]));
 for(const s of [-1,1]){
  g.save();g.scale(s,escort?.78:1,1);
  gold();g.box([.241,.114,-.246],[.286,.156,.345],.005);
  for(let j=0;j<(escort?3:6);j++){
   const z=-.216+j*(escort?.155:.085);plate();g.hull([[.085,.123,z],[.085,.24,z+.015],[.085,.135,z+.063],[.32,.095,z],[chaos?.46:.34,.125,z+.055],[.255,.17,z+.037]]);
   gold();g.cylinder([.11,.218,z+.023],[.325,.116,z+.029],.012,.009,5);
   g.save();g.emissive(.86,.16,chaos?12:190,2.4);g.box([.282,.074,z+.012],[.292,.108,z+.045]);g.restore();
  }
  if(!escort){for(let j=0;j<3;j++){const z=.17+j*.065;plate();g.box([.134,.14,z],[.203,.31,z+.046],.008);gold();g.cylinder([.17,.31,z+.023],[chaos?.31:.17,.45-j*.036,z+.038],.038,0,6)}
  gold();g.hull([[.01,.08,-.47],[.02,.155,-.28],[.19,.137,-.285],[.088,.182,-.32],[.05,.09,-.4]]);}
  g.restore();
 }g.restore();
}
