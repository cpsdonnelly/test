// Flight school is a practice layer on the existing solo table, never a scenario credit.
export const lessons586=[null,
 ['Helm','Move 10–20 cm. Fly through the three gates in order. After 10 cm you can turn up to 45°.', 'Three gates cleared. Turn only after the first 10 cm.'],
 ['Port arc','Bring the stationary Murder into the left broadside. Your batteries reach 30 cm. Port is on the left when looking ahead.','Target in the port arc and within 30 cm.'],
 ['Batteries', 'Tap the Murder or FIRE. A closing capital is easier to hit than one moving away or abeam. Near and far range shift the column. Score two hits.', 'Two hits. Firepower becomes dice through the gunnery table. Each die still has to beat or equal the armour.'],
 ['Shields', 'Each absorbed hit leaves a blast marker. Each marker touching the Murder suppresses one shield. Fire through markers shifts the column right. Keep firing until the hull takes damage.', 'Shields down and a hit through to the hull.'],
 ['Lances & split fire', 'Fast Fire groups your shots. Tap ⚙ → Volley → Select Systems to fire batteries and lances separately. This setting stays on in solo battles.', 'Both weapons fired.'],
 ['Torpedoes', 'Launch in shooting. In the ordnance phase the salvo runs straight before the enemy moves. Turrets fire first. Survivors test armour, bypassing shields.', 'Salvo resolved.'],
 ['Orders', 'One special order per ship. Try Lock On before moving. Roll 2D6 no higher than leadership. On success, hold course and reroll misses.', 'Lock On check resolved.'],
 ['Brace', 'The Murder closes and fires. Use Brace for Impact. Success gives a 4+ save past shields and halves your guns. Hull damage may cause criticals. At half hull you’re crippled.', 'Brace drill complete.'],
 ['Winning on points', 'Sink the lone Iconoclast for its full 25 VP. You have two turns. Move straight 10 cm, then fire port batteries and lances. It has one shield and one hull point.', 'Battle complete.'],
 ['Cruiser Clash', 'Two Lunars face a Murder and a Slaughter. Normal AI, 10 turns. Here each hull hit earns 1 point, crippling adds 1 and destruction adds 3.', 'Cruiser Clash complete.'],
 ['First Battle', 'Four turns only. Two Lunars and a Dauntless against two Murders and a Slaughter. Crippling a ship scores a quarter of its value, even if nobody sinks.', 'First Battle complete.'],
 ['Second Battle', 'Commanders give Ld 8 and one fleet reroll. Five Firestorms and three Cobras join you. Move each squadron together. Chaos adds three Idolators and three Infidels.', 'Second Battle complete.'],
 ['Third Battle', 'Mars faces Styx. Select your carrier in shooting and choose Launch Attack Craft. Fighters intercept, bombers attack ships. Reload Ordnance before launching again.', 'Third Battle complete.'],
]
export const gates586=[[1.45,0],[-.08,0],[-1.73,.55]]
export function group586(n){
 if(n>=11){const fleet=[[['lunar'],['lunar'],['dauntless']],[['murder'],['murder'],['slaughter']]]
 if(n>=12){fleet[0].push(Array(5).fill('firestorm'),Array(3).fill('cobra'));fleet[1].push(Array(3).fill('idolator'),Array(3).fill('infidel'))}
 if(n>=13){fleet[0].push(['mars']);fleet[1].push(['styx'])}
 return fleet}
 if(n===9)return [[['lunar']],[['iconoclast']]]
 if(n===10)return [[['lunar'],['lunar']],[['murder'],['slaughter']]];return [[['lunar']],[['murder']]]}
export function fleets586(n,cmd,names,split=false){return (split?[[["lunar"]],[["murder"],["murder"]]]:group586(n)).map((rows,t)=>{
 const used={};const units=rows.map((row,i)=>{const ships=row.map(c=>{const j=used[c]||0;used[c]=j+1;return [c,names[c]?.[j]||c+' '+(j+1)]});return {name:ships.length>1?ships[0][0].toUpperCase()+' wing':ships[0][1],ships,up:[],slot80:i}})
 return {side:t?'CHAOS':'IMPERIAL NAVY',list:t?'incursion':'gothic',units,cmd:n>=12?{...cmd[t],aboard:units[n===13?units.length-1:0].ships[0][1]}:null}
})}
export function position586(n,u,i,N){if(n>=3&&n<=5)return u.team?[0,1.25,0]:[0,-1.25,Math.PI/2];if(n===8)return u.team?[-1.5,1.3,-Math.PI/2]:[0,-1,Math.PI/2];if(n>=12)return [(u.team?-1:1)*(i>=3&&i<=4?2.15:3.75),[-.72,.72,-2.16,-1.15,1.15,2.16][i],Math.PI*(u.team?-.5:.5)];if(n===9)return u.team?[0,1.2,0]:[1,0,Math.PI/2];if(n>=10)return [(u.team?-1:1)*3.7,(i-(N-1)/2)*(N>4?1.21:1.5),Math.PI*(u.team?-.5:.5)];if(n===6)return u.team?[-1,0,Math.PI]:[1.55,0,Math.PI/2];if(n===2)return u.team?[-1.4,1.75,-Math.PI/2]:[2,0,Math.PI/2];return [u.team?-2.5:3,u.team?-2.4:0,Math.PI*(u.team?-.5:.5)]}
export function card586(A,ui,put,plate,action){
 const [ax,ay,W,H]=canvas.safeArea,w=Math.min(418,W-74),l=ax+(W-w-52)/2,small=H<505
 let used=0;const item=(title,y,h,fn=null,x=l,b=w,lit=false,extra='')=>{
 const i=used++;let o=ui[i];if(!o){o=ui[i]=spawn({text:'',style:'display:none;',press:{}});globalThis.bfgBoxes.push(o)}
 put(o,'text',title);put(o,'style',plate+`position:absolute;left:${x}px;top:${y}px;width:${b}px;height:${h}px;z-index:${65+i};display:flex;align-items:center;justify-content:center;white-space:pre-wrap;text-align:center;padding:3px 7px;font:bold ${small?12:14}px/1.26 Georgia;color:${lit?'#ffdf85':'#c0dfec'};${lit?'background:#3d2a19;border-color:#d3a051;':''}${fn?'&:active{background:#634529}':'pointer-events:none;'}${extra}`)
 if(fn&&o.press.pressed)action(fn)
 }
 if(A){const n=A.n,lesson=lessons586[n],base=ay+H-54,half=(w-6)/2
 if(A.page){
  const full=A.page==='index',done=A.page==='done',y=ay+H/2-(full?145:139)
  item('',0,canvas.height,'block',0,canvas.width,false,'background:#060c19cf;border:none;')
  if(full){const from=A.tab*5+1;item('NAVAL ACADEMY    /    PRACTICE',y,40,null,l,w,true)
   for(let j=0;j<5;j++){const k=from+j;if(lessons586[k])item(String(k).padStart(2,'0')+'     '+lessons586[k][0],y+46+j*40,37,'pick'+k,l,w,k===n)}
   const more=lessons586.length>6;item('TITLE',y+251,40,'home',l,more?half:w);if(more)item('PAGE '+(A.tab+1)+' / '+Math.ceil((lessons586.length-1)/5)+'    ›',y+251,40,'tab',l+half+6,half)
  }else{
   item((done&&!A.repeat?'✓  ':'')+String(n).padStart(2,'0')+'    /    '+lesson[0].toUpperCase(),y,42,null,l,w,true)
   item(done?A.report||lesson[2]:lesson[1]+'\n\nPractice only · no medals or wins',y+44,137,null,l,w,false,'font-size:'+Math.min(small?12:14,w/21)+'px;')
   item(done&&n===lessons586.length-1?'TITLE':'LESSONS',y+185,44,done&&n===lessons586.length-1?'home':'list',l,half);item(A.repeat?'TRY AGAIN':done?(n+1<lessons586.length?'NEXT   ›':'LESSONS'):'BEGIN   ›',y+185,44,A.repeat?'retry':done?(n+1<lessons586.length?'next':'list'):'begin',l+half+6,half,true)
   if(n===5&&!A.split1311)item('PRACTISE SPLIT FIRE  ·  2 TARGETS',y+232,39,'split1311',l,w,true)
   else if(done&&!A.repeat)item('↶   RETRY',y+232,39,'retry')
  }
 }else if(A.early){
   const y=ay+5;item('‹  LIST',y,36,'list',l,68);item(n+'   /   '+lesson[0].toUpperCase(),y,36,null,l+71,w-147,true);item('RESET',y,36,'retry',l+w-73,73)
   item(A.note,y+40,small?48:65,null,n===5?l+48:l,n===5?w-48:w,false,'background:#111a29e6;'+(n===5?'font-size:12px;':''))
   A.keys.forEach(([label,key],j)=>{const b=(w+6)/A.keys.length;item(label,base,46,key,l+j*b,b-6,j===A.keys.length-1)})
   if(A.detail)item(A.detail,base-(small?44:82),small?41:76,null,l,w,false,'background:#141222eb;')
 }
 }
 for(let j=used;j<ui.length;j++)put(ui[j],'style','display:none;')
}
