import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const dir=mkdtempSync('/tmp/bfg-'), root=pathToFileURL(process.cwd()+'/').href
Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'bench'}})
let src=readFileSync('game.js','utf8').replace("=>typeof id===","=>id.units?id:typeof id===").replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
// Record the actual winning seat, including same-faction battles and non-VP missions.
src=src.replace('const winName = (team) => {','const winName = (team) => { if(globalThis.bfgBench)return "SEAT"+team;');
src=src.replace("function newGame() {","function newGame() { clock=0;");
if(process.env.ADMIRAL)src=src.replace('function score(s,x,z,yaw){const v=normal75(s,x,z,yaw);','function score(s,x,z,yaw){const v=normal75(s,x,z,yaw)+globalThis.labMove(s,x,z,yaw,G);').replace('async function aiTurn(team,pass) {','async function aiTurn(team,pass) {if(!pass)globalThis.labState(G,team);');
writeFileSync(dir+'/a.mjs',src+`\nexport {LISTS,SCENS,buildWhy,buildPts,ownerFleet,defaultBuild,fixAdm,isEsc,newGame,scenarioPhase,G,CLASSES,POINTS};export function setup(g){G=g}`)
const a=await import(dir+'/a.mjs')
// Offline only. node curriculum.mjs audit | run COUNT [normal,ev] [epoch] [ledger path] [scenario]
import {appendFileSync,existsSync,rmSync} from 'node:fs'
rmSync(dir,{recursive:true});const [action='audit',count='200',agents='normal,normal',epoch='1',file='/tmp/admiral.ndjson',filter]=process.argv.slice(2)
const ids=Object.keys(a.LISTS),sizes=[500,700,750,800,1000,1200,1250,1500,2000,3000],copy=x=>JSON.parse(JSON.stringify(x));
const seed=s=>{let n=2166136261;for(let c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const opts=ids.flatMap(id=>[id,...Array.from({length:id==='kabal5'?3:id==='explorator'?2:a.ownerFleet(0,id)?1:0},(_,i)=>id+':'+(i+1))]);
const scripted=['hidden','alien135','pelu','mach','surprise136'];const cache=new Map(),errors=new Map();
function context(scen,atk,cap){a.SCENS.fleet.limit=cap||1000;a.setup({scen,atk,auto:true})}
function preset(team,key){const [id,p]=key.split(':');return p?a.ownerFleet(team,id,+p):a.defaultBuild(team,id,true)}
// Draw a varied subset from actual fitted units plus fresh native hulls. Knapsack near cap, then full game muster (never waive list-specific restrictions).
function draw(team,id,limit,scen,atk){const key=[scen,atk,team,id,limit].join('/');if(cache.has(key))return cache.get(key);
 context('fleet',atk,1000);const base=preset(team,id),L=a.LISTS[id];context(scen,atk,scen==='fleet'?limit:null);
 const rand=seed((globalThis.drawEpoch||epoch)+key),pick=v=>v[Math.floor(rand()*v.length)],out=[],seen=new Set();let reason='no close build';
 for(let attempt=0;attempt<(id==='expedition'?1600:240)&&out.length<4;attempt++){
 let b=copy(base);delete b.owner; b.rank=0;if(id==='expedition'&&attempt>=240)b.originRT=1; b.cmd=limit>=750||rand()<.35; b.units=[];b.adm=null;
 const money=limit-a.buildPts(b),pool=base.units.concat(L.ships.filter(h=>!a.isEsc(h)).map(h=>({ships:[h]})));
 for(const h of L.ships)if(a.isEsc(h))pool.push({ships:Array((L.esc?.[0]||2)+Math.floor(rand()*3)).fill(h)});
 let left=money;
 if(id==='vanguard4')for(let z=0;z<6;z++){
 const n=Math.floor(rand()*5),ships=Array(n).fill('kraken');for(let h=n*2;h<6+z;h++)ships.push('vdrone');pool.push({ships})}
 for(let j=0;j<65&&left>0;j++){const u=pick(pool);b.units.push(u);let rest=limit-a.buildPts(b);if(rest<0)b.units.pop();else left=rest}
 if(left>Math.max(25,limit*.05))continue;
 a.fixAdm(b);const err=a.buildWhy(b);if(err){reason=err;continue}
 const sig=v=>v.units.map(u=>JSON.stringify([u.ships,u.up])).sort().join(';');const stamp=sig(b);if(seen.has(stamp)||stamp===sig(base))continue;seen.add(stamp);out.push(copy(b))
 }
 if(!out.length)errors.set(key,reason);cache.set(key,out);return out}
function* matrix(){for(const scen of Object.keys(a.SCENS))for(const atk of [0,1]){context(scen,atk,1000);
 if(filter&&filter!==scen)continue;const S=a.SCENS[scen],caps=[0,1].map(t=>S.limits?S.limits[t===atk?'atk':'def']:S.limit||1000);
 yield {scen,atk,kind:'native',caps};if(scripted.includes(scen)||['clash','chance'].includes(scen))continue;
 const choices=t=>scen==='iyanden'&&t!==atk?['craftworld']:scen==='parol132'?[t===atk?'greentide':'gothic']:scen==='daemon131'&&t!==atk?['incursion','crusade13']:scen==='convoy'&&t!==atk?ids.filter(id=>a.LISTS[id].fac!=='tyranids'):ids;
 for(const n of scen==='fleet'?sizes:[null]){const c=n?[n,n]:caps;
 for(const kind of ['random','preset','cross0','cross1']){
 const k=[0,1].map(t=>kind==='preset'||kind==='cross'+t);if(k.some((p,t)=>p&&c[t]!==1000))continue;
 const pool=t=>k[t]?opts.filter(x=>choices(t).includes(x.split(':')[0])):choices(t);
 for(const l of pool(0))for(const r of pool(1))yield {scen,atk,caps:c,kind,keys:[l,r],k}
 }}}
}
const jobId=j=>[epoch,j.scen,j.atk,j.caps.join('-'),j.kind,...j.keys||[]].join('/');
function materialize(j){const {scen,atk,kind,caps,keys,k}=j;context(scen,atk,scen==='fleet'?caps[0]:1000);const S=a.SCENS[scen];
 if(scripted.includes(scen))return {script:true};
 const v=[0,1].map(t=>kind==='native'?[a.defaultBuild(t)]:k[t]?[preset(t,keys[t])]:draw(t,keys[t],caps[t],scen,atk));
 context(scen,atk,scen==='fleet'?caps[0]:1000);if(v.some(r=>!r.length))return {gap:'generator'};
 let gap='uneven',best=Infinity,choice;const rand=seed(jobId(j));for(const x of v[0])for(const y of v[1]){
 const lists=[x,y],pts=lists.map(a.buildPts);a.G.build={lists};const issue=a.buildWhy(x)||a.buildWhy(y);if(issue){gap=issue;continue}
 const diff=Math.abs(pts[0]-pts[1]);if(caps[0]===caps[1]&&kind!=='native'&&diff>10)continue;
 const cost=(caps[0]===caps[1]?diff:0)+rand();if(cost<best){best=cost;choice={lists,pts}}}
 return choice||{gap}}
const mixed=process.env.CAMPAIGN_TRIAL==="1";
const training=process.env.ADMIRAL?JSON.parse(readFileSync(process.env.ADMIRAL,'utf8')):null;
let traces=[],genome=0,labSide=0;
function features(s,x,z,yaw,g){let near=150,threat=0,power=0,cover=0;const arc=(a,b,c,d,r)=>{const t=Math.atan2(-(c-a),-(d-b))-r,f=Math.cos(t);return f>.707?'front':f<-.707?'rear':Math.sin(t)>0?'left':'right'};
const dmg=(u,b,d)=>u.weapons.reduce((n,w)=>n+((w.arcs||[w.arc]).includes(b)&&d<=w.range?((w.fp||0)*.25+(w.lance||0)):0),0);
for(const t of g.ships)if(!t.dead&&!t.off&&t.team!==s.team&&!!t.low===!!s.low){const d=Math.hypot(t.x-x,t.z-z)*10;near=Math.min(near,d);power=Math.max(power,dmg(s,arc(x,z,t.x,t.z,yaw),d));threat+=dmg(t,arc(t.x,t.z,x,z,t.yaw),d);if(arc(x,z,t.x,t.z,yaw)==='front')cover+=((s.armorFront||5)-s.armor)||0}
const hazard=g.terrain.some(t=>['rocks','rift'].includes(t.kind)&&Math.hypot(x-t.x,z-t.z)<(t.a||0)+.3);return [power/5,Math.min(3,threat/7),near/60,cover/4,Number(hazard),Number(g.salvos.some(t=>t.team!==s.team&&Math.hypot(x-t.x,z-t.z)<1.8)),Math.min(4,threat/Math.max(1,s.hp+(s.shields||0)))*(s.pts||a.POINTS[s.cls]||0)/300,Math.min(2,power/5)*Math.min(1,s.hp/s.maxHp),Math.max(0,Math.min(3,threat/5)-(s.shields||0)/3),Math.min(2,power/5)*(s.ld||0)/10]}
globalThis.labMove=(s,x,z,yaw,g)=>{if(s.team!==labSide)return 0;return features(s,x,z,yaw,g).reduce((n,v,i)=>n+v*(training.population[genome][i]+training.value[i]*.25),0)};
globalThis.labState=(g,t)=>{if(t!==labSide)return;const row=training.value.map(()=>0);for(const s of g.ships)if(!s.dead&&!s.off)features(s,s.x,s.z,s.yaw,g).forEach((v,i)=>row[i]+=v*(s.team===t?1:-1)/10);traces.push(row)};
const history=existsSync(file)?readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[],done=new Set(history.filter(h=>h.result).map(h=>h.id));const stats={},gaps={},jobs=[];const policies=agents.split(',');if(policies.length!==2||policies.some(p=>!['normal','ev','reply','audit'].includes(p)))throw Error('unavailable policy; ev is local proxy only');
for(const j of matrix()){const id=jobId(j)+'/'+agents+(training?(mixed?'/objective3-':'/pilot-')+training.generation:'');if(done.has(id))continue;if(action==='manifest'){Math.random=seed(jobId(j));const m=materialize(j);console.log(JSON.stringify({id,j,...m}));continue}const r=stats[j.scen]??={ready:0,blocked:0};if(action==='audit'){Math.random=seed(jobId(j));const m=materialize(j);if(m.gap){r.blocked++;gaps[m.gap]=(gaps[m.gap]||0)+1}else r.ready++}else jobs.push({j,id,rank:seed(jobId(j))()})}
if(action==='audit')console.log(JSON.stringify({epoch,lists:ids.length,presets:opts.length,stats,gaps,missing:[...errors],completed:done.size},null,2));
if(action==='run'){
 jobs.sort((x,y)=>x.rank-y.rank);
 if(training&&mixed){
 // Spread the first hundred fixtures across missions before repeating. Always swap the pilot, never swap the story.
 const buckets=new Map();for(const job of jobs){const key=job.j.scen;if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(job)}
 jobs.length=0;let n=0;const seen=new Set(history.map(x=>x.id));
 // One legal example at every Fleet Battle size before repeating a size.
 const line=buckets.get('fleet');if(line){const by=new Map();for(const job of line){const cap=job.j.caps[0];if(!by.has(cap))by.set(cap,[]);by.get(cap).push(job)}
 const extra=[];for(const group of by.values()){const i=group.findIndex(q=>{Math.random=seed(jobId(q.j));return !materialize(q.j).gap});if(i>=0)extra.push(group.splice(i,1)[0])}
 buckets.set('fleet',[...extra.splice(0,1),...Array.from(by.values()).flat()]);buckets.set('supplement',extra)}
 const cursors=new Map();
 for(let i=0;n<100&&i<100;i++)for(const pool of buckets.values()){
 if(n>=100)break;let q;let slot=cursors.get(pool)||0;
 while(slot<pool.length){const next=pool[slot++];Math.random=seed(jobId(next.j));if(!materialize(next.j).gap){q=next;break}}
 cursors.set(pool,slot);if(!q)continue;
 if(pool===buckets.get('supplement')){if(i===0){cursors.set(pool,0);continue}if(i===1){for(const other of pool.slice(1)){for(let seat=0;seat<2;seat++){const id=other.id+'/'+seat;if(!seen.has(id))jobs.push({...other,id,seat,candidate:n%10})}n++}cursors.set(pool,pool.length)}}
 for(let seat=0;seat<2;seat++){const id=q.id+'/'+seat;if(!seen.has(id))jobs.push({...q,id,seat,candidate:n%10})}n++}
 }
 let total=0;
 for(const {j,id,seat,candidate} of jobs){if(total>=+count)break;Math.random=seed(jobId(j));const m=materialize(j);if(m.gap)continue;
 if(training&&mixed){genome=candidate;labSide=seat;traces=[];Math.random=seed(jobId(j)+"/battle")}else if(training){if(j.scen!=='fleet'||!m.lists)continue;const index=history.filter(q=>q.result&&q.id.startsWith(epoch+'/')&&q.id.endsWith((mixed?'/objective3-':'/pilot-')+training.generation)).length+total;genome=Math.floor(index/2)%training.population.length;labSide=index%2;traces=[]}
 const B=globalThis.bfgBench={scen:j.scen,left:1,lists:m.lists,trials:policies.map(p=>['reply','audit'].includes(p)?4:0),boundSearch:!policies.includes('audit'),auditWidth:policies.includes('audit')?5:0};globalThis.bfgAtk=j.atk;globalThis.bfgMind=policies.map(p=>p==='ev'?'ev':'heur');a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));if(!B.done)console.log(a.G.phase,a.G.turn,a.G.prompt?.title,a.G.log);if(!B.done)throw Error('incomplete '+id);
 const winner=/^SEAT([01]) WINS/.exec(a.G.result);if(training&&mixed&&!winner&&a.G.result!=='STALEMATE')throw Error(a.G.result);
 appendFileSync(file,JSON.stringify({id,j,...m,winner:winner?+winner[1]:null,learning:training?{objective:mixed,generation:training.generation,genome,labSide,traces}:undefined,trial:B.tactical,result:B.games[0],outcome:a.G.result,detail:a.G.resultSub,ships:a.G.ships.map(s=>[s.team,s.cls,s.pts,s.hp,s.dead])})+'\n');total++;console.log(total,id,a.G.result)
 }}
if(action==='worker'){
 const {parentPort}=await import('node:worker_threads');const groups=new Map();for(const {j} of jobs){const key=j.scen==='fleet'?j.scen+j.caps[0]:j.scen;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(j)}const sets=[...groups.values()];jobs.length=0;
 let weights=[];globalThis.labMove=(s,x,z,yaw,g)=>{const w=weights[s.team];return w?features(s,x,z,yaw,g).reduce((n,v,i)=>n+v*w[i],0):0};
 parentPort.on('message',async({epoch,slot,index,retry,m,prior,test,opp,gothic108,seat113})=>{try{
 if(globalThis.drawEpoch!==epoch){cache.clear();globalThis.drawEpoch=epoch}cache.clear(); Object.assign(training,m);const rand=seed(epoch+'/'+index+'/'+retry);const group=sets[(index+(test?0:m.generation))%sets.length];const j=gothic108?{scen:"fleet",atk:0,kind:"preset",caps:[1000,1000],keys:["gothic","gothic"],k:[true,true]}:group[Math.floor(rand()*group.length)];const key=epoch+'/'+index+'/'+retry+'/'+jobId(j);Math.random=seed(key);const mat=materialize(j);if(mat.gap)throw Error(mat.gap);
 if(gothic108){if(mat.pts.some(p=>p!==1000)||!src.includes('globalThis.labMove(s,x,z,yaw,G)'))throw Error('invalid mirror '+mat.pts);mat.lists[1]={...copy(mat.lists[0]),team:1};a.G.build={lists:mat.lists};if(mat.lists.some(b=>a.buildWhy(b)))throw Error('invalid muster')}
 const rows=[];genome=test?0:Math.floor(slot/10);
 for(let side=0;side<2;side++){if(seat113!=null&&seat113!==side)continue;
 const pol=side?[...opp].reverse():opp;labSide=side;traces=[];weights=pol.map(p=>{const model=p.startsWith('old')?prior:m;p=p.replace(/^old/,'');if(p==='normal'||p==='ev')return null;return model.value.map((v,i)=>(p==='learned'?0:model.population[genome][i])+(p==='genetic'?0:v*.25))});
 context(j.scen,j.atk,j.scen==='fleet'?j.caps[0]:1000);Math.random=seed(key+'/battle');const B=globalThis.bfgBench={scen:j.scen,left:1,lists:mat.lists&&copy(mat.lists)};globalThis.bfgAtk=j.atk;globalThis.bfgMind=pol.map(p=>p==='ev'?'ev':'heur');a.newGame();await a.scenarioPhase();await new Promise(r=>setImmediate(r));const win=/^SEAT([01]) WINS/.exec(a.G.result);if(!B.done||(!win&&a.G.result!=='STALEMATE'))throw Error('incomplete '+j.scen);
 if(!traces.flat().every(Number.isFinite))throw Error('invalid traces');rows.push({id:key+'/'+side,slot,opp,j,lists:mat.lists,winner:win?+win[1]:null,learning:{objective:true,generation:m.generation,genome,labSide,traces:test?[]:traces}})
 }parentPort.postMessage(rows)
 }catch(e){parentPort.postMessage({error:String(e)})}})
}
// Trials run on exact spend and unchanged Normal. Re-muster every list before both legs.
if(action==='fleetlab'){
 const roster=(id,t)=>{context('fleet',0,1000);return preset(t,id)}
 async function pair(build,enemy,tag,trial=0,width=0){let out=0;for(const side of [0,1]){context('fleet',0,1000);const lists=[copy(build),copy(enemy)];if(side)lists.reverse();lists.forEach((b,t)=>b.team=t);a.G.build={lists};for(const b of lists)if(a.buildPts(b)!==1000||a.buildWhy(b))throw Error(b.list+' '+a.buildPts(b)+' '+a.buildWhy(b));Math.random=seed(epoch+'/'+tag);const B=globalThis.bfgBench={scen:'fleet',left:1,lists,trials:side?[0,trial]:[trial,0],boundSearch:false,root85:width};globalThis.bfgAtk=0;globalThis.bfgMind=['heur','heur'];a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));if(!B.done)throw Error('unfinished');const m=/^SEAT([01]) WINS/.exec(a.G.result);if(!m&&!/STALEMATE/.test(a.G.result))throw Error(a.G.result);out+=m?Number(+m[1]===side):.5}return out}
 const base=roster('gothic',0),pool=[base];for(let i=0;i<40&&pool.length<6;i++){cache.clear();globalThis.drawEpoch=epoch+'pool'+i;for(const b of draw(0,'gothic',1000,'fleet',0))if(a.buildPts(b)===1000&&pool.length<6)pool.push(b)}
 async function grade(b,n,op,tag,trial,w){let score=0;for(let i=0;i<n;i++)score+=await pair(b,roster(op[i%op.length],1),tag+i,trial,w);return score}
 const scores=[];for(const b of pool)scores.push(await grade(b,+count,['gothic','incursion'],'train'));const selected=pool[scores.indexOf(Math.max(...scores))];console.log('train',scores,selected.units.map(u=>u.ships));for(const b of [base,selected])console.log('holdout',await grade(b,2*count,['bastion','armageddon'],'test'),'/',4*count)
 for(const [t,w] of [[3,0],[4,2],[4,5],[4,12]])console.log('local strategy / width',t,w,await grade(base,2*count,['incursion','armageddon','bastion','gothic'],'trial',t,w),'/',4*count)
}
// Offline Tactica fleet pilot: mutation + logistic surrogate. Never touches live AI.
if(action==='breed96'||action==='equal103'){
 const random=seed(epoch+'/builder'),pick=x=>x[Math.floor(random()*x.length)],sig=b=>b.units.map(u=>JSON.stringify([u.ships,u.up])).sort().join('/'),seen=new Set();
 context('fleet',0,1000);const base=preset(0,'gothic'),pool=[base];seen.add(sig(base));
 function legal(b){context('fleet',0,1000);a.fixAdm(b);return a.buildPts(b)===1000&&!a.buildWhy(b)}
 for(let i=0;i<400&&pool.length<24;i++){cache.clear();globalThis.drawEpoch=epoch+'r'+i;for(const b of draw(0,'gothic',1000,'fleet',0))if(!seen.has(sig(b))&&legal(b)){seen.add(sig(b));pool.push(copy(b))}}
 const hulls=[...new Set(pool.flatMap(b=>b.units.flatMap(u=>u.ships)))];const x=b=>{const ships=b.units.flatMap(u=>u.ships);return [1,...hulls.map(h=>Math.log1p(ships.filter(v=>v===h).length))]};let weights=x(base).map(()=>0);const predict=b=>1/(1+Math.exp(-x(b).reduce((v,k,i)=>v+k*weights[i],0)));
 const log=[];async function score(b,n,test=false){let total=0,results=[];for(let i=0;i<n;i++)for(const side of [0,1]){context('fleet',0,1000);const lists=[copy(b),preset(1,(test?['bastion','armageddon']:['gothic','incursion'])[i%2])];if(side)lists.reverse();lists.forEach((v,t)=>v.team=t);a.G.build={lists};for(const v of lists)if(a.buildPts(v)!==1000||a.buildWhy(v))throw Error('muster');Math.random=seed(epoch+'/'+test+'/'+i);const B=globalThis.bfgBench={scen:'fleet',left:1,lists,trials:[0,0]};globalThis.bfgAtk=0;globalThis.bfgMind=['heur','heur'];a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0));const m=/^SEAT([01]) WINS/.exec(a.G.result);if(!B.done||!m&&a.G.result!=='STALEMATE')throw Error(a.G.result);results.push(m?Number(+m[1]===side):.5);total+=results.at(-1)}return {b,total,results}}
 async function learn(bs){for(const b of bs)log.push(await score(b,4));weights.fill(0);for(let iter=0;iter<180;iter++){let grad=weights.map(w=>-.04*w);for(const row of log){let err=row.total/8-predict(row.b);x(row.b).forEach((k,i)=>grad[i]+=err*k/log.length)}weights=weights.map((w,i)=>w+.25*grad[i])}log.sort((a,b)=>b.total-a.total)}
 await learn(pool.slice(0,10));const kids=[];for(let i=0;i<12000&&kids.length<60;i++){const b=copy(pick(log.slice(0,4)).b),donor=pick(pool);b.units.splice(Math.floor(random()*b.units.length),random()<.5?1:2,copy(pick(donor.units)));if(random()<.5)b.units.push(copy(pick(donor.units)));if(!seen.has(sig(b))&&legal(b)){kids.push(b);seen.add(sig(b))}}
 console.log('pool',pool.length,'children',kids.length);const initial=log[0];kids.sort((a,b)=>predict(b)-predict(a));await learn(kids.slice(0,6));const chosen=log.find(q=>kids.includes(q.b))||log[0];if(action==='equal103'){
 if(kids.length<6||pool.length<16)throw Error('insufficient legal builds');const randomLog=log.filter(q=>!kids.includes(q.b));for(const b of pool.slice(10,16))randomLog.push(await score(b,4));randomLog.sort((a,b)=>b.total-a.total);const holdout=[];for(const b of [base,randomLog[0].b,log[0].b])holdout.push(await score(b,64,true));writeFileSync(file+'.json',JSON.stringify({epoch,randomLog,log,holdout}));console.log('holdout /128',holdout.map(t=>t.total));
 }else{const test=[];for(const b of [base,initial.b,chosen.b])test.push(await score(b,12,true));writeFileSync(file+'.json',JSON.stringify({epoch,hulls,weights,log,test}));console.log('games',log.length*8+144,'test',test.map(r=>r.total),'per48',chosen.b.units.map(u=>u.ships))}
}
