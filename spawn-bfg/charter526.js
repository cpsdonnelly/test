// Existing game records only. No queued fan record enabled. Map coordinates in cm from upper left.
export const charter526={
 fleet:{code:'10000',source:'local Fleet Battle',table:[180,120],points:[1000,1000],turns:8,deploy:'roll',first:'roll',map:['a 1 89 178 30 Home','b 1 1 178 30 Away'],objectives:['destroy'],special:[]},
 raid:{code:'50001',source:'XR14 Raiders',table:[180,120],points:[500,1000],turns:8,deploy:'d',first:'a',map:['b 30 30 120 60 Anchor','a 1 1 178 7 North','a 1 112 178 7 South','a 1 1 7 118 West','a 172 1 7 118 East'],objectives:['destroy'],special:['alert']},
 blockade:{code:'30001',source:'XR14 Blockade Run',table:[180,120],points:[500,1000],turns:6,deploy:'d',first:'roll',map:['a 1 104 178 15 Runners','b 1 1 59 58.5 Left','b 60 1 60 58.5 Centre','b 120 1 59 58.5 Right'],objectives:['destroy','exit'],special:['thirds']}
}
export function rules526(key){const r=charter526[key];if(!r)return {};const [a,d]=r.points;return {turns:r.turns,...(a===d?{limit:a}:{limits:{atk:a,def:d}}),...(r.deploy==='d'?{defFirst:true}:{}),...(r.first==='a'?{atkFirst:true}:{})}}
export function zones526(key,team,def,col){const r=charter526[key],isDef=team===def;if(!r)return;const home=team?Math.PI:0,rows=r.map.filter(s=>s[0]===(key==='fleet'?(team?'b':'a'):isDef?'b':'a'));
 return rows.flatMap((row,i)=>{if(isDef&&r.special.includes('thirds')&&col!=null&&col!==i)return [];const [,X,Z,W,H,name]=row.split(' '),x0=(+X-r.table[0]/2)/10,x1=(+X+ +W-r.table[0]/2)/10,z0=(+Z-r.table[1]/2)/10,z1=(+Z+ +H-r.table[1]/2)/10,flip=key==='blockade'&&!def;
 const yaw=name==='North'?Math.PI:name==='South'?0:name==='West'?-Math.PI/2:name==='East'?Math.PI/2:isDef&&key==='blockade'?Math.atan2(Math.sin(home+Math.PI),Math.cos(home+Math.PI)):home;
 return [{x0,x1,z0:flip?-z1:z0,z1:flip?-z0:z1,yaw,div:0}];})}
