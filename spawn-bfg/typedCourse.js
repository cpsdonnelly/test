// Distances in cm, headings in degrees. Empty optional fields mean zero.
const fmt=n=>Number(n.toFixed(4))
export function checkCourse(h,values){
 const r=h.r,two=r.turns===2,limit=r.turns?fmt(r.tm*180/Math.PI):0
 const raw=values.map(v=>String(v).trim().toUpperCase().replace(',','.'))
 if(h.drive){
  const row=[0,0,0,0,0,3];for(let i=0;i<h.marks;i++){
   const v=raw[i]||'0',m=v.match(/^([LR+-]?)(\d+(?:\.\d{1,4})?)°?$/)
   if(!m||Number(m[2])>h.limit)return `At ${(i+1)*20} cm · use L or R up to ${h.limit}°`
   row[i]=Math.round(Number(m[2])*10000)*(/^[L-]$/.test(m[1])?-1:1)
  }h.drive=row;h.path=h.project(row);return ''
 }
 if(!raw[0])return 'Enter the first distance in cm'
 const n=[]
 for(let i=0;i<5;i++){
  const angle=i%2,txt=raw[i]||'0',m=angle?txt.match(/^([LRPS+-]?)\s*(\d+(?:\.\d{0,4})?|\.\d{1,4})\s*°?$/):txt.match(/^()(\d+(?:\.\d{0,4})?|\.\d{1,4})\s*(?:CM)?$/)
  if(!m)return angle?'Use L30 or R30 for turns':'Use positive cm, up to 4 decimals'
  n.push(Number(m[2])*(/^[LP-]$/.test(m[1])?-1:1))
 }
 const [a,p,b,q,c]=n,total=a+b+c,min=fmt(r.min*10),max=fmt(r.max*10),pivot=fmt(r.piv*10)
 if(!Number.isFinite(total))return "Enter a distance in cm"
 if(h.stepPath){
  if(Math.abs(p)>h.limit)return `Maximum ${h.limit}° per turn`
  const path=h.stepPath(p,a/10),cap=fmt(path.cap43*10);h.maxStep=path.cap43
  h.aspectName=r.speeds?['Into sun','Away','Abeam'][path.aspect43]:''
  if(a>cap||a<min)return `Move ${min===cap?cap:min+'–'+cap} cm${h.aspectName?' · '+h.aspectName:''}`
  if(!path.valid)return path.formed?'Check table edge':'Keep formation'
  h.path=path;h.lengths.splice(0,3,0,0,a/10);h.angles.splice(0,2,p,0);h.points=[[h.s.x,h.s.z],[h.s.x,h.s.z],[h.s.x,h.s.z]];h.bearings=[h.s.yaw,path.yaw,path.yaw];return ''
 }
 if(total>max+.000001)return `Over by ${fmt(total-max)} cm · maximum ${max} cm`
 if(q&&!two)return 'Second turn needs New Heading'
 if((p||q)&&!limit)return 'Straight ahead only'
 if(Math.max(Math.abs(p),Math.abs(q))>limit)return `Maximum ${limit}° per turn`
 if(p&&a<pivot)return `Move ${pivot} cm before turn 1`
 if(q&&(p?b:a+b)<pivot)return `Move ${pivot} cm before turn 2`
 if(total<min-.000001)return `Add ${fmt(min-total)} cm · minimum ${min} cm`
 // Merge straight stretches without a pivot before the shared course codec.
 const legs=q?[a,b,c]:[a,0,b+c],angles=[p,q]
 if(!p){legs[0]=a+b+(q?0:c);legs[1]=0;legs[2]=q?c:0;angles[0]=q;angles[1]=0}
 h.lengths.splice(0,3,...legs.map(x=>x/10));h.angles.splice(0,2,...angles);h.refresh()
 return h.why||(!h.path.valid?'Invalid course':'')
}
let panel=null,painted=false
export function tickCourse(keys){
 if(panel&&!painted)close()
 if(panel){panel.cancelKey=!!keys?.menu?.pressed;panel.confirmKey=!!keys?.go?.pressed}
 painted=false;return !!panel
}
function close(){if(panel)for(const b of panel.boxes)destroy(b);panel=null}
export function courseForm(h,commit,cancel,play){
 painted=true
 const two=h.r.turns===2,turn=h.r.turns&&h.limit,ids=h.drive?Array.from({length:h.marks},(_,i)=>i):h.stepPath?(turn?[1,0]:[0]):two?[0,1,2,3,4]:turn?[0,1,4]:[0]
 if(panel?.h!==h){close();const boxes=[],make=v=>{const b=spawn({text:'',style:'display:none;',...v});boxes.push(b);return b}
 const bg=make({press:{}}),title=make({}),labels={},fields={}
 for(const i of ids){labels[i]=make({});fields[i]=make({textInput:{}})}
 panel={h,boxes,bg,title,labels,fields,status:make({}),back:make({press:{}}),ok:make({press:{}})}
 if(h.savedText){for(const i of ids)fields[i].text=h.savedText[i]}
 }
 const u=panel,[ax,ay,aw,ah]=canvas.safeArea,w=Math.min(490,aw-12),x=ax+(aw-w)/2,y=ay+Math.max(1,ah-164),step=(w-12)/ids.length
 function style(b,l,t,width,height,bg,color,size=13,border='#695636'){
 const s=`position:absolute;z-index:51;left:${x+l}px;top:${y+t}px;width:${width}px;height:${height}px;background:${bg};color:${color};border:1px solid ${border};font:bold ${size}px Georgia;line-height:${height-3}px;text-align:center;white-space:nowrap;overflow:hidden;`
 if(b.style!==s)b.style=s
 }
 const gold='#ffda89',ice='#aeeaff',ink='#101321',flat='transparent'
 style(u.bg,0,0,w,160,'#0c101dfc',gold);style(u.title,4,3,w-8,24,ink,gold,w<355?11:13,flat)
 u.title.text=`${fmt(h.r.min*10)}–${fmt(h.r.max*10)} cm  ·  `+(turn?`L / R ${h.limit}°  ·  pivot ${fmt(h.r.piv*10)} cm`:'Straight ahead')
 if(h.drive)u.title.text=`DRIVE · L/R ${h.limit}° at each mark reached`
 else if(h.stepPath)u.title.text=`${h.stepName} · ${fmt(h.maxStep*10)} cm  ${h.aspectName||''}  ${turn?'L/R '+h.limit+'°':''}`
 const values=['','','','','']
 ids.forEach((i,j)=>{const f=u.fields[i],l=8+j*step;values[i]=f.text||(h.stepPath&&i===0&&h.r.max===0?'0':'');u.labels[i].text=h.drive?`${20*(i+1)} cm`:['MOVE','TURN 1','MOVE','TURN 2','FINISH'][i];style(u.labels[i],l,26,step-4,18,ink,ice,10,flat);style(f,l,45,step-4,37,'#202537','#fff',16,f.textInput.focused?gold:'#698197')})
 const key=JSON.stringify(values);if(u.key!==key){u.error=checkCourse(h,values);u.key=key;h.savedText=values}
 const why=u.error,p=h.path
 style(u.status,4,83,w-8,26,ink,why?'#ffb399':ice,w<360?11:13,flat)
 u.status.text=why||(h.drive?`Roll +10–60 cm · preview at +60 cm`:`${fmt(10*p.len)} cm legal  ·  ${fmt(10*((h.maxStep??h.r.max)-(h.stepPath?parseFloat(values[0].replace(",","."))/10:p.len)))} cm left`)
 style(u.back,7,111,w*.32-8,42,ink,ice);u.back.text='CANCEL'
 style(u.ok,w*.32+3,111,w*.68-10,42,why?ink:'#422d21',why?'#858796':gold,13,why?'#373946':gold);u.ok.text=h.drive&&p.off?'SET COURSE · EXIT RISK':!why&&p.off?'LEAVE TABLE':h.nextLeg?'NEXT LEG':h.order!=null?'SET COURSE':'CONFIRM MOVE'
 if(u.back.press.pressed||u.cancelKey){close();play('click',.5);cancel()}else if((u.ok.press.pressed||u.confirmKey)&&!why){close();play('click',.5);commit(h)}
}
