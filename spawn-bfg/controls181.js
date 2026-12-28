import {turnNames} from './menuSteps.js'
import {starts} from './keys.js'
const labels={fold236:'Toggle ship stats',nearest230:'Auto nearest',spinL:'Rotate left',spinR:'Rotate right',tiltU:'Tilt up',tiltD:'Tilt down',deck:'Actions',prior:'Previous page',more:'Next page',port:'Trim left',star:'Trim right',aux0:'Context 1',aux1:'Context 2',aux2:'Context 3',aux3:'Context 4',aux4:'Context 5',go:'Confirm / end phase',undo:'Undo',torp:'Launch / nova',craft:'Change load',combine:'Combine',dis:'Disengage',board:'Board',orbit:'Orbit',yes:'Yes',no:'No',alt:'Alternative',menu:'Surrender menu',speed:'Speed',next:'Next ship',help:'Help',zin:'Zoom in',zout:'Zoom out',pl:'Pan left',pr:'Pan right',pf:'Pan up',pb:'Pan down',tbl:'Switch table',rp:'Replay'}
const actions=Object.keys(starts).filter(k=>!k.startsWith('extra')), slots=Object.keys(starts), key='tactica-layout181'
const name=k=>labels[k]||'Order '+k.slice(1), code=k=>[starts[k]].flat()[0].replace(/^(Key|Digit)/,'').replace('BracketLeft','[').replace('BracketRight',']').replace('Escape','ESC').toUpperCase()
let brew204=false,gameplay385=true
let map={},choice='',page=0,notice='',loaded=false,writes=Promise.resolve()
export const binding=k=>code(map[k]||k)
export function hint181(s){const a=actions.find(k=>code(k)===s);return a?binding(a):s}
export function apply181(raw){load380();load385();loadCourse();loadLaunch23();if(!loaded){loaded=true;storage.read(key).then(bytes=>{if(!bytes||notice)return;const a=JSON.parse(new TextDecoder().decode(bytes));for(const k of ["fold236","nearest230","spinL","spinR","tiltU","tiltD"])a[k]??=k;if(actions.every(k=>slots.includes(a[k]))&&new Set(actions.map(k=>a[k])).size===actions.length)map=a}).catch(()=>{notice='Read failed'})}const result={};for(const a of actions)result[a]=raw[map[a]||a];return result}
function save(){const data=JSON.stringify(Object.fromEntries(actions.map(k=>[k,map[k]||k])));notice='Saved';writes=writes.then(()=>storage.write(key,data)).catch(()=>{notice='Session only'})}
export function help181(){return actions.map((a,i)=>binding(a)+'  '+name(a)+(i%2?'\n':'     ')).join('')}
export function settings181(el,h){const w=Math.min(470,canvas.width-60,canvas.height<490?canvas.width-230:470),x=(canvas.width-w)/2-10,dy=Math.min(48,(canvas.height-62)/10),y=(canvas.height-10*dy)/2;const row=(id,label,i,c=0,n=1,b=true)=>{const hit=el('layout'+id,label,(label==='◂ BACK'?'left:calc(env(safe-area-inset-left) + 10px);top:10px;width:80px;height:35px;line-height:33px;font-size:12px;':`left:${x+c*w/n}px;top:${y+i*dy}px;width:${w/n-3}px;height:${dy-3}px;line-height:${dy-5}px;font-size:${Math.min(n===3?w/29:15,dy*.47,w/24)}px;`)+`color:#ffe3ac;background:${b?'#302233':'#100e19'};border:1px solid #896437;`,b);if(hit)h.play('click',.55);return hit};el('backdrop181','','inset:0;background:#0a0913;');if(choice)row('title','Bind · '+name(choice),0,0,1,false)
 else {
  if(row('play385',(gameplay385?'✓ ':'')+'GAMEPLAY',0,0,3)){gameplay385=true;brew204=false}
  if(row('keyboard204',(brew204||gameplay385?'':'✓ ')+'KEYBOARD'+(notice?' · '+notice:''),0,1,3)){brew204=false;gameplay385=false}
  if(row('brew204',(brew204?'✓ ':'')+'HOMEBREW',0,2,3)){brew204=true;gameplay385=false}
 }
 if(warn385){
  row('learnTitle','ENABLE HARD AI ASSIST?',1,0,1,false)
  row('learnStep','One move or volley per tap.',2,0,1,false)
  row('learnSolo','Unavailable in multi player.',3,0,1,false)
  row('learnNo','Single player earns no medals,',4,0,1,false)
  row('learnNo2','trophies or progress toward either.',5,0,1,false)
  row('learnCamp','Assisted campaigns lose award eligibility.',6,0,1,false)
  if(row('learnYes','ENABLE ASSIST',7)){set385(true);warn385=false}
  if(row('learnBack','Cancel',8))warn385=false
  return true
 }
 if(gameplay385){
  row('gameSolo','SINGLE PLAYER  /  GUNNERY',1,0,1,false)
  if(row('assist385','HARD AI ASSIST  ·  '+(assist385?'ON  ✓':'OFF'),5)){if(assist385)set385(false);else warn385=true}
  if(row('volley380','VOLLEY  ·  '+(select380?'SELECT SYSTEMS':'FAST FIRE')+'  ↻',2))toggle380()
  if(row('torpLaunch23',launchLabel23(),3))toggleLaunch23()
  row('gameTutor','SINGLE PLAYER  /  TRAINING',4,0,1,false)
  row('gameStep',assist385?'No trophies, medals or award progress.':'Let Hard AI take one action at a time.',6,0,1,false)
  row('bothHelms','BOTH MODES  /  MOVEMENT',7,0,1,false)
  if(row('typeCourse',courseLabel(),8))toggleCourse()
  if(row('leavePlay','◂ BACK',9))return false
  return true
 }
 if(brew204){
  const g=h.g,mode=g.homeMode204??g.mode??0
  row('turnTitle','SINGLE PLAYER   /   TURN ORDER',1,0,1,false)
  ;turnNames.forEach((label,i)=>{
   if(row('mode204'+i,(mode===i?'✓  ':'')+label,2+i)){
    g.homeMode204=i;g.mode=i;if(i!==mode)g.limit112=undefined;h.refresh109()
   }
  })
  row('timer204','Default limit: '+(mode?5:10)+' turns',6,0,1,false)
  row('restr204','Some scenarios require Standard turns.',7,0,1,false)
  if(row('leave204','◂ BACK',9)){brew204=false;return false}return true
 }
 const list=choice?slots:actions,count=Math.ceil(list.length/(choice?28:7));page%=count;const pick=choice;
 if(pick){const assign=k=>{const other=actions.find(a=>(map[a]||a)===k);if(other)map[other]=map[pick]||pick;map[pick]=k;choice='';page=Math.floor(actions.indexOf(pick)/7);save()};const keys=list.slice(page*28,page*28+28);let selected;keys.forEach((k,i)=>{if(row('slot'+i,code(k),1+Math.floor(i/4),i%4,4))selected=k});const press=slots.find(k=>h.raw181?.[k]?.pressed);if(press||selected){assign(press||selected);return true}}
 else list.slice(page*7,page*7+7).forEach((a,i)=>{if(row('action'+i,name(a)+'    ·    '+binding(a),1+i)){choice=a;page=0}})
 if(row('before','‹',8,0,3))page=(page+count-1)%count;row('page',`${page+1} / ${count}`,8,1,3,false);if(row('after','›',8,2,3))page=(page+1)%count;
 if(row('reset',pick?'Swap if used':'Reset defaults',9,0,2,!pick)){map={};save()}if(row('back',pick?'Cancel':'◂ BACK',9,1,2)){choice='';page=0;return !!pick}return true}
export let select380=false
let changed380=false,loading380=false
function load380(){if(loading380||typeof storage==='undefined')return;loading380=true;storage.read('volley380').then(v=>{if(!changed380)select380=v?.[0]===1}).catch(()=>{})}
export function toggle380(){changed380=true;select380=!select380;if(typeof storage!=='undefined'){const bytes=new Uint8Array([+select380]);writes=writes.then(()=>storage.write('volley380',bytes)).catch(()=>{})}}

export let assist385=false
let warn385=false,read385=false,wrote385=false
function load385(){if(read385||typeof storage==='undefined')return;read385=true;storage.read('assist385').then(v=>{if(!wrote385)assist385=v?.[0]===1}).catch(()=>{})}
function set385(on){wrote385=true;assist385=on;if(typeof storage!=='undefined')writes=writes.then(()=>storage.write('assist385',new Uint8Array([+on]))).catch(()=>{})}
/* Typed moves: a button on the move bar, the button and a tap on the table, or neither. Saved as 0, 1 and 2; 0 is where
   everyone starts, and what OFF saved before the button had a setting. */
export let typeCourse=false,typeButton=true
let loadingCourse=false,changedCourse=false
function loadCourse(){if(loadingCourse||typeof storage==='undefined')return;loadingCourse=true;storage.read('typed-course').then(v=>{if(!changedCourse){typeCourse=v?.[0]===1;typeButton=v?.[0]!==2}}).catch(()=>{})}
export const courseLabel=()=>'TYPE MOVE  ·  '+(typeCourse?'BUTTON + TAP':typeButton?'BUTTON':'OFF')+'  ↻'
export function toggleCourse(){changedCourse=true;const next=typeCourse?2:typeButton?1:0;typeCourse=next===1;typeButton=next!==2;const data=new Uint8Array([next]);writes=writes.then(()=>storage.write('typed-course',data)).catch(()=>{})}

// Keep a desktop tap preference from arming direct touch launches on a phone.
const launchModes23=[false,true], launchDirty23=[false,false]
let readLaunch23=false
const launchKey23=i=>'torpedo-confirm-'+(i?'touch':'mouse')
function loadLaunch23(){
 if(readLaunch23||typeof storage==='undefined')return
 readLaunch23=true
 for(const i of [0,1])storage.read(launchKey23(i)).then(v=>{
  if(!launchDirty23[i]&&(v?.[0]===0||v?.[0]===1))launchModes23[i]=!!v[0]
 }).catch(()=>{})
}
const input23=()=>typeof pointer!=='undefined'&&pointer.touch?1:0
export function buttonLaunch23(){return launchModes23[input23()]}
export function launchLabel23(){return 'TORPEDOES  ·  '+(buttonLaunch23()?'LAUNCH BUTTON':'TAP TO FIRE')+'  ↻'}
export function toggleLaunch23(){
 const i=input23();launchDirty23[i]=true;launchModes23[i]=!launchModes23[i]
 const data=new Uint8Array([+launchModes23[i]])
 if(typeof storage!=='undefined')writes=writes.then(()=>storage.write(launchKey23(i),data)).catch(()=>{})
}
