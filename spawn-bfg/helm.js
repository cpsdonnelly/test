// One bearing control for the mouse wheel and the two thumb keys.
export function trimHeading(h, amount, path) {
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
    const b=buttons[i++];put(b,'text',text);put(b,'style',plate+`position:absolute;left:${x}%;width:${w}%;bottom:calc(env(safe-area-inset-bottom) + ${bottom}px);height:46px;font:bold 13px Georgia;line-height:42px;text-align:center;color:${lit?'#ffd23f':'#a4e2ff'};${lit?'border-color:#ffd23f;':''}`);if(b.press.pressed)fn();
  }
  if((canvas.width<700||canvas.height<540||h?.sp?.step43)&&!g.prompt){
    if(h&&!g.busy&&g.phase==='move'){
      if(h.alternate)key(h.straight?'USE TAP':'PIVOT AT END',51,47,118,()=>{
        const q=h.alternate; h.alternate=h.path;h.straight=!h.straight;
        h.path=q;h.h=q.h??-(Math.atan2(Math.sin(q.yaw-h.s.yaw),Math.cos(q.yaw-h.s.yaw)));h.exact=!q.span;
        h.sp=q.span??{lo:h.h,hi:h.h};
      });
      if(!h.exact){key('↶ 5°',2,23,66,()=>trimHeading(h,-5,turn));key('5° ↷',26,23,66,()=>trimHeading(h,5,turn));}
      key('CANCEL',2,47,14,()=>g.head=null);key('SET COURSE',51,47,14,commit,true);
      key(course(h),51,47,66,()=>!h.exact&&trimHeading(h,-h.h*180/Math.PI,turn),true);
    } else if(hasCard){
      key(p.show?'CLOSE':'SHIP',2,19,66,()=>{p.show=!p.show;p.orders=false},p.show);
      if(nOrders)key('ORDERS',22,21,66,()=>{p.orders=!p.orders;p.show=false},p.orders);
    }
    if(pages>1)key(`MORE ${p.page+1}/${pages}`,51,46,217,()=>p.page=(p.page+1)%pages);
  }
  while(i<buttons.length)put(buttons[i++],'style','display:none;');
}
