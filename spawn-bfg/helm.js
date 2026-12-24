import {thumb} from './bridge.js'
// Shared by heading keys and touch controls.
export function trimHeading(h, amount, path) {
  if(h.fixedTouch||h.typed)return;
  if(h.double){if(h.edit<2)h.adjust(amount);return}
  h.locked=true;
  h.h=Math.max(h.sp.lo, Math.min(h.sp.hi,h.h+amount*Math.PI/180));
  h.path=path(h.s,h.sp,h.h);
}
export function course(h){
  const deg=Math.round(Math.abs(h.h)*180/Math.PI);
  if(!h.path.valid)return "OUT OF FORMATION";
  return `${(h.path.len*10).toFixed(1)} cm  ·  ${deg?(h.h<0?'PORT ':'STBD ')+deg+'°':'AHEAD'}`;
}
export const helm={show:false,orders:false,page:0};
export function panel(g, hud, put, plate, turn, commit, hasCard, nOrders, nShips){
  const buttons=hud.helm??=Array.from({length:9},()=>{const b=spawn({press:{},text:'',style:'display:none;'});globalThis.bfgBoxes.push(b);return b});
  const p=helm, h=g.head;
  if(p.sel!==g.sel||p.phase!==g.phase||h||g.prompt){p.show=p.orders=false;p.sel=g.sel;p.phase=g.phase;}
  const pages=Math.ceil(nShips/4); if(p.page>=pages)p.page=0;
  let i=0;
  function key(text,x,w,bottom,fn,lit=false){
    const b=buttons[i++];put(b,'text',text);put(b,'style',thumb(x,w,bottom,lit));if(globalThis.deckPress1046(b))fn();
  }
  if((g.done&&g.s||canvas.width<700||canvas.height<540||h&&pointer.touch||h?.fixedTouch||h?.sp?.step43)&&!g.prompt){
    if(g.done&&g.s&&!h){
      key('MIMIC · Tap within 15 cm',2,71,14,()=>{},true)
      key('HOLD',74,24,14,()=>g.done(null))
    }else if(h&&!h.double&&!g.busy&&g.phase==='move'){
      if(h.alternate)key(h.straight?'USE TAP':'PIVOT AT END',51,47,118,()=>{
        const q=h.alternate; h.alternate=h.path;h.straight=!h.straight;
        h.path=q;h.h=q.h??-(Math.atan2(Math.sin(q.yaw-h.s.yaw),Math.cos(q.yaw-h.s.yaw)));h.exact=!q.span;
        h.sp=q.span??{lo:h.h,hi:h.h};
      });
      const drive=h.sp?.step43&&h.s.faction==='necrons';
      if((drive||h.sp?.line&&!h.exact)&&h.sp.hi>0){const max=Math.round(h.sp.hi*180/Math.PI);
        key('↶ '+max+'°',2,23,118,()=>trimHeading(h,-2*max,turn));key(max+'° ↷',26,23,118,()=>trimHeading(h,2*max,turn));
      }
      if(!h.exact&&(!drive||h.sp.hi>0)){key('↶ 5°',2,23,66,()=>trimHeading(h,-5,turn));key('5° ↷',26,23,66,()=>trimHeading(h,5,turn));}
      key('↶ UNDO COURSE',2,47,14,()=>{g.head=null;g.plan=null});key(g.done&&g.s&&h.path.off?'LEAVE TABLE':drive?(h.path.off?'LEAVE TABLE':h.path.len<.00001?'FINISH TURN':'MOVE '+cm(h.path.len)):h.fixedTouch?(h.path.off?'LEAVE TABLE':'CONFIRM MOVE'):'SET COURSE',51,47,14,commit,true);
      key(g.done&&g.s&&!h.path.valid?'BLOCKED':course(h),51,47,66,()=>!h.exact&&trimHeading(h,-h.h*180/Math.PI,turn),true);
    } else if(hasCard&&!h?.double){
      key(p.show?'CLOSE':'SHIP',2,19,66,()=>{p.show=!p.show;p.orders=false},p.show);
      if(nOrders)key('ORDERS',22,21,66,()=>{p.orders=!p.orders;p.show=false},p.orders);
    }
    if(pages>1)key(`MORE ${p.page+1}/${pages}`,51,46,217,()=>p.page=(p.page+1)%pages);
  }
  while(i<buttons.length)put(buttons[i++],'style','display:none;');
}

// CM is .1m. The dial works in world units so that fractional speed limits
// (half movement, grapples) never round a move into or out of legality.
const cap=(x,a,b)=>Math.max(a,Math.min(b,x));
const cm=v=>+(v*10).toFixed(2)+' cm';
const bearingText=a=>a?(a<0?'↶ ':'↷ ')+Math.abs(a)+'°':'0°';
export function newBearing(s,r,tap,make,inside=(x,z)=>Math.abs(x)<=9&&Math.abs(z)<=6){
 const piv=r.piv,can=r.max>=2*piv-1e-6,limit=Math.round(r.tm*180/Math.PI);
 const x=tap?tap[0]-s.x:0,z=tap?tap[1]-s.z:0;
 const a=-x*Math.sin(s.yaw)-z*Math.cos(s.yaw),b=x*Math.cos(s.yaw)-z*Math.sin(s.yaw);
 const ang=Math.abs(b)>(piv ? .16 : .04)?cap(Math.round(Math.atan2(b,a-piv)*180/Math.PI),-limit,limit):0;
 const first=piv,mid=can?Math.max(piv,r.min-first):0;
 const length=cap(tap?Math.round((first+Math.hypot(a-first,b))*10)/10:r.max,Math.max(r.min,first+mid),r.max);
 const d=[first,mid,length-first-mid],turns=[ang,0];
 const H={double:true,exact:true,locked:true,s,edit:can?1:0,lengths:d,angles:turns,r,limit,can};
 H.refresh=()=>{
   let yaw=s.yaw;const pts=[[s.x,s.z]],yaws=[];
   for(let j=0;j<3;j++){
     const [x,z]=pts[j];yaws.push(yaw);pts.push([x-Math.sin(yaw)*d[j],z-Math.cos(yaw)*d[j]]);
     if(j<2)yaw-=turns[j]*Math.PI/180;
   }
   H.points=pts;H.bearings=yaws;
   // Do not create extra contact checks or waits for an unused pivot.
   const pathPts=[pts[0]],pathY=[];
   for(let j=0;j<3;j++){
     if(j&&turns[j-1]===0)pathPts[pathPts.length-1]=pts[j+1];
     else {pathPts.push(pts[j+1]);pathY.push(yaws[j])}
   }
   const p=make(pathPts,pathY,s);H.path=p;
   const edge=pts.slice(1,3).some(([x,z],j)=>!s.low&&!inside(x,z)&&d.slice(j+1).some(n=>n>1e-6));
   H.why=edge?'Off table before finish':p.len<r.min-1e-6?'Minimum '+cm(r.min):p.len>r.max+1e-6?'Maximum '+cm(r.max):!p.valid?(p.formed?'Clear the edge':'Keep formation'):'';
   if(H.why)p.valid=false;
 };
 // Preview the same 5 degree trim steps as the dial, without changing the chosen path.
 H.options=()=>{
   const j=H.edit,out=[];
   if(j>1||j===1&&d[1]<piv-1e-6||d.slice(j+1).reduce((a,b)=>a+b,0)<.00001)return out;
   const original=turns[j],save=[H.path,H.points,H.bearings,H.why];
   for(let k=-Math.ceil(2*limit/5);k<=Math.ceil(2*limit/5);k++){
     const value=cap(original+5*k,-limit,limit);
     if(value===turns[j]||value===original)continue;
     turns[j]=value;H.refresh();
     if(H.path.valid&&!H.path.off)out.push({x:H.path.x,z:H.path.z,value});
   }
   turns[j]=original;[H.path,H.points,H.bearings,H.why]=save;
   return out;
 };
 H.adjust=n=>{const j=H.edit;if(j>1||j===1&&d[1]<piv-1e-6)return;turns[j]=cap(Math.round(turns[j]+n),-limit,limit);H.refresh()};
 H.distance=n=>{
   const j=H.edit;if(j===1&&!can)return;
   const lo=j===0?piv:j===1&&turns[1]?piv:0;
   const room=r.max-(j>0?d[0]:0)-(j===2?d[1]:0)-(j===0&&turns[1]?piv:0);
   d[j]=cap(n===Infinity?room:Math.round((d[j]+n*.1)*1e6)/1e6,lo,room);
   // Moving a pivot later spends the tail first, never an already set turn.
   for(let k=2;k>j;k--)d[k]=Math.max(0,d[k]-Math.max(0,d[0]+d[1]+d[2]-r.max));
   H.refresh();
 };
 H.refresh();return H;
}
export function doubleDial(g,hud,put,plate,commit,play,external){
 const h=g.head,live=h?.double&&!h.typed&&!g.prompt&&!g.busy&&g.phase==='move';
 if(!live&&!hud.doubleKeys)return;
 const keys=external?[]:hud.doubleKeys??=Array.from({length:14},()=>{const b=spawn({press:{},text:'',style:'display:none;'});globalThis.bfgBoxes.push(b);return b});
 let k=0;
 if(live){
  const [ax,ay,w0,h0]=canvas.safeArea,w=Math.min(480,w0-12),x=ax+(w0-w)/2,dy=h0<480?36:45,y=ay+h0-4*dy-10;
  const j=h.edit,d=h.lengths,p=h.path;
  function key(row,left,width,text,fn,lit=false,small=false){
   if(external){external(k++,text,fn,lit,x+w*left,y+row*dy,width*w-2,dy-2);return}
   const b=keys[k++];put(b,'text',text);put(b,'style',plate+`position:absolute;z-index:18;left:${x+w*left}px;top:${y+row*dy}px;width:${width*w-2}px;height:${dy-2}px;display:flex;align-items:center;justify-content:center;font:bold ${small||w<340?11:13}px/1.12 Georgia;white-space:pre;text-align:center;color:${lit?'#ffdc79':fn?'#a7eaff':'#dfc5a5'};${lit?'border-color:#eab54d;background:#3e263e;':''}&:active{filter:brightness(1.35)}`);
   if(globalThis.deckPress1046(b)&&fn){play('click',.5);fn()}
  }
  const span=w0<430?(w-38)/w:1;
  if(h.single){key(0,0,.5,'PIVOT · '+cm(d[0]),()=>h.edit=0,j===0);key(0,.5,.5,'FINISH · '+cm(d[2]),()=>h.edit=2,j===2)}else for(let i=0;i<3;i++)key(0,i*span/3,span/3,(i===2?'FINISH':`TURN ${i+1}`)+'\n'+(i===1&&!h.can?'Need '+cm(2*h.r.piv):cm(d[i])+(i<2?'  '+bearingText(h.angles[i]):'')),i===1&&!h.can?null:()=>h.edit=i,j===i,true);
  key(1,0,.2,'−1 cm',()=>h.distance(-1));key(1,.2,.4,(j===2?'After turn':'Before turn')+' · '+cm(d[j]),null,false,true);key(1,.6,.2,'+1 cm',()=>h.distance(1));key(1,.8,.2,'MAX',()=>h.distance(Infinity));
  if(h.single&&(!h.limit||d[0]<h.r.piv-1e-6))key(2,0,1,h.limit?`Pivot after ${cm(h.r.piv)}`:"Straight ahead",null);else if(j===2||j===1&&d[j]<h.r.piv-1e-6)key(2,0,1,j===2?'Straight after the last turn':`Move ${cm(h.r.piv)} between turns`,null);
  else {
   for(let i=0;i<5;i++)key(2,i/5,.2,[`↶ ${h.limit}°`,'↶ 5°',bearingText(h.angles[j]),'5° ↷',`${h.limit}° ↷`][i],()=>h.adjust([-2*h.limit,-5,-h.angles[j],5,2*h.limit][i]),i===2);
  }
  key(3,0,.28,'↶ UNDO',()=>{g.head=null;g.plan=null});
  key(3,.28,.72,h.why||(p.off?'LEAVE TABLE':h.order===16?'CONFIRM MOVE':'SET COURSE')+'  ·  '+cm(p.len)+' / '+cm(h.r.max),p.valid?()=>commit(h):null,p.valid);
 }
 while(k<keys.length)put(keys[k++],'style','display:none;');
}
