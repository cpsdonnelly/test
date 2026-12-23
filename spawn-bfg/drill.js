// Book of Nemesis p57. All positions in tabletop metres. One new wave per turn.
export function wave(g,d6,d10){
 const n=d6()+d6()
 for(let i=0;i<n;i++){
 const hp=d6(),x=(d10()-5.5)*1.2
 g.rocks1048.push({stone1048:true,drill:true,team:1,hp,initial:hp,escort:true,armor:6,armorFront:6,base:.12,x,z:-6,yaw:Math.PI})
 }
 for(const o of g.rocks1048){o.prev=o.z;o.z+=(d6()+d6()+d6()+d6())*.1}
}
