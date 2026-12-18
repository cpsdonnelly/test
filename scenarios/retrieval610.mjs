// TV p81. Offline rehearsal, distances in cm. Two-player search without hidden dice.
export function retrieval610(r){
 if(r.code!=='90016'||!r.reviewOnly)throw Error('wrong sheet')
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),inside=(p,d=0)=>p.x>=d&&p.x<=180-d&&p.y>=d&&p.y<=120-d
 const hulks=[],searched=new Set(),deployed=[];let carrier=null,drop=null,last=null
 const legal=s=>s&&!s.dead&&!s.hulk&&!s.out&&inside(s)&&s.id!=null
 function place(p){if(hulks.length===6||!inside(p,30)||hulks.some(q=>dist(q,p)<30))throw Error('derelict');hulks.push({...p})}
 function deploy(group){if(hulks.length!==6||!group.length||group.some(s=>!legal(s)||group.some(q=>q.side!==s.side||dist(s,q)>30)||deployed.some(q=>q.side!==s.side&&dist(s,q)<60)))throw Error('deployment');deployed.push(...group.map(s=>({...s})))}
 function search(s,i,roll){if(hulks.length!==6||!legal(s)||carrier||drop||!hulks[i]||searched.has(i)||dist(s,hulks[i])>5||!Number.isInteger(roll)||roll<1||roll>6-searched.size)throw Error('search');searched.add(i);if(roll===1)carrier=s;return roll===1}
 function transfer(s,turn){if(!legal(carrier)||!legal(s)||s.id===carrier.id||carrier.side!==s.side||dist(s,carrier)>5||turn==null||turn===last)throw Error('transfer');last=turn;carrier=s}
 function board(s,target,won){if(won&&legal(s)&&target&&target.id===carrier?.id&&carrier&&s.side!==carrier.side)carrier=s}
 function lose(s,p){if(!carrier||s.id!==carrier.id||!inside(p)||!(s.hulk||s.out))throw Error('loss');drop={...p};carrier=null}
 function recover(s){if(!legal(s)||!drop||dist(s,drop)>5)throw Error('recovery');carrier=s;drop=null}
 const canLeave=s=>!carrier||s.id!==carrier.id&&!(carrier.escort&&s.escort&&s.side===carrier.side&&s.unit!=null&&s.unit===carrier.unit)
 const result=(turns,gone)=>turns>=6||gone?legal(carrier)?carrier.side:'draw':null
 return {place,deploy,search,transfer,board,lose,recover,canLeave,result}
}
