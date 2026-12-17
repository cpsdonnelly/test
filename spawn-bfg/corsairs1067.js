// Magazine 1 pp30–31. Private practice. Provisional XR substitutions: audit/savi-guesses 1067.
export const ports1067=['Anchor','Vesper','Cinder','Morrow','Geth','Spindle','Crown','Bell','Haven','Veil','Lumen','Bastion']
export function linked1067(a,b){return Math.abs((a%4)-(b%4))+Math.abs((a>>2)-(b>>2))===1}
export function rim1067(w){return ports1067.map((_,i)=>i).filter(i=>!w.own.includes(i)&&w.own.some(j=>linked1067(i,j)))}
export function approach1067(w){const options=rim1067(w)
 if(!options.length)return null
 // Never inspect a hidden base when making Navy decisions.
 const score=i=>w.known?-Math.abs((i%4)-(w.base%4))-Math.abs((i>>2)-(w.base>>2)):ports1067.filter((_,j)=>linked1067(i,j)&&!w.own.includes(j)).length
 return options.sort((a,b)=>score(b)-score(a))[0]}
export function bonus1067(w){return Number(!w.known)+Number(w.own.length>0)}
export function multiplier1067(r){return r>=40?3:r>=25?2:1}
export function initiative1067(w,roll){const mod=bonus1067(w);for(let i=0;i<40;i++){
 const navy=[roll(),roll()].sort((x,y)=>y-x),raiders=[roll()+mod,roll()+mod].sort((x,y)=>y-x),diff=navy[0]-raiders[0]||navy[1]-raiders[1]
 if(diff)return {atk:diff>0?w.navy:1-w.navy,line:'Navy '+navy.join('/')+' · Pirates '+raiders.join('/')+' (+'+mod+')'}
 }return {atk:1-w.navy,line:'Tied · pirates attack'}}
export function line1067(w){return 'Renown · Navy '+w.renown[w.navy]+' / Pirates '+w.renown[1-w.navy]+'\n'+w.own.length+'/12 Imperial · '+(w.known?'Base: '+ports1067[w.base]:'Base hidden')}
export function score1067(w,win,points,fallen,baseWin,concede){
 const p=1-w.navy,dead=new Set(fallen)
 for(let i=0;i<2;i++){
 const losses=w.rosters[i].filter(s=>dead.has(s.id));w.rosters[i]=w.rosters[i].filter(s=>!dead.has(s.id))
 const change=Math.ceil(Math.max(0,points[i])/100)+(win==null?0:win===i?w.kind==='Raid'?1:2:-1)-losses.filter(s=>!s.escort).length
 w.renown[i]=Math.max(1,w.renown[i]+change)+Number(i===p)
 }
 w.games++
 w.end=concede?(w.navy===0?'Pirates':'Navy')+' win · conceded':baseWin?'Navy wins · base destroyed':!w.rosters[p].length&&!w.rosters[w.navy].length?'Draw · both fleets lost':!w.rosters[p].length?'Navy wins · pirates annihilated':!w.rosters[w.navy].length?'Pirates win · Navy annihilated':w.renown[p]>50?'Pirate king · over 50 renown':''
 return w.end
}
// Historical class manifest unspecified: balanced 2000 / 1500 including command.
export function start1067(navy,base,start,pts,escort,raiders='incursion'){
 const rosters=[0,1].map(team=>(team===navy?
 [['dictator',1],['dominator',1],['lunar',2],['gothic',2],['dauntless',4],['cobra',6],['sword',6]]:
 raiders==='greentide'?[['terrorship',2],['killkroozer',4],['onslaught',10],['savage',6],['brute',2]]:raiders==='corsair'?[['eclipse',2],['shadow',2],['aconite',2],['nightshade',4],['hemlock',3]]:
 [['devastation',2],['carnage',2],['murder',2],['slaughter',1],['iconoclast',5],['infidel',2]]).flatMap(([cls,n])=>Array.from({length:n},(_,i)=>({id:team+':'+cls+':'+i,cls,pts:pts[cls],escort:!!escort(cls)}))))
 return {base,navy,raiders,rosters,own:[start],known:false,renown:[1,1],games:0,strikes:0}
}
// Maximise points in legal-sized divisions, preferring more surviving capitals as a tie break.
export function taskforce1067(w,team,cap,reserve=0){
 const list=team===w.navy?'gothic':w.raiders||'incursion',ork=list==='greentide',fee=ork?40:50
 const pool=[...w.rosters[team]].sort((a,b)=>Number(!!b.marine1087)-Number(!!a.marine1087)),limit=cap-reserve,rows=new Map([['0:0:0',{v:0,group:[],esc:0,lead:false,caps:0}]])
 // Equal points alone are not interchangeable: a partial squadron or an allied
 // capital can block a complete group or a native commander at the same cost.
 const need=(ork||list==='corsair')&&pool.filter(s=>s.escort).length>=3
 for(const s of pool)for(const a of Array.from(rows.values())){
 const v=a.v+s.pts;if(v>limit)continue
 const esc=need?Math.min(3,a.esc+Number(s.escort)):0,lead=a.lead||(!s.escort&&!s.marine1087),caps=a.caps+Number(!s.escort),key=v+':'+esc+':'+Number(lead)
 if(!rows.has(key)||rows.get(key).caps<caps)rows.set(key,{v,esc,lead,caps,group:a.group.concat(s)})
 }
 let pick=[],best=0,cmd=false
 for(const {v,group,esc,lead} of rows.values()){if(esc>0&&esc<3)continue;const flag=lead&&v>=(ork?460:list==='corsair'?701:700),cost=v+fee*flag
 if(cost<=limit&&cost>best){pick=group;cmd=flag;best=cost}}
 const caps=pick.filter(s=>!s.escort).sort((a,b)=>Number(!!a.marine1087)-Number(!!b.marine1087)||b.pts-a.pts),esc=pick.filter(s=>s.escort),groups=caps.map(s=>[s]);while(esc.length)groups.push(esc.splice(0,Math.ceil(esc.length/Math.ceil(esc.length/6))))
 return {team,cmd,list,adm:cmd?{u:0,s:0}:null,units:groups.map(a=>({ships:a.map(s=>s.cls),ids1067:a.map(s=>s.id),support66:a[0].marine1087?"crusade":undefined,up:[]}))}
}
// Magazine 1: permanent ships, not free detachments. XR Appendix 1 ship results only.
export function relief1087(w,pts,roll){if(!w.games||w.appeal1087===w.games||w.end)return ''
 w.appeal1087=w.games;const check=roll();if(check<5)return 'Marine appeal '+check+' · needs 5+'
 const v=roll()+roll();if(v>4)return 'Support '+v+' · no ships granted'
 const cls=v===2?'smbarge':'smstrike',n=v===3?2:1
 for(let i=0;i<n;i++)w.rosters[w.navy].push({id:'relief:'+w.games+':'+i,cls,pts:pts[cls],escort:false,marine1087:true})
 return 'Support '+v+' · '+n+(v===2?' battle barge':' strike cruiser'+(n===2?'s':''))+' · '+n*pts[cls]+' pts'
}
