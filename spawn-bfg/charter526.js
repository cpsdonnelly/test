// Existing game records only. No queued fan record enabled. Map coordinates in cm from upper left.
export const charter526={
 fleet:{code:'10000',source:'local Fleet Battle',table:[120,80],points:[1000,1000],turns:8,deploy:'roll',first:'roll',map:['a 1 64 118 15 Home','b 1 1 118 15 Away'],objectives:['destroy'],special:[]},
 raid:{code:'50001',source:'XR14 Raiders',table:[120,80],points:[500,1000],turns:8,deploy:'d',first:'a',map:['b 20 20 80 40 Anchor','a 1 1 118 7 North','a 1 72 118 7 South','a 1 1 7 78 West','a 112 1 7 78 East'],objectives:['destroy'],special:['alert']},
 blockade:{code:'30001',source:'XR14 Blockade Run',table:[120,80],points:[500,1000],turns:6,deploy:'d',first:'roll',map:['a 1 64 118 15 Runners','b 1 1 39 38.5 Left','b 40 1 40 38.5 Centre','b 80 1 39 38.5 Right'],objectives:['destroy','exit'],special:['thirds']}
}
export function rules526(key){const r=charter526[key];if(!r)return {};const [a,d]=r.points;return {turns:r.turns,...(a===d?{limit:a}:{limits:{atk:a,def:d}}),...(r.deploy==='d'?{defFirst:true}:{}),...(r.first==='a'?{atkFirst:true}:{})}}
export function zones526(key,team,def,col){const r=charter526[key],isDef=team===def;if(!r)return;const home=team?Math.PI:0,rows=r.map.filter(s=>s[0]===(key==='fleet'?(team?'b':'a'):isDef?'b':'a'));
 return rows.flatMap((row,i)=>{if(isDef&&r.special.includes('thirds')&&col!=null&&col!==i)return [];const [,X,Z,W,H,name]=row.split(' '),x0=(+X-60)/10,x1=(+X+ +W-60)/10,z0=(+Z-40)/10,z1=(+Z+ +H-40)/10,flip=key==='blockade'&&!def;
 const yaw=name==='North'?Math.PI:name==='South'?0:name==='West'?-Math.PI/2:name==='East'?Math.PI/2:isDef&&key==='blockade'?Math.atan2(Math.sin(home+Math.PI),Math.cos(home+Math.PI)):home;
 return [{x0,x1,z0:flip?-z1:z0,z1:flip?-z0:z1,yaw,div:0}];})}
