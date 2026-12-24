import {guided,coachLine} from './academyCoach.js'
import {recordDrill23,drillDone23,academyHeading23} from './academyProgress23.js'
// Flight school is a practice layer on the existing solo table, never a scenario credit.
export const lessons586=[null,
 ['Helm','Move 10–20 cm. Fly through the three gates in order. After 10 cm you can turn up to 45°.', 'Three gates cleared. Turn only after the first 10 cm.'],
 ['Port arc','Bring the stationary Murder into the left broadside. Your batteries reach 30 cm. Port is on the left when looking ahead.','Target in the port arc and within 30 cm.'],
 ['Batteries', 'Tap the Murder or FIRE. A closing capital is easier to hit than one moving away or abeam. Near and far range shift the column. Score two hits.', 'Two hits. Firepower becomes dice through the gunnery table. Each die still has to beat or equal the armour.'],
 ['Shields', 'Each absorbed hit leaves a blast marker. Each marker touching the Murder takes down one shield until it moves clear. Every ship fires once a turn, so use both Lunars on the same target before the turn ends.', 'Shields down and a hit through to the hull.'],
 ['Lances & split fire', 'Fast Fire groups your shots. Tap ⚙ → Volley → Select Systems to fire batteries and lances separately. This setting stays on in solo battles.', 'Both weapons fired.'],
 ['Torpedoes', 'Launch in shooting. In the ordnance phase the salvo runs straight before the enemy moves. Turrets fire first. Survivors test armour, bypassing shields.', 'Salvo resolved.'],
 ['Orders', 'One special order per ship. Try Lock On before moving. Roll 2D6 no higher than leadership. On success, hold course, then fire and see the misses rerolled.', 'Lock On volley resolved.'],
 ['Brace', 'The Murder closes and fires. Use Brace for Impact. Success gives a 4+ save past shields and halves your guns. A braced ship gets no special orders on its next turn.', 'Brace drill complete.'],
 ['Winning on points', 'Sink the lone Iconoclast for its full 25 VP. You have two turns. Move straight 10 cm, then fire port batteries and lances. It has one shield and one hull point.', 'Battle complete.'],
 ['Cruiser Clash', 'Two Lunars face a Murder and a Slaughter. Normal AI, eight turns. Here each hull hit earns 1 point, crippling adds 1 and destruction adds 3.', 'Cruiser Clash complete.'],
 ['First Battle', 'Win in four turns for ✓. Navy: two Lunars and a Dauntless. Chaos: two Murders and a Slaughter. Crippling a ship scores a quarter of its value, even if nobody sinks.', 'First Battle complete.'],
 ['Second Battle', 'Commanders give Ld 8 and one fleet reroll. Five Firestorms and three Cobras join you. Move each squadron together. Chaos adds three Idolators and three Infidels.', 'Second Battle complete.'],
 ['Third Battle', 'Mars faces Styx. Select your carrier in shooting and choose Launch Attack Craft. Fighters intercept, bombers attack ships. Reload Ordnance before launching again.', 'Third Battle complete.'],
 ['A Full Turn', 'One Lunar against one Murder, from deployment to the start of your second turn. The coach names each button as you need it.', 'Full turn complete.'],
 ['Movement Orders', 'Practise All Ahead Full, Come to New Heading and Burn Retros. Your crews have Leadership 10 for this lesson. Real crews are usually worse.', 'Movement orders complete.'],
 ['Repairs & Escape', 'Your Lunar is crippled with two critical hits. Try to repair it, then disengage before the Murder reaches you.', 'The Lunar escaped.'],
 ['Close Quarters', 'Ram one Murder, board another and teleport onto the third. You can do all three in one turn. Leadership is 10 for this lesson.', 'Close quarters complete.'],
 ['Terrain & Planets', 'Fly through a gas cloud and an asteroid field, then use a planet’s gravity to turn. Leadership is 10 for this lesson.', 'Terrain complete.'],
 ['Target Priority', 'Choose who to shoot. Fire at the closest enemy, then test your crew to shoot past it. Then move and fire a squadron as one. Leadership is 8.', 'Target priority complete.'],
 ['Carriers', 'Two Dictators launch a bomber strike, a fighter patrol and assault boats. One carries the assault boat refit. Leadership is 10 for this lesson.', 'Carriers complete.'],
 ['Nova Cannon & Mines', 'Fire a nova cannon, send fighters to clear incoming mines and launch your own. A Mars launches the fighters. The Dictator has replaced all its launch bays with mine launchers, so it carries no attack craft. Leadership is 8.', 'Nova cannon and mines complete.'],
]
export const gates586=[[1.45,0],[-.08,0],[-1.73,.55]]
export function group586(n){
 if(guided[n])return guided[n].fleet
 if(n===4)return [[['lunar'],['lunar']],[['murder']]]
 if(n>=11){const fleet=[[['lunar'],['lunar'],['dauntless']],[['murder'],['murder'],['slaughter']]]
 if(n>=12){fleet[0].push(Array(5).fill('firestorm'),Array(3).fill('cobra'));fleet[1].push(Array(3).fill('idolator'),Array(3).fill('infidel'))}
 if(n>=13){fleet[0].push(['mars']);fleet[1].push(['styx'])}
 return fleet}
 if(n===9)return [[['lunar']],[['iconoclast']]]
 if(n===10)return [[['lunar'],['lunar']],[['murder'],['slaughter']]];return [[['lunar']],[['murder']]]}
export function fleets586(n,cmd,names,split=false){return (split?[[["lunar"]],[["murder"],["murder"]]]:group586(n)).map((rows,t)=>{
 const used={};const units=rows.map((row,i)=>{const ships=row.map(c=>{const j=used[c]||0;used[c]=j+1;return [c,names[c]?.[j]||c[0].toUpperCase()+c.slice(1)+' '+(j+1)]});return {name:ships.length>1?ships[0][0].toUpperCase()+' wing':ships[0][1],ships,up:[],slot80:i}})
 return {side:t?'CHAOS':'IMPERIAL NAVY',list:t?'incursion':'gothic',units,cmd:n>=12&&n<=13?{...cmd[t],aboard:units[n===13?units.length-1:0].ships[0][1]}:null}
})}
export function position586(n,u,i,N){if(guided[n])return guided[n].place[u.team][i];if(n===4&&!u.team)return [i?.6:-.6,-1.25,Math.PI/2];if(n===7)return position586(3,u,i,N);if(n>=3&&n<=5)return u.team?[0,1.25,0]:[0,-1.25,Math.PI/2];if(n===8)return u.team?[-1.5,1.3,-Math.PI/2]:[0,-1,Math.PI/2];if(n>=12)return [(u.team?-1:1)*(i>=3&&i<=4?2.15:3.75),[-.72,.72,-2.16,-1.15,1.15,2.16][i],Math.PI*(u.team?-.5:.5)];if(n===9)return u.team?[0,1.2,0]:[1,0,Math.PI/2];if(n>=10)return [(u.team?-1:1)*3.7,(i-(N-1)/2)*(N>4?1.21:1.5),Math.PI*(u.team?-.5:.5)];if(n===6)return u.team?[-1,0,Math.PI]:[1.55,0,Math.PI/2];if(n===2)return u.team?[-1.4,1.75,-Math.PI/2]:[2,0,Math.PI/2];return [u.team?-2.5:3,u.team?-2.4:0,Math.PI*(u.team?-.5:.5)]}
export function card586(A,ui,put,plate,action){
 const [ax,ay,W,H]=canvas.safeArea,w=Math.min(418,W-74),l=ax+(W-w-52)/2,small=H<505
 let used=0;const item=(title,y,h,fn=null,x=l,b=w,lit=false,extra='')=>{
 const i=used++;let o=ui[i];if(!o){o=ui[i]=spawn({text:'',style:'display:none;',press:{}});globalThis.bfgBoxes.push(o)}
 put(o,'text',title);put(o,'style',plate+`position:absolute;left:${x}px;top:${y}px;width:${b}px;height:${h}px;z-index:${65+i};display:flex;align-items:center;justify-content:center;white-space:pre-wrap;text-align:center;padding:3px 7px;font:bold ${small?12:14}px/1.26 Georgia;color:${lit?'#ffdf85':'#c0dfec'};${lit?'background:#3d2a19;border-color:#d3a051;':''}${fn?'&:active{background:#634529}':'pointer-events:none;'}${extra}`)
 if(fn&&(globalThis.deckPress1046?.(o)??o.press.pressed))action(fn)
 }
 if(A){recordDrill23(A);const n=A.n,lesson=lessons586[n],base=ay+H-54,half=(w-6)/2
 if(A.page){
  const full=A.page==='index',done=A.page==='done',y=ay+H/2-(full?145:139)
  item('',0,canvas.height,'block',0,canvas.width,false,'background:#060c19cf;border:none;')
  if(full){const from=A.tab*5+1;item(academyHeading23(lessons586),y,40,null,l,w,true)
   for(let j=0;j<5;j++){const k=from+j;if(lessons586[k]){
    const complete=drillDone23(k)
    item(String(k).padStart(2,'0')+'     '+lessons586[k][0]+(complete?'    ✓':''),y+46+j*40,37,'pick'+k,l,w,k===n,complete?'color:#a6f1c7;border-color:#639e84;':'')
   }}
   const more=lessons586.length>6;item('◂ BACK',ay+10,35,'home',ax+10,80);if(more)item('PAGE '+(A.tab+1)+' / '+Math.ceil((lessons586.length-1)/5)+'    ›',y+251,40,'tab',l,w)
  }else{
   item((done&&!A.repeat?'✓  ':'')+String(n).padStart(2,'0')+'    /    '+lesson[0].toUpperCase(),y,42,null,l,w,true)
   item(done?A.report||lesson[2]:lesson[1]+(n===11?'\n\nAcademy credit only':'\n\nPractice only · no medals or wins'),y+44,137,null,l,w,false,'font-size:'+Math.min(small?12:14,w/21)+'px;')
   const last=done&&!A.repeat&&n===lessons586.length-1,side=Math.min(94,(w-10)*.29)
   item('TITLE',y+185,44,'home',l,last?half:side)
   if(!last)item('◂ BACK',y+185,44,'list',l+side+5,side)
   const off=last?half+6:2*side+10
   if(n===11&&!done){item('CHOOSE SIDE ↓',y+185,44,null,l+off,w-off);item('IMPERIAL NAVY',y+232,44,'navy',l,half,true);item('CHAOS',y+232,44,'chaos',l+half+6,half,true)}
   else item(A.repeat?'TRY AGAIN':last?'LESSONS':done?'NEXT   ›':'BEGIN   ›',y+185,44,A.repeat?'retry':last?'list':done?'next':'begin',l+off,w-off,true)
   if(n===5&&!A.split1311)item('PRACTISE SPLIT FIRE  ·  2 TARGETS',y+232,39,'split1311',l,w,true)
   else if(done&&!A.repeat)item('↶   RETRY',y+232,39,'retry')
  }
 }else if(A.early){
   const y=ay+5,narrow=w<370,name=n+'   /   '+lesson[0].toUpperCase(),side=narrow?(w-8)/3:62
   item('TITLE',y,36,'home',l,side)
   item('◂ BACK',y,36,'list',l+side+4,side)
   if(!narrow)item(name,y,36,null,l+side*2+8,w-side*3-12,true,n===5?'font-size:12px;':'')
   item('RESET',y,36,'retry',l+w-side,side)
   const indent=n===5&&l<ax+54?ax+54-l:0
   item((narrow?name+'\n':'')+A.note,y+40,narrow?88:small?48:65,null,l+indent,w-indent,false,'background:#111a29e6;'+(n===5||narrow?'font-size:12px;':''))
   A.keys.forEach(([label,key],j)=>{const b=(w+6)/A.keys.length;item(label,base,46,key,l+j*b,b-6,j===A.keys.length-1)})
   if(A.detail)item(A.detail,base-(small?44:82),small?41:76,null,l,w,false,'background:#141222eb;')
 }else{
   item('LIST',45,35,'list',ax+55,54,false,'font-size:12px;')
   if(guided[n]){
    // Upright phone: under the top buttons. Sideways: a short strip above ORDERS. Desk: beside the table.
    const tall=W<=700,[y,b,h,font]=tall?[168,W-76,124,12]:small?[H*.37,430,H*.17,10.5]:[96,270,190,13]
    item(coachLine(A,tall?'tall':small?'wide':'desk'),ay+y,h,null,ax+10,b,true,'pointer-events:none;background:#141222eb;font-size:'+font+'px;')
   }
 }
 }
 for(let j=used;j<ui.length;j++)put(ui[j],'style','display:none;')
}
