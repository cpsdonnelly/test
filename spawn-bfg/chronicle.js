import {base253,broods253,valid255} from './fittings253.js'
// One explicitly published film per admiral, visible to companions in this room.
export const schema={film:'u8[]',stamp:'u32'}
const key='heretek-film-1', off='display:none;', ink='#efdfc0',blue='#94dcf7',gold='#ffd071';
let deleteTarget1327=null;
let cleanedLaunchers=false,readFault79=false;
let shelf=[],loaded=false,index=0,tab=0,note='',boxes={},active=false,busy=false,boxList=null,visible=new Set();
const decoder=new TextDecoder();
async function load(){try{const bytes=await storage.read(key);const data=bytes?JSON.parse(decoder.decode(bytes)):[];if(!Array.isArray(data)||data.length>5)throw Error();shelf=data;}catch{readFault79=true;note='Device storage unavailable'}loaded=true;}
async function store(list){if(busy)return;if(readFault79||!loaded){note='Device slots unavailable · existing saves protected';return}busy=true;try{await storage.write(key,JSON.stringify(list));note=list.length<shelf.length?'Replay removed':'Saved on this device';shelf=list;index=0;tab=1;}catch{note='Save failed · check device space'}busy=false;}
// Integrity of the stored snapshots, not a resimulation or authentication.
function sum(o){const s=JSON.stringify(o);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0;}
function heading({frames,checks,seal,...header}){return sum([header,frames.length]);}
const text=(x,n=512)=>typeof x==='string'&&x.length<=n;
const list=(x,n)=>Array.isArray(x)&&x.length<=n;
const coord=x=>Number.isFinite(x)&&Math.abs(x)<=1024;
const safe=x=>Number.isInteger(x)&&x>=0&&x<=256;
function problem(f,classes){
 if(!f||![1,2].includes(f.v))return 'Unknown recording format';
 if(!list(f.frames,6002)||f.frames.length<2)return 'Incomplete recording';
 if(f.v===2&&(!list(f.checks,6002)||f.checks.length!==f.frames.length||heading(f)!==f.seal))return 'Header or result checksum failed';
 if(!text(f.title)||!text(f.match)||!text(f.result)||!text(f.date)||f.score36!=null&&!text(f.score36,4096))return 'Invalid result';
 if(f.layout67!=null&&(!Number.isInteger(f.layout67)||f.layout67<1||f.layout67>6))return 'Invalid beacon chart';
 if(!list(f.meta,256)||!f.meta.length||!list(f.terrain,128))return 'Invalid fleet or terrain';
 for(const m of f.meta)if(m!=null){
  if(m.fit255!=null&&!valid255(m.cls,m.fit255))return 'Invalid shipyard fit';
  if(m.genes253!=null&&(!broods253.includes(m.cls)||!Number.isInteger(m.genes253)||m.genes253<4194304||m.genes253>8388607))return 'Invalid biomorph';
  if(!text(m.cls,80)||!text(m.name)||!safe(m.maxHp)||![0,1].includes(m.team)||!list(m.size,3)||m.size.length!==3||!m.size.every(x=>coord(x)&&x>0)||m.base!=null&&!coord(m.base))return 'Invalid hull data';
  if(classes&&!Object.hasOwn(classes,base253(m.cls)))return 'Unknown hull class';
 }
 for(const t of f.terrain){if(!t||!text(t.kind,50)||!coord(t.x)||!coord(t.z))return 'Invalid scenery';
  for(const k of ['r','a','b','rot','rin','rout','hue'])if(t[k]!=null&&!coord(t[k]))return 'Invalid scenery';
  if((t.kind==='planet'||t.kind==='moon')&&!coord(t.r)||t.kind==='rocks'&&![t.a,t.b,t.rot].every(coord)||t.kind==='ring'&&![t.rin,t.rout].every(coord))return 'Incomplete scenery';
 }
 let prev=0,turn=0;
 for(let i=0;i<f.frames.length;i++){
  const q=f.frames[i],at='Moment '+(i+1)+' · ';
  if(f.v===2&&sum(q)!==f.checks[i])return at+'checksum failed';
  if(!q||!safe(q.turn)||!text(q.who)||!list(q.log,8)||!q.log.every(l=>l&&text(l.line,4096)&&(l.sub==null||text(l.sub,4096)))||q.pending!=null&&!coord(q.pending))return at+'invalid log';
  if(q.cues!=null&&(!list(q.cues,96)||!q.cues.every(c=>list(c,3)&&c.length===3&&text(c[0],32)&&Number.isFinite(c[1])&&c[1]>=0&&c[1]<=4&&Number.isFinite(c[2])&&c[2]>0&&c[2]<=5)))return at+'invalid sound';
  if(q.losses!=null&&(!list(q.losses,256)||q.losses.length*5!==q.n||!q.losses.every(safe)))return at+'invalid damage track';
  if(q.turn<turn&&q.who!=='THE END')return at+'turn reversed';turn=q.turn;
  if(!list(q.blasts,1024)||q.blasts.length%2||!q.blasts.every(coord))return at+'invalid blasts';
  if(q.ord!=null&&(!list(q.ord,512)||!q.ord.every(o=>o&&coord(o.x)&&coord(o.z)&&text(o.title)&&Number.isInteger(o.id))))return at+'invalid marker';
  if(!Number.isInteger(q.n)||q.n<prev||q.n>1280||q.n%5||!list(q.diff,2*q.n)||q.diff.length%2)return at+'invalid delta';
  let last=-1;
  for(let j=0;j<q.diff.length;j+=2){const k=q.diff[j],v=q.diff[j+1];
   if(!Number.isInteger(k)||k<=last||k>=q.n||k>Math.max(prev,last+1)||!coord(v))return at+'bad ship delta';
   if(k%5===3&&!safe(v)||k%5===4&&(!safe(v)||v>31||(v&1)&&!f.meta[(k/5)|0]))return at+'invalid hull';last=k;
  }
  if(q.n>prev&&last!==q.n-1)return at+'missing ship data';prev=q.n;
 }
 return '';
}
const tested=new WeakMap();
function status(f){if(!f||typeof f!=='object')return 'Unreadable recording';if(!tested.has(f)){try{tested.set(f,problem(f));}catch{tested.set(f,'Invalid recording');}}return tested.get(f);}
export function capture(r,g,title,match){
 if(r.film)return;
 const terrain=(g.terrain||[]).map(({things,...p})=>p);
 let prior=[];
 const frames=r.snaps.map(({ships,blasts,...q})=>{const diff=[];for(let i=0;i<ships.length;i++)if(prior[i]!==ships[i])diff.push(i,ships[i]);prior=ships;return {...q,n:ships.length,diff,blasts:Array.from(blasts)};});
 const film={v:2,title,match,result:g.result,score36:g.resultSub,layout67:g.relay67?.n,terrain,sun:g.sun,low:!!(g.apl||g.lop),meta:r.meta,frames,date:new Date().toISOString().slice(0,16).replace('T',' ')};
 film.seal=heading(film);film.checks=frames.map(sum);r.film=film;
}
// Expand only the playback copy, after validation. No extra combat snapshots,
// dice, or bytes in a saved film. Older End logs without counts stay intact.
function splitDispatches(snaps){
 const out=[]
 for(const frame of snaps){
  const sub=frame.log?.[0]?.sub
  if(frame.who!=='Fire · End phase'||!sub?.includes(' · Split Ld ')){out.push(frame);continue}
  const cut=sub.indexOf('   /   End ')
  if(cut<0){out.push(frame);continue}
  const entries=sub.slice(0,cut).split(/ · (?=(?:Gold|Violet) [1-5] · Split Ld )/)
  const rows=entries.map(x=>/^(Gold|Violet) ([1-5]) · Split Ld (\d+|–)\/(\d+) (passed|failed → nearest) · (\d+) hits? before saves · shields (\d+) · brace (\d+) · (\d+) through$/.exec(x))
  if(!rows.length||rows.length>10||rows.some(x=>!x)){out.push(frame);continue}
  let firstSound=true;for(const [,team,group,roll,ld,verdict,hits,shields,brace,through] of rows){
   const line=`${team} ${group} · Split Ld ${roll}/${ld} ${verdict==='passed'?'✓':'→ nearest'}`
   out.push({...frame,cues:firstSound?frame.cues:undefined,who:'Split fire',log:[{line,sub:`Shields ${shields} · Brace ${brace} · ${through} through`}]});firstSound=false
  }
  out.push({...frame,cues:undefined,log:[{...frame.log[0],sub:sub.slice(cut+7)},...frame.log.slice(1)]})
 }
 return out
}
export function project(film,g,classes){
 const err=problem(film,classes);if(err)throw Error(err);
 if(classes)for(const m of film.meta)if(m&&!Object.hasOwn(classes,base253(m.cls)))throw Error("Unknown hull class");
 // Playback only reads positions. Log-only and ordnance frames can share the last pose.
 let prior=new Float32Array(0);
 const decodedFrames=film.frames.map(({n,diff,...q})=>{if(!diff.length&&n===prior.length)return {...q,ships:prior};const ships=new Float32Array(n);ships.set(prior);for(let j=0;j<diff.length;j+=2)ships[diff[j]]=diff[j+1];prior=ships;return {...q,ships};});
 const snaps=splitDispatches(decodedFrames);
 if(film.title==='FLEET DUEL'){
  snaps[0].who='DEPLOYMENT';snaps[0].turn=0;
  const final=snaps[snaps.length-1];
  if(final.who!=='THE END')snaps.push({...final,cues:undefined,who:'THE END'});
 }
 return {g,meta:film.meta.map(m=>m?.cls==='victory'?{...m,cls:'victoryHull247'}:m),snaps,film,final:true};
}
export function scenery(f,add,lo,hd){const objects=[];for(const p of f.terrain){const t={...p};add(t);objects.push(...t.things);if(t.mines!=null)objects.push(spawn({label:true,text:'MINEFIELD',style:'color:#ffa584;font:bold 12px Georgia;',at:[1,t.x,.25,t.z]}));}
 if(f.low)objects.push(spawn({lowtable:true,label:true,at:[1,(lo.x0+lo.x1+.8)/2,-.02,0],size:[lo.x1-lo.x0+.8,.01,hd*2]}));return objects;}
let category188=''
export function browse188(category){category188=category;active=true;tab=1;index=0;note='';cover.len=0}
export function opened(){return active}
let started=false,latestDuel=null;
export function duelResult(f,show=false){latestDuel=f;if(show){category188="";active=true;tab=0;index=0;note='';cover.len=0;}}
export function cover(hud,put,rp){
 if(hud.aa)put(hud.aa,'style',off);
 if(rp?.film&&hud.banner&&hud.log?.[0])lastPanel={list:globalThis.bfgBoxes,mode:active,head:hud.banner,log:hud.log[0],film:true};
 if(!active)return;
 if(cover.list!==globalThis.bfgBoxes){cover.list=globalThis.bfgBoxes;cover.len=0;}
 if(cover.len!==cover.list.length||cover.play!==!!rp){cover.len=cover.list.length;cover.play=!!rp;for(const b of cover.list)put(b,'style',off);}
}
const oversize={};
const copying={};
function read(t){
 const stamp=t?.chronicle?.stamp;if(!stamp)return null;
 if(t.filmStamp===stamp)return t.preview;
 const a=t.chronicle.film;if(!a.length)return copying;if(a.length>900000)return oversize;
 let job=t.copy56;
 if(!job||job.stamp!==stamp||job.bytes.length!==a.length)job=t.copy56={stamp,bytes:new Uint8Array(a.length),i:0};
 const end=Math.min(a.length,job.i+8192);
 for(let i=job.i;i<end;i++)job.bytes[i]=a[i];job.i=end;
 if(end<a.length)return copying;
 try{t.preview=JSON.parse(decoder.decode(job.bytes))}catch{t.preview={}}
 t.filmStamp=stamp;t.copy56=null;return t.preview;
}
// game places the local eye afresh each frame. Reframe that same eye, not a
// second camera. Leave the pan target and relative pinch zoom intact.
function frameTable(x,y,w,h){
 const W=canvas.width,H=canvas.height;
 // game fits a 12.6 x 8.6 table to the whole glass. Discount its
 // letterboxing before fitting it into the free area of a portrait HUD.
 const span=W/H<.9?12.6/8.6:8.6/12.6;
 const factor=Math.max(Math.min(W,H/span)/w,Math.min(H,W*span)*.96/h,1);
 for(const eye of having('view','camera')){
  const p=eye.at,r=eye.rotation,s=Math.sin(r.y),c=Math.cos(r.y),st=-Math.sin(r.x),ct=Math.cos(r.x);
  if(st<.5||!(p.y>0))continue;
  const d=p.y/st, pixel=2*d*factor*Math.tan(eye.camera/2)/H;
  const right=(W/2-x-w/2)*pixel;
  const back=d*(factor-1)*ct+(H/2-y-h/2)*pixel/st;
  p.x+=right*c+back*s;p.z+=back*c-right*s;p.y*=factor;
 }
}
let lastPanel,previousPlay=false;
function phoneFilm(put){
 const W=canvas.width,H=canvas.height;
 if(W>=900&&H>=560)return;
 const [sx,sy,sw,sh]=canvas.safeArea, portrait=W<H, rail=portrait?48:42;
 const B=globalThis.rpBox;
 if(!B)return;
 const rows=W<475,controls=rows?112:H<480?63:76;
 const top=sy+(portrait?50:32), end=sy+sh-controls;
 const width=Math.max(200,sw-rail), x=sx;
 // Keep the rail off the deployment edge; use the letterbox for the report.
 const side=!portrait&&width>=590&&H<480;
 const report=side?Math.floor(width*.40):width;
 const logHeight=side?Math.min(130,end-top-55):portrait?67:40;
 if(side)frameTable(x,sy+8,width-report,end-sy-19);
 else frameTable(x,top,width,Math.max(128,end-top-logHeight-16));
 // World-space text is almost unreadable at overview zoom when several
 // hulls deploy abeam. Keep hull tags intact for zoom and shorten casualty callouts.
 for(const t of having('label','text','at')){
  if(t.at.y<0)continue;
  const v=t.text;
  if(!v||v.length<13)continue;
  if(v.endsWith(': DESTROYED')||v.endsWith(': HULKED'))put(t,'text',v.slice(v.lastIndexOf(':')+2));
 }
 // The live and archived players have different HUD owners, but use
 // the same transport. Cache their banner and latest dispatch per HUD.
 if(!lastPanel||lastPanel.list!==boxList||!lastPanel.film&&lastPanel.mode!==active||!lastPanel.head||!lastPanel.log){
  const head=boxList.find(b=>b.text?.startsWith('REPLAY · '));
  const log=boxList.find(b=>b.style?.includes(active?'color:#ffeecb;white-space:pre-line':'color: #f6ead2; text-align: center; white-space: pre-wrap'));
  lastPanel={list:boxList,mode:active,head,log};
 }
 const {head,log}=lastPanel;

 const plate=`position:absolute;left:${x+width-report+4}px;width:${report-8}px;text-align:center;pointer-events:none;color:${ink};font:bold 14px Georgia;text-shadow:0 1px 3px black;`;
 if(head)put(head,'style',plate+`top:${sy+(side?28:portrait?13:5)}px;letter-spacing:.08em;color:${gold};`);
 const ellipsis='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
 if(log)put(log,'style',plate+`top:${side?top+25:end-logHeight-20}px;max-height:${logHeight}px;white-space:pre-line;line-height:16px;overflow:hidden;overflow-wrap:anywhere;`);
 put(B.info,'style',plate+`top:${end-(side?48:21)}px;font-size:13px;color:${blue};`+ellipsis);
 // Fit the actual safe width rather than shrinking a desktop row. Buttons
 // along the bottom don't need the larger mid-screen rail allowance.
 const low=!/display:\s*none/.test(B.tbl.style);
 const groups=rows?[B.sp,[B.back,B.play,B.fwd,...(low?[B.tbl]:[]),B.exit]]:[[B.back,B.play,B.fwd,...B.sp,...(low?[B.tbl]:[]),B.exit]];
 const usable=sw-(portrait?12:rail+8);
 for(let j=0;j<groups.length;j++){
  const group=groups[j],slot=Math.min(76,usable/group.length),left=x+6+(usable-slot*group.length)/2;
  group.forEach((b,i)=>{
   const selected=b.style.includes('border-color:#ffd23f')||b.style.includes('border-color: #ffd23f');
   const color=b===B.exit?'#ff9a7a':selected||b===B.play?gold:blue;
   if(b===B.exit)put(b,'text','QUIT');
   else if(!rows&&[B.back,B.fwd,B.play,B.tbl].includes(b))put(b,'text',b===B.back?'◀◀':b===B.fwd?'▶▶':b===B.tbl?b.text.split(' ')[0]:b.text.startsWith('▶')?'▶':'❚❚');
   put(b,'style',`position:absolute;top:${end+5+j*52}px;left:${left+i*slot}px;width:${slot-3}px;height:48px;display:flex;align-items:center;justify-content:center;font:bold ${b===B.exit&&slot<56?12:15}px Georgia;color:${color};background:linear-gradient(${selected?'#533920,#291e19':'#342737,#19131f'});border:1px solid ${selected?gold:'#957345'};border-radius:5px;`);
  });
 }
 put(B.bar,'style',B.bar.style+`left:${x+6}px;width:${usable-3}px;bottom:auto;top:${end-3}px;height:3px;`);
}
export function archive(g,r,playing,play,put,kp,launch){

 const allowed=!g.prompt&&(g.phase==='scenario'||g.phase==='over');if(!allowed)active=false;
 if(!cleanedLaunchers||boxList!==globalThis.bfgBoxes){cleanedLaunchers=true;boxList=globalThis.bfgBoxes;boxes={};visible.clear();
  for(const b of boxList)if(b.text==='REPLAYS'||b.text==='SAVE / SHARE'){put(b,'style',off);if(b.press)boxes.open=b;}}
 if(!active){category188='';cover.len=0;}
 const returning=previousPlay&&!playing;previousPlay=playing;
 if(playing)phoneFilm(put);else lastPanel=null;
 if(playing||!allowed){for(const id of visible)put(boxes[id],'style',off);visible.clear();return;}
 const shown=new Set();
 function box(id,txt,style,button=false){let b=boxes[id];if(!b){b=boxes[id]=spawn({style:off,text:'',...(button?{press:{}}:{})});globalThis.bfgBoxes.push(b);}shown.add(id);put(b,'text',txt);put(b,'style',`position:absolute;font: bold 14px Georgia,serif; white-space:pre-line; text-align:center;color:${ink};`+style);return button&&globalThis.deckPress1046(b);}
 const finish=()=>{for(const id of visible)if(!shown.has(id))put(boxes[id],'style',off);visible=shown;};
 const btn='border:1px solid #907047;background:linear-gradient(#312735,#17111e);display:flex;align-items:center;justify-content:center;letter-spacing:.05em;&:hover{filter:brightness(1.35);}';
 const wasOpen=active;
 if(!playing&&g.phase==='over'&&!active){const over=true;if((over&&launch?globalThis.deckPress1046(launch):box('open',over?'SAVE / SHARE':'REPLAYS',btn+`color:${blue};left:calc(env(safe-area-inset-left) + 8px);${over?'bottom:calc(env(safe-area-inset-bottom) + 14px);height:46px;width:138px;':canvas.height<540&&canvas.width>=600?'left:auto;top:49px;right:calc(env(safe-area-inset-right) + 12px);height:29px;width:99px;font-size:12px;':`top:${canvas.width<700?43:46}px;left:calc(env(safe-area-inset-left) + ${canvas.width<700?Math.max(211,Math.min(canvas.width-146,270)):515}px);height:${canvas.width<700?29:33}px;width:99px;font-size:12px;`}`,true))||(!over&&kp('rp'))){active=true;tab=(over?r?.film:latestDuel)?0:1;index=0;note='';}}
 if(!active){finish();return;}
 if(!started){started=true;load();}
 let own=null;const room=[];for(const t of having('chronicle','player')){if(t.player===me)own=t;if(tab===2&&t.chronicle.stamp)room.push({t});}
 const current=g.phase==='over'?r?.film:latestDuel;
 const rail=canvas.width<560?48:0,W=Math.min(460,canvas.safeArea[2]-16-rail),h=Math.min(400,canvas.safeArea[3]-10),unit=h/400;
 box('veil','','inset:0;background:#070611ca;',true);
 function part(id,text,x,y,w,height,css='',button=false){return box(id,text,`left:${canvas.safeArea[0]+(canvas.safeArea[2]-rail)/2+(x-.5)*W}px;top:${canvas.safeArea[1]+canvas.safeArea[3]/2+(y-200)*unit}px;width:${w*W}px;height:${height*unit}px;display:flex;align-items:center;justify-content:center;overflow:hidden;${button?btn:''}${css}`,button);}
 part('paper','',0,0,1,400,'background:linear-gradient(150deg,#271c31,#10121c 62%);border:1px solid #aa854c;box-shadow:0 14px 40px black;pointer-events:none;');
 part('head',category188&&tab===1?(category188==='MULTIPLAYER'?'MULTI PLAYER':'SINGLE PLAYER')+' REPLAYS':'✦   BATTLE ARCHIVE',.04,6,.78,46,`letter-spacing:.1em;color:${gold};font-size:${W<280?12:rail?14:17}px;`);
 if(part('exit','✕',.82,5,.17,49,'',true)||wasOpen&&!returning&&kp('rp'))active=false;
 ['RESULT','DEVICE','ROOM'].forEach((label,i)=>{if(part('tab'+i,label,.035+i*.315,58,.30,48,(W<280?'font-size:12px;':'')+(i===tab?`color:${gold};border-color:${gold};`:''),true)){tab=i;index=0;note='';}});
 const list=tab===2?room:tab===1?shelf.map((f,slot)=>({f,slot})).filter(({f})=>!category188||!f?.title||(f.title==='FLEET DUEL')===(category188==='MULTIPLAYER')):current?[{f:current}]:[];if(index>=list.length)index=0;
 const item=list[index],raw=item?.t?read(item.t):item?.f,err=raw===copying?'Reading broadcast…':raw===oversize?'Too large to share':item?status(raw):'',f=err?null:raw;
 part('by',raw===copying?'ROOM BROADCAST':err?`${index+1} / ${list.length}   ·   UNAVAILABLE`:f?`${index+1} / ${list.length}   ·   ${item.t?item.t.player.name:f.date+' UTC'}`:['No finished battle','No saved battles','No broadcasts yet'][tab],.04,108,.92,30,`color:${blue}`);
 part('record',f?`${f.title==='FLEET DUEL'?'MULTI PLAYER':f.title}\n${f.match}\n${f.result}\n${f.frames.length} moments` : raw===copying?'Reading broadcast…':err?'RECORDING ERROR\n'+err:['Finish a battle to save or share it.','Save from RESULT or ROOM.','Share from RESULT or DEVICE.'][tab],list.length>1?.17:.035,140,list.length>1?.66:.93,108,`line-height:1.2;overflow-wrap:anywhere;font-size:${unit<.9||W<330?12:14}px;`);
 if(list.length>1)for(const d of [-1,1])if(part('turn'+d,d===1?'▶':'◀',d===1?.835:.005,168,.16,60,'',true)){index=(index+d+list.length)%list.length;note='';}
 part('tip',(tab===1&&readFault79?'Device unavailable · saves protected':busy?'Saving…':note)||(raw===copying?'':err?'Playback unavailable':f?(f.v===2?'Snapshot checksums OK':'Legacy · structure checked'):['Share replaces your room broadcast.','Five device slots · newest first','Visible while together in this room'][tab]),.025,246,.95,38,`color:${blue};font-size:13px;`);
 if(item){if(f&&part('watch','▶   WATCH',.04,286,.92,48,`color:${gold};`,true)){try{play(f);}catch{note='This recording is incompatible';}}
 if((f||tab===1)&&part('save',tab===1?'DELETE':'SAVE',.04,340,.45,48,'',true)&&loaded&&!busy){if(tab===1){if(note==='Delete? Press again'&&deleteTarget1327?.shelf===shelf&&deleteTarget1327.slot===item.slot){deleteTarget1327=null;store(shelf.filter((x,i)=>i!==item.slot))}else{deleteTarget1327={shelf,slot:item.slot};note='Delete? Press again';}}else if(shelf.some(q=>q&&q.v===2&&f.v===2&&q.seal===f.seal&&JSON.stringify(q.checks)===JSON.stringify(f.checks)))note='Already saved on this device';else if(shelf.length>=5)note='Delete a device replay to make space';else store([f,...shelf]);}
 if(tab!==2?!!f:item.t===own){if(part('share',tab===2?'UNSHARE':'SHARE HERE',.51,340,.45,48,`color:${blue};font-size:${W<280?12:14}px;`,true)){const bytes=tab===2?[]:new TextEncoder().encode(JSON.stringify(f));if(!own)note='Waiting for player';else if(bytes.length>900000)note='Too large to share · save locally';else{own.chronicle.film=tab===2?[]:bytes;own.chronicle.stamp=tab===2?0:(Date.now()>>>0)||1;own.filmStamp=null;note=tab===2?'Broadcast removed':'Shared in this room';}}}}
 finish();
}
