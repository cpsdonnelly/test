// Offline bench and tuner for the sharp AI mind. Never touches the live game. Run from the world root:
//   node sharpbench.mjs compare <mindA> <mindB> <pairs> <seedTag> [weightsJSON]   pooled result over MATCHES
//   node sharpbench.mjs tune <steps> <pairsPerMatch> <ledger.ndjson>                tune the SHARP weights by SPSA (resumes)
//   LEAF=net.json SEARCH=C,K HAND=C,K node sharpbench.mjs match <pairs> <tag> <out.ndjson>   learned evaluation vs hand evaluation, same search (resumes); VERSUS=hard or normal: against that AI, which doesn't search
//   node sharpbench.mjs holdout <pairs> <ledger.ndjson>                            final weights vs defaults on fresh seeds
//   node sharpbench.mjs converge <ledger.ndjson>                                   has the run settled? (ledger only, no games)
//   node sharpbench.mjs progress <pairs> <ledger.ndjson> [back]                    latest weights vs those [back] steps ago
//   node sharpbench.mjs build <list> <candidates> <pairs> <out.ndjson> [weights]   fleet-list search, sharp flying both sides
// Env: WORKERS (default 4), MATCHES (space-separated "listA,listB" pairs; default below), VARIED=1 (each seed musters
// a random legal 1000-pt build of each list instead of its default fleet: needed to learn fleet makeup), SCENS
// (space-separated scenario ids each seed draws from; default fleet).
// A pair plays one seed twice with the two minds swapping sides, so Normal vs Normal scores exactly 50%.
// Fitness is the VP margin (lower noise than wins; running away or holding back costs VP, so cowardice is punished).
import {readFileSync,writeFileSync,existsSync,appendFileSync,mkdirSync} from 'node:fs'
import {loadGame} from './audit/loadgame.mjs'
import {recorder} from './learned/packing.mjs'
import {createHash} from 'node:crypto'
import {RULES_EPOCH} from './learned/rules-epoch.mjs'
import {TRAIN_FAN_SCENS,soloDrill,heldTrial} from './learned/features.mjs'   // SCENS=all also draws every verified fan scenario
import {fileURLToPath} from 'node:url'
import {Worker,isMainThread,parentPort,workerData,threadId} from 'node:worker_threads'
import {episode} from './audit/pilotReference.mjs'
import {tune as pilotTune,resultAt,observe,drawScenario} from './pilotTune.mjs'
import {GOAL_SCENS,liveHard} from './learned/trainingGoals.mjs'
import {SCEN_FAM} from './scenfam.js'
import {readNet,position,guess,value,verdict,pilots,another,mean,FULL,TRY} from './learned/leaf.mjs'
/* Quick checks (about a second) warn at start and never stop the run: batch the full tools/check.sh at the end of a batch of tasks. */
if(isMainThread&&!process.env.GOLDEN&&!process.env.NO_CHECKS){const {spawnSync}=await import('node:child_process');const r=spawnSync('bash',[new URL('./tools/check.sh',import.meta.url).pathname],{env:{...process.env,QUICK:'1'},encoding:'utf8'});if(r.status)console.error('WARNING: quick checks failing; fix before the next push:\n'+(r.stdout||'')+(r.stderr||''))}
const mega=process.env.SHARP922==='1'
const MATCHES=(process.env.MATCHES||'gothic,incursion incursion,gothic gothic,gothic incursion,incursion crusade,greentide greentide,renegades explorator,crusade13 harvest,armageddon hivefleet,bastion corsair,incursion kororvesh,gothic bakka,banisher craftworld,crusade13 gothic,kororvesh'+(mega?' greentide,crusade crusade13,explorator armageddon,harvest bastion,hivefleet incursion,corsair banisher,bakka':'')).split(' ')
// the weights the tuner may move, with their search ranges (see the SHARP comment in game.js)
const BASE={wear:.2,guns:0,threat:2,move:0,risk:.5,brace:1,raid:.5,combo:.15,far:.7,cap:1,torp:1,lock:.1,crit:.5,boom:1,bold:.5,edge:1,flee:.5,reroll:.3,board:1,grip:.5,ram:0,dfire:0,dsafe:0,lead:.7,obj:1,run:.5,stake:1,goal:1,fire:.5,guard:.5,dash:.02}   // keep in step with SHARP in game.js
const SPACE={wear:[0,.6],threat:[0,4],guns:[0,1],brace:[.25,4],move:[0,3],risk:[0,2],raid:[0,2],combo:[0,.6],far:[0,1],cap:[0,3],torp:[0,3],lock:[0,.5],crit:[0,2],boom:[0,2],bold:[-2,2],edge:[0,3],flee:[0,2],reroll:[0,1.5],board:[0,3],grip:[0,2],ram:[0,3],dfire:[-.2,.2],dsafe:[0,.2],lead:[0,1.5],obj:[0,3],run:[0,2],stake:[0,3],goal:[0,3],fire:[0,2],guard:[0,2],dash:[0,.2]}
const FEAT=['car','esc','lan','spd','rng','tor','prow','pts','ecar','eesc','elan','espd','erng','etor','eprow','epts','tors','bays','salv','mine','etors','ebays','esalv','emine']   // SHARP_F in game.js
// The fleet builder's preferences (BUILD=1): how much the tuned side's builder favours (+) or avoids (-) each kind of unit
// when it picks its list. They live in the same weight space, so each gets the scenario x role offsets (#), our faction
// (@) and the enemy faction (!) like every play weight, plus a slope on the points limit (b_x_lim): a context-aware
// builder learned by the same SPSA run. All 0 = the random builder. Unit kinds: carrier, escort, lance share of its guns,
// speed, gun range, torpedoes, armoured prow, big (10+ hits), and n (ships it adds per 100 points)
// How each XR scenario sizes its fleets from the agreed points limit L (14_scenarios.md, Forces). Scenarios not
// listed have fixed forces and keep the game's own values: clash, bait, parol132, navigate, docks, mach, pelu, and
// the capacity-sized gauntlet and hidden. [atk, def]
const half=L=>Math.floor(L/2),same=L=>[L,L]
const XR_LIMITS={breaker:L=>[L,L-30*Math.ceil(L/200)],spaceport:L=>[L,L-150],alien135:L=>[L,Math.floor(L*.75)],chance:L=>[L+250,L],fleet:same,engage:same,escalation:same,iyanden:same,assault:same,domination:same,storm:same,convoy:same,
  clashline:same,rescue:same,surprise136:same,purge:same,strike:same,
  raid:L=>[half(L),L],blockade:L=>[half(L),L],ambush:L=>[half(L),L],rear:L=>[half(L),L],
  daemon131:L=>[half(L),L-100]}          // Chaos: the limit minus 100, plus ten free mines
// Chance Encounter: XR's minimum forces (chanceList235) topped up at random to the limit (chanceFill236)
const BKIND=['car','esc','lan','spd','rng','tor','prow','big','n'],BUILDW=process.env.BUILD==='1'
const playDefaults = {...BASE} // b_* are bench-only, never gameplay defaults
if(BUILDW)for(const k of BKIND){SPACE['b_'+k]=[-2,2];BASE['b_'+k]=0}
// every base weight, and for each of these a slope per fleet feature (limited to +- its range)
const SLOPED=['wear','threat','brace','move','risk','raid','combo','far','cap','torp','lock','crit','bold','flee','board','ram','dfire','dsafe','lead','obj']
// scenarios each seed may draw (SCENS="fleet raid ..."); Fleet Battle alone by default
// every scenario in the game (SCENS=all); a worker checks this against the game's own SCENS and stops if one is missing
const ALL_SCENS='iyanden clash fleet engage raid daemon131 blockade chance assault parol132 bait navigate domination storm convoy clashline ambush rear spaceport rescue surprise136 alien135 purge strike escalation docks breaker mach pelu hidden gauntlet'.split(' ')
/* Battles whose positions are saved: the rulebook's and every finished magazine mission in the training pool. */
const RECORDED=new Set([...ALL_SCENS,...TRAIN_FAN_SCENS].filter(s=>!heldTrial(s)))
const SCEN_LIST=process.env.SCENS==='all'?[...ALL_SCENS,...TRAIN_FAN_SCENS]:(process.env.SCENS||'fleet').split(' ')
if(SCEN_LIST.some(soloDrill)) throw Error('Gunnery Practice is solo, not a training duel')
const workerOptions={}
const blockedTrial=heldTrial
if(SCEN_LIST.some(blockedTrial)) throw Error('Print-only scenario excluded from training: '+SCEN_LIST.filter(heldTrial).join(' '))
// one multiplier per weight per scenario (Fleet Battle included: no scenario is the default), weight#scen = x scales the
// weight by e^x. Only products are ever observed (double a weight, halve its multipliers: the same games), so after
// every tuning step each weight's x are re-centred to sum to zero across the scenarios and the mean moves into the
// weight itself (its base and fleet slopes x e^mean, which leaves every product unchanged). The weight is then the
// geometric mean of what every scenario wants, the common game; x is how far one scenario pulls away from it.
// signed weights (SHARP_SIGNED in game.js) take an additive scenario offset within +-half their range instead
const SIGNED=['bold','dfire',...BKIND.map(k=>'b_'+k)]
// the scenario factor has one level per scenario and role (attacker :a, defender :d): playing one side of a scenario
// doesn't teach the other. One scenario in SCENS still splits by role, so attack and defence can differ there too
const ROLES=['a','d'],SCEN_LEVELS=SCEN_LIST.flatMap(s=>ROLES.map(r=>s+':'+r))
// the scenario factor is hierarchical: family (#F) + sub-family (#S) + scenario, by the scenario code (scenfam.js).
// Each scenario's offsets sum to zero within its sub-family, each sub-family's within its family, and the families' over
// all, with every mean moved one level up; so a level's value is how far it pulls from its parent
const FAM_LEVELS=[...new Set(SCEN_LIST.filter(s=>SCEN_FAM[s]).flatMap(s=>ROLES.map(r=>'F'+SCEN_FAM[s].slice(0,2)+':'+r)))]
const SUB_LEVELS=[...new Set(SCEN_LIST.filter(s=>SCEN_FAM[s]).flatMap(s=>ROLES.map(r=>'S'+SCEN_FAM[s]+':'+r)))]
const SCENW=[...SCEN_LEVELS,...SUB_LEVELS,...FAM_LEVELS].flatMap(s=>Object.keys(SPACE).map(n=>{const r=SPACE[n][1]-SPACE[n][0];return SIGNED.includes(n)?{k:n+'#'+s,lo:-r/2,hi:r/2,scale:r,v0:0}:{k:n+'#'+s,lo:-1,hi:1,scale:2,v0:0}}))
// the faction factors: our faction (@) and the enemy's (!), one offset per weight per faction, for the factions the
// MATCHES lists fly (the sharp mind sits on both seats of a pair, so both sets are the same). A faction never played
// gets no offset at all: an offset no game reads would only random-walk under SPSA and leak noise through the centring.
const LIST_FAC=isMainThread?await new Promise((ok,no)=>{const w=new Worker(fileURLToPath(import.meta.url),workerOptions);w.once('message',m=>{w.terminate();m.error?no(Error(m.error)):ok(m.factions)});w.postMessage({match:'?factions',key:'',minds:[]})}):{}
// MATCHES=random:N: each step (each seed tag) draws N matchups afresh: a pair of factions uniformly from all pairings
// (each faction against each, itself included), then a list of each faction uniformly from the lists that muster a
// legal fleet on either side. Seeded by the tag, so a step replays exactly. A fixed list trains some factions far more
// than others and learns "against Necrons" only from the few factions it pits against them; fresh draws cover every
// pairing evenly over a run at the same cost per step
const RANDN=/^random:\d+$/.test(MATCHES[0]||'')?+MATCHES[0].split(':')[1]:0
const POOL=isMainThread&&RANDN?await new Promise((ok,no)=>{const w=new Worker(fileURLToPath(import.meta.url),workerOptions);w.once('message',m=>{w.terminate();m.error?no(Error(m.error)):ok(m.pool)});w.postMessage({match:'?pool',key:'',minds:[]})}):[]
const ALL_FACS=[...new Set(Object.values(LIST_FAC))].sort(),FACS=isMainThread?(RANDN?[...new Set(POOL.map(id=>LIST_FAC[id]))].sort():[...new Set(MATCHES.flatMap(m=>m.split(',')).map(id=>LIST_FAC[id]))].sort()):[]
const PAIRINGS=FACS.flatMap((f,i)=>FACS.slice(i).map(g=>[f,g]))
const drawMatches=tag=>{const r=seed('draw/'+tag),pick=a=>a[Math.floor(r()*a.length)],of=f=>POOL.filter(id=>LIST_FAC[id]===f);return Array.from({length:RANDN},()=>{let [f,g]=pick(PAIRINGS);if(r()<.5)[f,g]=[g,f];return pick(of(f))+','+pick(of(g))})}
const facParam=(n,k)=>{const r=SPACE[n][1]-SPACE[n][0];return SIGNED.includes(n)?{k,lo:-r/2,hi:r/2,scale:r,v0:0}:{k,lo:-1,hi:1,scale:2,v0:0}}
// MODES="std bag init adj": each game draws its turn structure (game.js ACT_KEYS; seeded by the game's key). With more
// than one, every weight gets an offset per mode (name%a:mode), centred like the faction offsets. Scenarios that force
// the standard turn sequence keep it whatever is drawn
const MODES=(process.env.MODES||'std').split(' ').filter(Boolean),ACT_ALL=['std','bag','init','adj']
if(MODES.some(m=>!ACT_ALL.includes(m)))throw Error('MODES must be from: '+ACT_ALL.join(' '))
const RULEW=MODES.length>1?MODES.flatMap(m=>Object.keys(SPACE).map(n=>facParam(n,n+'%a:'+m))):[]
const FACW=FACS.length>1?FACS.flatMap(f=>Object.keys(SPACE).flatMap(n=>[facParam(n,n+'@'+f),facParam(n,n+'!'+f)])):[]
// fleet-list offsets under each faction (name@L<list> as, name!L<list> against), for factions with more than one list
// trained; centred within the faction, the mean moving into the faction's offset (as scenarios into their sub-family)
const LISTS_T=isMainThread?(RANDN?POOL:[...new Set(MATCHES.flatMap(m=>m.split(',')))]).filter(id=>LIST_FAC[id]):[]
const LIST_GROUPS=FACS.map(f=>[f,LISTS_T.filter(id=>LIST_FAC[id]===f)]).filter(([,ls])=>ls.length>1)
const LISTW=LIST_GROUPS.flatMap(([,ls])=>ls.flatMap(id=>Object.keys(SPACE).flatMap(n=>[facParam(n,n+'@L'+id),facParam(n,n+'!L'+id)])))
if(isMainThread&&process.argv[2]==='tune'&&FACS.length>1){const miss=ALL_FACS.filter(f=>!FACS.includes(f));if(miss.length)console.error('factions with no offsets (no MATCHES list flies them):',miss.join(' '))}
const PARAMS=Object.keys(SPACE).map(k=>({k,lo:SPACE[k][0],hi:SPACE[k][1],scale:SPACE[k][1]-SPACE[k][0],v0:BASE[k]}))
  .concat(SLOPED.flatMap(n=>FEAT.map(f=>({k:n+'_'+f,lo:-(SPACE[n][1]-SPACE[n][0]),hi:SPACE[n][1]-SPACE[n][0],scale:SPACE[n][1]-SPACE[n][0],v0:0})))).concat(SCENW).concat(FACW).concat(LISTW).concat(RULEW)
  .concat(BUILDW?BKIND.map(k=>({k:'b_'+k+'_lim',lo:-2,hi:2,scale:4,v0:0})):[])
// RUN_TAG=<name>: this run's own battles and nudges, so runs on two computers differ and can be combined
const RUN_TAG=process.env.RUN_TAG||''
const seed=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}

/* Diagnostic data belongs to the observer, not to ships or search forks. */
function hiveTrace(){
  const events={},flights=new WeakMap()
  return {
    events,
    move(s,p,ships,turn,mind,distance){
      if(!s.sol971)return
      const hive=ships.find(q=>q.hive971)
      const step=[turn,mind(s.team),s.order||'-',s.silent984?'silent':'open',
        Math.round(distance(s,hive)),Math.round(distance(p,hive)),s.hp]
      ;(events.path??=[]).push(step)
    },
    drop(w,why){
      const flight=flights.get(w)
      if(flight?.end==='active')flight.end=why||new Error().stack.split('\n').slice(3,5).map(x=>x.trim().split(' (')[0]).join('/')
    },
    arrival(w,t){
      const flight=flights.get(w)
      if(flight)flight.end=t.cls
      if(w.from?.sol971)(events.arrivals??=[]).push(t.cls)
    },
    survived(w,t){if(t.hive971&&w.from?.sol971)events.survived=(events.survived||0)+w.sq.length},
    plan(w){if(w.from?.sol971)events.plans=(events.plans||0)+1},
    target(m,goal){if(m.sol971)(events.targets??=[]).push(goal.ship?.cls||'intercept')},
    launch(m,wing){
      if(!m.sol971)return
      const flight={end:wing?'active':'not launched'}
      ;(events.paths??=[]).push(flight)
      if(wing)flights.set(wing,flight)
    }
  }
}

if(!isMainThread){
  const a=await loadGame(['SC', 'drawFacts', 'craftSaves', 'sharpList', 'sharpFac', 'rulesKeys', 'CLASSES', 'POINTS', 'ATK', 'SCENS', 'LISTS', 'chanceList235', 'chanceFill236', 'defaultBuild', 'buildWhy', 'buildPts', 'fixAdm', 'isEsc', 'newGame', 'scenarioPhase', 'G', 'SHARP', 'SHARP_F', 'LIMIT_', 'maxTurns', 'vp', 'judge93', 'ldNow', 'stakes93', 'STAKES93', 'verdictOn93', 'progressValue', 'cloneG', 'exitTravel', 'vipTravel'],{simulation:true})
  // SEARCH=C,K[,top[,z[,obj]]]: (obj = weight on the scenario's verdict in the leaf, default 1, 0 = VP only)
  // the 'search' mind plays C candidate moves per squadron forward K times each (game.js searchPick)
  // SEARCHLOG=1 logs each search pick (to the file DBG names, else stderr)
  globalThis.bfgDbg=process.env.DBG?(...a)=>appendFileSync(process.env.DBG,a.join(' ')+'\n'):(...a)=>process.stderr.write(a.join(' ')+'\n');
  if(process.env.CLONETEST)globalThis.bfgCloneTest=1;
  if(process.env.SEARCH){const [C,K,top,z,obj]=process.env.SEARCH.split(',').map(Number);globalThis.bfgSearch={C,K,top:top||3,z:Number.isFinite(z)?z:1,obj:Number.isFinite(obj)?obj:1,log:!!process.env.SEARCHLOG}}
  if(mega){
    if(Object.keys(playDefaults).some(k=>playDefaults[k]!==a.SHARP[k])||String(a.SHARP_F)!==String(FEAT))throw Error('Sharp wiring changed')
  }
  {const miss=Object.keys(a.SCENS).filter(s=>!ALL_SCENS.includes(s));if(miss.length)throw Error('new scenarios not in ALL_SCENS: '+miss.join(' '))}
  const base={...a.SHARP},copy=x=>JSON.parse(JSON.stringify(x))
  // a random legal build of list id near 1000 points (after curriculum.mjs's draw): the list's own units and fresh
  // single hulls and escort groups, drawn until full, checked by the game's own muster rules; the default if none fits
  // a random legal build of list id at this side's points limit in the scenario (1000 in a Fleet Battle)
  // a unit's kinds for the builder (BKIND), per ship, from the class table
  const kinds=c=>{const h=a.CLASSES[c]||{},ws=h.weapons||[],fp=ws.reduce((x,w)=>x+(w.fp||0),0),ln=ws.reduce((x,w)=>x+(w.lance||0)*2,0)
    return {car:+ws.some(w=>w.bays),esc:+!!h.escort,lan:ln/((fp+ln)||1),spd:((h.speed||20)-20)/10,rng:(Math.max(0,...ws.map(w=>(w.fp||w.lance)?w.range||0:0))-45)/30,tor:+ws.some(w=>w.torp),prow:+((h.armorFront||h.armor)>h.armor),big:+((h.hp||0)>=10)}}
  // the builder's preference for one kind in this game: base + limit slope + scenario x role (+family, sub-family) + factions
  function pref(S,k,team,scen,lim,own,foe){const n='b_'+k,ro=team===a.ATK()?':a':':d',fc=SCEN_FAM[scen]
    return (S[n]||0)+(S[n+'_lim']||0)*(lim-1000)/1000+(S[n+'#'+scen+ro]||0)+(fc?(S[n+'#F'+fc.slice(0,2)+ro]||0)+(S[n+'#S'+fc+ro]||0):0)+(S[n+'@'+own]||0)+(S[n+'!'+foe]||0)}
  function build(team,id,rand,P){const lim=a.LIMIT_(team);if(!(lim>0)||!a.LISTS[id])return null;let def
    // the list's own pool, as in a Fleet Battle: the game's defaultBuild only builds a scenario's chosen list at 1000 points or less
    const before=a.G;try{a.setup({scen:'fleet',auto:true,atk:0});def=a.defaultBuild(team,id,true)}catch{def=null}finally{a.setup(before)}if(!def||def.list!==id)return null;const L=a.LISTS[id],tol=Math.max(50,lim*.05);
    // P (preferences by kind): each pick draws 6 candidate units and takes one by softmax of P . (unit's mean kinds) +
    // P.n x ships per 100 points; no P = uniform, the random builder
    const score=u=>{if(!P)return 0;const ks=u.ships.map(kinds),m=k=>ks.reduce((x,y)=>x+y[k],0)/ks.length,pts=u.ships.reduce((x,c)=>x+(a.LISTS[id].pts?.[c]??a.POINTS[c]??100),0)||1
      return BKIND.reduce((v,k)=>v+(k==='n'?P.n*u.ships.length*100/pts:P[k]*m(k)),0)}
    const choose=pool=>{if(!P)return pool[Math.floor(rand()*pool.length)];const c=Array.from({length:6},()=>pool[Math.floor(rand()*pool.length)]),w=c.map(u=>Math.exp(Math.max(-30,Math.min(30,score(u))))),t=w.reduce((x,y)=>x+y,0);let r=rand()*t;for(let i=0;i<c.length;i++){r-=w[i];if(r<=0)return c[i]}return c.at(-1)}
    for(let t=0;t<300;t++){const b=copy(def);delete b.owner;b.rank=0;b.units=[];b.adm=null;b.cmd=true
      const pool=def.units.concat(L.ships.filter(h=>!a.isEsc(h)).map(h=>({ships:[h]})));for(const h of L.ships)if(a.isEsc(h))pool.push({ships:Array((L.esc?.[0]||2)+Math.floor(rand()*3)).fill(h)})
      for(let j=0;j<60;j++){b.units.push(copy(choose(pool)));if(a.buildPts(b)>lim)b.units.pop()}
      if(lim-a.buildPts(b)>tol)continue;a.fixAdm(b);if(a.buildWhy(b))continue;if(process.env.DEBUG)console.error(id,a.buildPts(b),b.units.map(u=>u.ships.join('+')).join(' '));return b}
    if(process.env.DEBUG)console.error(id,'DEFAULT');return def}
  // the first game of a scenario in a worker plays differently from the same seed played later (scenario code that
  // loads or sets up on first use), so each worker plays one throwaway game of a scenario before any that counts
  const bank=new Map()
  function muster922(team,id,r,scen){
    if(scen==='chance')return a.defaultBuild(team)
    const cap=a.LIMIT_(team)
    // Construct the pool from the intended faction even when the scenario's points differ from Fleet Battle.
    const before=a.G;a.setup({scen:'fleet',auto:true,atk:0});const def=a.defaultBuild(team,id,true);a.setup(before)
    const L=a.LISTS[id],key=[scen,team,id,cap].join('/');if(!bank.has(key)){
      const v=[],seen=new Set(),rnd=seed('rosters922/'+key),pick=a=>a[Math.floor(rnd()*a.length)]
      const pool=def.units.concat(L.ships.filter(h=>!a.isEsc(h)).map(h=>({ships:[h]})))
      for(const h of L.ships)if(a.isEsc(h))for(let size=L.esc?.[0]||2;size<=Math.min(6,L.esc?.[1]||6);size++)pool.push({ships:Array(size).fill(h)})
      for(let t=0;t<240&&v.length<24;t++){
        const b=copy(def);delete b.owner;b.rank=0;b.units=[];b.adm=null;b.cmd=cap>=750||rnd()<.3
        for(let i=0;i<35;i++){b.units.push(pick(pool));const pts=a.buildPts(b);if(pts>cap)b.units.pop();if(pts===cap)break}
        if(!b.units.length||cap-a.buildPts(b)>50)continue
        const z=JSON.stringify(b.units);if(seen.has(z))continue;b.units=copy(b.units);a.fixAdm(b);if(a.buildWhy(b))continue;seen.add(z);v.push(b)
      }
      if(!v.length&&cap===1000&&!a.buildWhy(def))v.push(def)
      bank.set(key,v)
      if(process.env.CHECK922)console.log('MUSTER',key,v.length)
    }
    const v=bank.get(key);if(!v.length)throw Error('no legal roster '+key);return copy(v[Math.floor(r()*v.length)])
  }
  const selectedScenario=({only,key})=>{if(blockedTrial(only))throw Error('Draft or solo trial cannot be a duel fixture: '+only);return only||SCEN_LIST[Math.floor(seed('scen/'+key)()*SCEN_LIST.length)]}
  const warmed=new Set()
  parentPort.on('message',async msg=>{try{if(!msg.gen&&!String(msg.match).startsWith('?'))for(const s of [selectedScenario(msg)])if(!warmed.has(s)){warmed.add(s);await pair({...msg,key:'warm',only:s,seat0:true})}
    parentPort.postMessage(await pair(msg))}catch(e){parentPort.postMessage({error:String(e.stack||e)})}})
  const gameDigest=createHash('sha256').update(readFileSync('game.js')).digest('hex')
  const SNAP=process.env.SNAP,SNAPRATE=+(process.env.SNAPRATE||1),CODE=createHash('sha1').update(readFileSync('game.js')).digest('hex').slice(0,12)
  if(SNAP)mkdirSync(SNAP,{recursive:true})
  const hashKey=s=>{let n=2166136261;for(const c of s)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0}
  const r1=v=>typeof v==='number'?Math.round(v*100)/100:v
  const shipRec=s=>({id:a.G.ships.indexOf(s),team:s.team,cls:s.cls,fac:s.faction,unit:a.G.units.indexOf(s.unit),x:r1(s.x),z:r1(s.z),yaw:r1(s.yaw),hp:s.hp,maxHp:s.maxHp,
    shields:s.shields,down:!!s.shieldsGone,esc:!!s.escort,dead:!!s.dead,hulk:!!s.hulk,out:!!(s.escaped||s.gone),braced:!!s.braced,order:s.order??null,low:!!s.low,
    crits:s.crit?Object.keys(s.crit).filter(k=>s.crit[k]):[],pts:s.pts??null,fixed:!!s.fixed,...statusOf(s)})
  /* What the game knows about a ship beyond its plain fields: how often each part is damaged, upgrades and Marks, upgrades
     spent, the Leadership it would test on now, who is aboard, and which way it must run to win. Left out when there is nothing to say. */
  const statusOf=s=>{const o={},cn=Object.entries(s.crit||{}).filter(([,v])=>v),used=Object.keys(s.upUsed||{}).filter(k=>s.upUsed[k])
   if(cn.length)o.cn=Object.fromEntries(cn.map(([k,v])=>[k,typeof v==='number'?v:1]))
   if(s.ups?.length)o.ups=[...s.ups];if(used.length)o.used=used;if(s.cmd)o.cmd=1
   try{const v=a.ldNow(s);if(Number.isFinite(v))o.ldn=v}catch{}
   if(!s.dead&&!s.off)for(const f of [a.exitTravel,a.vipTravel])try{const t=f(s);if(Number.isFinite(t)){o.way=[r3(t),r3(f(s,s.x+.5,s.z)-t),r3(f(s,s.x,s.z+.5)-t)];break}}catch{}
   return o}
  const r3=v=>Math.round((v||0)*1e3)/1e3
  /* The mission as it stands: who would win on objectives now and how far along they are (seat 0's view), what losing, crippling or
     freeing each ship would do to it (share of half the fleets' points), rerolls left, and objective markers with their score.
     fork: a search copy about to be thrown away, which may be judged in place. */
  const goalsOf=fork=>{const G=a.G,o={},half=()=>G.ships.reduce((n,s)=>n+(s.fixed?0:s.pts||0),0)/2||1
   o.rr=[0,1].map(t=>G.cmd?.[t]?.rerolls??0)
   if(G.relay67?.spots)o.marks={spots:G.relay67.spots.map(p=>[r1(p.x),r1(p.z)]),points:[...(G.relay67.points||[0,0])]}
   try{o.prog=r3(a.progressValue(0))}catch{}
   const had=fork?null:a.STAKES93.get(G)
   try{const e=a.stakes93();if(e){const h=e.half||half(),row=k=>G.ships.map((s,i)=>r3((e[k][i]||0)/h));o.stake=[row('dead'),row('crip'),row('esc'),row('goal')]}}catch{}
   if(!fork){if(had)a.STAKES93.set(G,had);else a.STAKES93.delete(G)}   // play must price ships exactly as it would without the recorder
   try{o.draw=a.drawFacts()}catch{}
   try{o.verdict=fork?a.judge93(0):a.verdictOn93(a.cloneG(G))}catch{}
   return o}
  const terrainOf=()=>(a.G.terrain||[]).map(p=>({kind:p.kind,size:p.size??null,x:r1(p.x),z:r1(p.z),r:r1(p.r),a:r1(p.a),b:r1(p.b),rot:r1(p.rot)}))
  // learned/DESIGN.md: features come from each ship as recorded (its own weapons and stats), not from today's class
  // table; the current VP; and every plain field of the game state and of each ship as a raw dump, so scenario state
  // can be chosen later without replaying the games
  const prim=o=>{const r={};for(const k in o){const v=o[k];if(typeof v==='number'&&Number.isFinite(v))r[k]=r1(v);else if(typeof v==='boolean'||typeof v==='string'&&v.length<=40)r[k]=v}return r}
  const statics=new Map(),fleetSeen=statics
  const staticRec=s=>({cls:s.cls,team:s.team,fac:s.faction,kind:s.kind??null,esc:!!s.escort,speed:s.speed,pivot:s.pivot??null,armorFront:s.armorFront,armor:s.armor,
    armorRear:s.armorRear??null,turrets:s.turrets,shields:s.shields,maxHp:s.maxHp,pts:s.pts??null,base:r1(s.base),
    weapons:(s.weapons||[]).map(w=>({arcs:w.arcs||(w.arc?[w.arc]:[]),range:w.range??null,fp:w.fp??0,lance:w.lance??0,torp:w.torp??0,bays:w.bays??0,mount:w.mount??null,kind:w.kind??null,
      // a weapon's special rules, as the class table's own property names (nova, warp, pulsar, random firepower ...)
      tr:Object.keys(w).filter(k=>!PLAIN_W.has(k)&&w[k])}))})
  const PLAIN_W=new Set(['name','fp','range','lance','mount','bays','loaded','torp','speed','arc','arcs','min','kind'])
  const leafNet=process.env.LEAF?readNet(process.env.LEAF):null,oldNet=process.env.OLD?readNet(process.env.OLD):null,leafStats={netMs:0,handMs:0,leaves:0}
  const NET_MINDS={net:()=>leafNet,old:()=>oldNet},plain=m=>m in NET_MINDS?'search':m
  /* Each side's thinking is timed: netMs is the first mind of the pair, handMs the other. */
  let picking=null,clocked=0
  const clockTo=side=>{const ms=globalThis.bfgSearchStats?.ms||0;if(picking!=null)leafStats[picking?'netMs':'handMs']+=ms-clocked;clocked=ms;picking=side}
  /* Seats a network for each side that flies one. The same search runs for both; its leaves are judged by the side's own
     network, or by the game's hand-written evaluation. HAND=C,K gives the second mind its own search. learn: self-play. */
  const judges=(kinds,side,rec,learn)=>{
   const kind=t=>kinds[side?1-t:t],net=[0,1].map(t=>NET_MINDS[kind(t)]?.()??null),first={snap:null,fleet:new Map()},base=globalThis.bfgSearch
   const pair=s=>s.split(',').map(Number),sizes=[pair(process.env.SEARCH),pair(process.env.HAND||process.env.SEARCH)],quick=pair(process.env.QUICK_SEARCH||'3,2')
   let size=null,full=true;const guesses=new Map()
   globalThis.bfgSearch={...base,get C(){const mine=a.G.actor===side;clockTo(mine);full=!learn||learn.r()<FULL;size=full?sizes[mine?0:1]:quick;guesses.clear();return size[0]},get K(){return size[1]}}
   globalThis.bfgLeaf=(g,team)=>{const J=net[team];if(!J)return null
    const over=g.phase==='over',fleet=new Map(first.fleet),snap=over?{vp:[a.vp(0),a.vp(1)]}:snapshot(1-team,fleet,true);let q
    if(over){const lead=snap.vp[team]-snap.vp[1-team],pts=g.ships.reduce((n,s)=>n+(s.fixed?0:s.pts||0),0)||1,j=a.judge93(team)??Math.sign(lead);q=[j>0?1:0,j?0:1,j<0?1:0,lead/pts]}
    else q=guess(J.net,position(snap,first.snap,{...rec(),fleet:Object.fromEntries(fleet)},J.as))
    const v=value(q);guesses.set(v,q);leafStats.leaves++;return v}
   if(learn)globalThis.bfgPick=(team,lead,list,best)=>{
    const at=learn.snaps?.at(-1),early=a.G.turn*2<=(Number.isFinite(a.maxTurns())?a.maxTurns():10),other=full&&early&&learn.r()<TRY?another(list,best,learn.r):null,chosen=other??best
    if(at&&at.after===1-team){
     const seen=best.vals.map(v=>guesses.get(v)).filter(Boolean)
     if(full&&net[team]&&!at.judged&&seen.length===best.vals.length)at.judged=[0,1,2,3].map(k=>+mean(seen.map(q=>q[k])).toFixed(4))
     ;(at.search??=[]).push([a.G.ships.indexOf(lead),full?1:0,list.indexOf(chosen),other?1:0,list.map(c=>[r1(c.p.x),r1(c.p.z),r1(c.p.yaw),c.lock?1:0,c.vals?.length?+mean(c.vals).toFixed(4):null,c.vals?.length||0])])}
    return chosen}
   return team=>{first.snap??=snapshot(team,first.fleet);for(const [i,s] of a.G.ships.entries())if(!first.fleet.has(i))first.fleet.set(i,staticRec(s))}}
  const snapshot=(team,statics=fleetSeen,fork=false)=>{for(const s of a.G.ships){const i=a.G.ships.indexOf(s);if(!statics.has(i))statics.set(i,staticRec(s))}
   return {turn:a.G.turn,max:a.maxTurns(),after:team,terrain:terrainOf(),vp:[a.vp(0),a.vp(1)],g:prim(a.G),raw:a.G.ships.map(prim),ships:a.G.ships.map(shipRec),blasts:a.G.blasts.map(b=>[r1(b.x),r1(b.z)]),
    mines:(a.G.mines||[]).map(m=>({team:m.team,x:r1(m.x),z:r1(m.z),kind:m.kind??null,fid:sid(m.from),flags:flagsOf(m)})),
    salvos:(a.G.salvos||[]).map(v=>({team:v.team,kind:v.kind,str:v.str,x:r1(v.x),z:r1(v.z),yaw:r1(v.yaw),fid:sid(v.from),fids:(v.parts||[]).map(q=>sid(q?.carrier18||q?.from)).filter(i=>i!=null),flags:flagsOf(v)})),
    waves:(a.G.waves||[]).map(w=>{const sq=Array.isArray(w.sq)?w.sq.map(q=>q.kind??q):[],src=i=>w.parts?.[i]?.carrier18||w.from
     return {team:w.team,x:r1(w.x),z:r1(w.z),sq:Array.isArray(w.sq)?sq.join(','):w.sq??null,n:Array.isArray(w.sq)?w.sq.length:null,
      fids:sq.map((k,i)=>sid(src(i))),saves:sq.map((k,i)=>a.craftSaves(k,src(i),w.parts?.[i]).save),used:(w.saved||[]).filter(Boolean).length,flags:flagsOf(w)}}),...goalsOf(fork)}}
  /* What was done and rolled between two positions, in order: a letter for the action, the ship's number, details, a colon,
     then every die rolled for it (a, b, c are the faces of a D3). Contacts name both launchers and the place, with ! for a salvo still leaving
     its ship: I fighters stop a salvo, G fighters meet craft, H a salvo reaches a ship, A craft reach a ship. A later rules fix can then find the games it touched. Lengths in cm, headings in degrees. */
  const taping=()=>{let text='';const id=o=>sid(o)??'?',cm=v=>Math.round(v*100)/10,deg=v=>Math.round(v*180/Math.PI)
   const how={move:(s,p)=>(p?.pts||[]).slice(1).map((q,i)=>cm(Math.hypot(q[0]-p.pts[i][0],q[1]-p.pts[i][1]))).join()+'@'+[...new Set(p?.yaws||[])].map(deg).join(),
    order:(s,key)=>key,fire:(t,shots)=>shots.map(q=>id(q.m)+'.'+(q.m.weapons||[]).indexOf(q.w)).join(),
    nova:(s,p)=>p?cm(p[0]??p.x)+','+cm(p[1]??p.z):'',salvo:(s,v)=>(v.kind||'plain')+','+v.str+'@'+deg(v.yaw),wave:(s,w)=>(w.sq||[]).map(k=>k.kind??k).join(),
    ...Object.fromEntries(['intercept','dogfight','hit','strike'].map(k=>[k,(s,o)=>id(o.from)+(o.fresh?'!':'')+'@'+cm(o.x)+','+cm(o.z)])),
    raid:(s,t)=>id(t),board:(s,t)=>id(t),leave:()=>'',defend:(s,o)=>(a.G.waves.includes(o)?'wave':a.G.salvos.includes(o)?'salvo':'mine')+cm(o.x)+','+cm(o.z)}
   const letter={move:'M',order:'O',fire:'F',nova:'N',salvo:'T',wave:'W',raid:'R',board:'B',leave:'L',defend:'D',intercept:'I',dogfight:'G',hit:'H',strike:'A'}
   return {act(what,s,more){text+=(text?' ':'')+letter[what]+id(s)+' '+how[what](s,more)+':'},die(v,sides){text+=sides===3?'abc'[v-1]:v},take(){const t=text;text='';return t}}}
  // every ordnance piece names the ship(s) that launched it (their faction, list and weapon rules are in rec.fleet), the
  // save each craft gets (the game's own craftSaves) and its true boolean fields, so new rules reach the data unnamed
  const sid=o=>{const i=o?a.G.ships.indexOf(o):-1;return i<0?null:i}
  const flagsOf=o=>Object.keys(o).filter(k=>o[k]===true).sort()
  let weightsTag=null
  const save=SNAP&&recorder(SNAP+'/w'+Date.now().toString(36)+'-'+process.pid+'-'+threadId)
  async function pair({minds,weights,opp,match,key,varied,gen,fixed,seat0,only,seat922,controlCap,pilot,gen26}){
    // the faction of every list, by sharpFac's rule in game.js (the list's fac, else Imperial or Chaos by its side)
    // the lists that muster a legal 1000-point Fleet Battle fleet on either side: the pool random matchups draw from
    if(match==='?pool'){a.SCENS.fleet.limit=1000;a.setup({scen:'fleet',atk:0,auto:true});const ok=[];for(const id of Object.keys(a.LISTS)){let good=true
      for(const t of [0,1]){let d=null;try{d=a.defaultBuild(t,id,true)}catch{}if(!d||a.buildWhy(d)||build(t,id,seed('pool/'+id))===d&&a.buildWhy(d))good=false}if(good)ok.push(id)}return {pool:ok}}
    if(match==='?build'){a.SCENS.fleet.limit=+(process.env.LIMIT||1000);a.setup({scen:'fleet',atk:0,auto:true});const b=JSON.parse(key);b.team=0;return {why:a.buildWhy(b),def:a.defaultBuild(0,b.list,true)}}   // check a hand-built fleet
    if(match==='?factions')return {factions:Object.fromEntries(Object.entries(a.LISTS).map(([id,L])=>[id,L.fac||(L.side?'chaos':'imperial')]))}
    if(gen){a.SCENS.fleet.limit=1000;a.setup({scen:'fleet',atk:0,auto:true});return {build:build(0,gen,seed('cand/'+key))}}
    const kinds=key==='warm'&&leafNet?minds.map(m=>m==='heur'?m:'sharp'):minds,judged=kinds.some(m=>m in NET_MINDS)   // the throwaway game needs no search
    for(const m of kinds)if(NET_MINDS[m]&&!(NET_MINDS[m]()&&globalThis.bfgSearch))throw Error('the '+m+' mind needs '+(m==='net'?'LEAF':'OLD')+' and SEARCH')
    minds=kinds.map(plain)
    const [L0,L1]=match.split(','),out=[],playedRows=[]
    const oneSearch=globalThis.bfgSearch;if(leafNet){leafStats.netMs=leafStats.handMs=leafStats.leaves=0;globalThis.bfgSearchStats=null;picking=null;clocked=0}
    // a list search (seat0) plays each seed once, the same mind on both sides, and scores seat 0's list
    for(const side of seat922!=null?[seat922]:seat0?[0]:[0,1]){
globalThis.bfgWMemo??=new WeakMap();      for(const k of Object.keys(a.SHARP))if(!(k in base))delete a.SHARP[k];Object.assign(a.SHARP,base,weights||{});globalThis.bfgWEpoch=(globalThis.bfgWEpoch|0)+1;weightsTag=weights?createHash('sha1').update(JSON.stringify(weights)).digest('hex').slice(0,10):'default'
      // a sharp opponent flies its own weights (opp: the frozen copy); minds[0] sits at team `side`
      globalThis.bfgSharpT=null;if(minds[1]==='sharp'&&opp){const T=[];T[side]={...base,...(weights||{})};T[1-side]={...base,...opp};globalThis.bfgSharpT=T}
      const scen=selectedScenario({only,key})
      // LIMITS="500 750 1000 1500 2000": each seed draws its points limit (scenarios with their own limits keep them)
      // Chance Encounter: XR14 "works best between 750 and 1,000"; below 750 almost no list can field its minimum forces
      // (the Blackstone fallback alone is 750), so it draws only from the sizes of 750 and up
      const limPool=(process.env.LIMITS||String(process.env.LIMIT||1000)).split(' ').map(Number),chancePool=limPool.filter(x=>x>=750)
      const pool=scen==='chance'?(chancePool.length?chancePool:[1000]):limPool,LIM=controlCap??pool[Math.floor(seed('limit/'+key)()*pool.length)]
      // points per XR's Forces paragraph: only scenarios that say "agree on a points limit" take the drawn limit L,
      // split between the sides as that scenario says; scenarios with fixed forces keep them (Cruiser Clash, The Bait, ...)
      if(!globalThis.bfgLim0)globalThis.bfgLim0=Object.fromEntries(Object.entries(a.SCENS).map(([k,v])=>[k,{limit:v.limit,limits:v.limits&&{...v.limits}}]))
      for(const [k,v] of Object.entries(globalThis.bfgLim0)){a.SCENS[k].limit=v.limit;if(v.limits)a.SCENS[k].limits={...v.limits}}
      const rule=XR_LIMITS[scen]
      if(rule){const [at,df]=rule(LIM);if(a.SCENS[scen].limits)a.SCENS[scen].limits={atk:at,def:df};else a.SCENS[scen].limit=at}
      a.setup({scen,atk:0,auto:true})
      // scenarios with their own limits muster through the game's random builder: seed it too, so a seed is a seed
      Math.random=seed('muster/'+key)
      // BUILD=1: the tuned side builds with its own preferences, a frozen sharp opponent with the frozen copy's, Normal at random
      const facOf=id=>{const L=a.LISTS[id];return L?.fac||(L?.side?'chaos':'imperial')},ids=[L0,L1]
      // XR's minimum forces from the drawn list; if that list cannot field them at this size, another list of the same
      // faction (XR's own fallback, the Blackstone flagship, is already among each list's flagship options)
      const chanceSide=(t,id,r)=>{const ok=b=>b&&a.buildPts(b)<=a.LIMIT_(t)&&(b.team=t,!a.buildWhy(b))
        for(const k of [id,...Object.keys(a.LISTS).filter(k=>k!==id&&facOf(k)===facOf(id)).sort()]){let b=null;try{b=a.chanceList235(t,k)}catch{}if(ok(b))return a.chanceFill236(b,r)}
        return null}
      const prefsFor=t=>{if(!BUILDW)return null;const own=t===side?minds[0]:minds[1];if(own!=='sharp')return null   // Normal builds at random
        const S=t===side||!opp?{...base,...(weights||{})}:{...base,...opp}
        return Object.fromEntries(BKIND.map(k=>[k,pref(S,k,t,scen,a.LIMIT_(t),facOf(ids[t]),facOf(ids[1-t]))]))}
      // Chance Encounter: if a drawn faction cannot field XR's minimum forces at this size (Necrons at 750, Dark Eldar
      // patrols below 2000), play the smallest larger size where both can, rather than swapping a faction
      if(scen==='chance'&&varied){const can=(t,id)=>[id,...Object.keys(a.LISTS).filter(k=>k!==id&&facOf(k)===facOf(id))].some(k=>{let b=null;try{b=a.chanceList235(t,k)}catch{}return b&&a.buildPts(b)<=a.LIMIT_(t)&&(b.team=t,!a.buildWhy(b))})
        for(const Lc of [LIM,...chancePool.filter(x=>x>LIM).sort((x,y)=>x-y)]){a.SCENS.chance.limits={atk:Lc+250,def:Lc};a.setup({scen,atk:0,auto:true});if([L0,L1].every((id,t)=>can(t,id)))break}}
      const r=seed('fleet/'+key),own=[false,false],lists=[L0,L1].map((id,t)=>{let b=null;
        // XR14 Craftworld Assault. Force the locked defender BEFORE drawing a squadron,
        // even above 1,000 where defaultBuild's general fallback is not a Craftworld roster.
        if(scen==='iyanden'&&t!==a.ATK()){
          own[t]=true
          const list='craftworld',cap=a.LIMIT_(t)
          const legal=q=>q&&q.list===list&&q.units?.length&&a.buildPts(q)>0&&a.buildPts(q)<=cap&&!a.buildWhy(q)
          if(!varied||cap<=1000)b=a.defaultBuild(t,list,true)
          if(varied||!legal(b)){
            try{const candidate=muster922(t,list,r,scen);if(legal(candidate))b=candidate}catch(err){if(process.env.LIMDEBUG)console.error(String(err))}
          }
          if(!legal(b))b=build(t,list,r,prefsFor(t))
          if(!legal(b))throw Error('missing legal Iyanden defender '+key+' '+cap)
          return b
        }
        try{b=scen==='chance'&&varied?chanceSide(t,id,r):mega&&varied&&a.SCENS[scen].limits&&scen!=='assault'?muster922(t,id,r,scen):varied?build(t,id,r,prefsFor(t)):a.defaultBuild(t,id,true)}catch(e){if(process.env.LIMDEBUG)console.error('THROW',scen,t,id,String(e).slice(0,160))}
        // Bench-only. A failed draw is not permission to use a flat 1000-point preset.
        // Pelucidar has no pre-bought Ork roster, its attacks arrive by special rule.
        const cap=a.LIMIT_(t)
        // Fan scenarios with printed fleets: the game's buildPhase replaces these lists.
        if(a.SC()?.fan&&!(cap>0)){own[t]=true;return {list:id,team:t,cmd:false,units:[],adm:null}}
        if(scen==='pelu'&&t===a.ATK()&&cap===0){own[t]=true;return {list:'greentide',team:t,cmd:false,units:[],adm:null}}
        const fits=q=>{if(!q?.units?.length)return false;q.team=t
          if(scen==='daemon131'&&(t===a.ATK()?!['gothic','bastion','bakka','armageddon','explorator','crusade','banisher','banishergk','corsair','craftworld'].includes(q.list):!['incursion','crusade13'].includes(q.list)))return false
          return a.buildPts(q)>0&&a.buildPts(q)<=cap&&!a.buildWhy(q)}
        if(!fits(b)){
          own[t]=true
          const alt=t?'incursion':'gothic'
          if(varied&&scen!=='chance'&&scen!=='clash'){
            for(const list of [...new Set([id,...Object.keys(a.LISTS).filter(k=>facOf(k)===facOf(id)).sort(),alt])]){
              if(scen==='daemon131'&&t!==a.ATK()&&!['incursion','crusade13'].includes(list))continue
              try{const q=muster922(t,list,r,scen);if(fits(q)){b=q;break}}catch(e){if(!String(e).includes('no legal roster'))throw e}
            }
          }
          if(!fits(b))b=a.defaultBuild(t,null,true)
          if(!fits(b)&&varied){for(const list of [alt,'gothic','incursion']){const q=build(t,list,r,null);if(fits(q)){b=q;break}}}
        }
        // some sheets' own starter is for the other seat: any legal stock fleet beats stopping a long run
        if(!fits(b))for(const list of [t?'incursion':'gothic','gothic','incursion','greentide']){let q=null;try{q=a.defaultBuild(t,list,true)}catch{}if(fits(q)){b=q;break}}
        if(!fits(b))throw Error('no valid '+scen+' seat '+t+' '+key+' '+cap+' '+(b?a.buildWhy(b):'empty'))
        if(b.list!==id)own[t]=true;return b}).map(copy);
      if(process.env.LIMDEBUG)console.error('LIM',scen,LIM,[0,1].map(t=>a.LIMIT_(t)+'/'+a.buildPts(lists[t])+(own[t]?'*':'')+':'+lists[t].list+'<'+[L0,L1][t]).join(' '))
      if(fixed){const f=copy(fixed);f.team=0;if(a.buildWhy(f))return {skip:true};lists[0]=f}if(fixed)lists[0]=copy(fixed);lists.forEach((b,t)=>b.team=t);a.G.build={lists}
      // XR14:221. Independently legal draws can have different counts. Leave the Tyranid exception to buildWhy.
      if(scen==='clash'&&lists.some(b=>a.buildWhy(b)==='Clash · match cruiser counts')){
        if(fixed)return {skip:true}
        const n=Math.min(...lists.map(b=>b.units.flatMap(u=>u.ships).length))
        for(const b of lists){b.units=b.units.flatMap(u=>u.ships).slice(0,n).map(c=>({ships:[c]}));b.cmd=false;b.adm=null}
        for(const b of lists){const why=a.buildWhy(b);if(why)throw Error('paired Clash: '+why)}
      }
      // A sheet replaces the pre-draw lists at muster. Only built-in stock rosters use this budget check.
      if(mega&&a.SCENS[scen]){for(const [i,b] of lists.entries()){
        const why=a.buildWhy(b);if(scen==='iyanden'&&(!b.units?.length||why||i!==a.ATK()&&b.list!=='craftworld'))throw Error('invalid Iyanden '+i+' '+key+' '+why);if((why||!b.units.length||a.buildPts(b)>a.LIMIT_(i))&&!(scen==='pelu'&&i===a.ATK()&&a.LIMIT_(i)===0)||scen!=='chance'&&!own[i]&&!(fixed&&i===0)&&b.list!==[L0,L1][i])throw Error('muster '+match+' '+scen+' '+i+' '+why+' '+b.list)
      }}
      if(scen.startsWith("fan"))globalThis.bfgLists={} // no previous leg menu presets consuming a different dice stream
      Math.random=seed(key)
      // SNAP=<dir>: keep positions for training a learned evaluation later. One game in SNAPRATE (default 1: every game; chosen by
      // the seed's key, so the choice doesn't depend on play) records the position after every player turn; at the
      // end the final VP is attached and the game is appended to <dir>/<worker>.ndjson.gz. Each
      // game also keeps its actions and dice (snaps[i].tape); learned/packing.mjs makes it small. Reading only: play is unchanged
      if(SNAP&&!leafNet&&minds.includes("search"))globalThis.bfgSearchStats=null
      const snaps=SNAP&&key!=='warm'&&controlCap==null&&RECORDED.has(scen)&&hashKey(key+'/'+side)%SNAPRATE===0?[]:null;statics.clear()
      /* A game whose end condition can't trigger (Cold Passage after a rift took the Soul of Hate) once ran to turn 1,000 and filled memory. Stop any game past this cap; the tuner scores it as a draw and goes on. */
      const capNow=()=>{const mt=+a.maxTurns();return +process.env.TURNCAP||(Number.isFinite(mt)&&mt>0?Math.max(40,4*mt):60)}
      // Campaign selection may have replaced both fixtures. Keep the roster
      // chosen in buildPhase, not the draft of the enclosing campaign.
      let chapterBudget
      const tape=snaps&&taping();globalThis.bfgTape=tape||null
      globalThis.bfgLeaf=globalThis.bfgPick=null;globalThis.bfgSearch=oneSearch
const learn=gen26&&key!=='warm'?{r:seed('try/'+key+'/'+side),snaps}:null
      const seen=judged?judges(kinds,side,()=>({scen:a.G.scen,ruleset:a.rulesKeys(a.G),lists:lists.map((l,i)=>a.G.fleets?.[i]?.list??l?.list??(i?'incursion':'gothic'))}),learn):null
      globalThis.bfgSnap=team=>{
        seen?.(team)
        if(a.G.turn>40&&a.G.turn>capNow())throw Error('RUNAWAY '+key+' '+a.G.scen+' turn '+a.G.turn)
        snaps?.push({...snapshot(team),tape:tape.take()})
      }
      let balance1338
      if(process.env.SWAP1338&&key!=='warm'){
        if(!['fleet','engage'].includes(scen)||minds.some(m=>m!=='heur')||SNAP)throw Error('balance only')
        if(side)lists.reverse()
        lists.forEach((b,t)=>b.team=t)
        balance1338=lists.map(b=>{const why=a.buildWhy(b);if(why||a.buildPts(b)!==1000)throw Error(b.list+': '+why+' '+a.buildPts(b));return [b.list,a.buildPts(b),createHash('sha1').update(JSON.stringify({...b,team:0})).digest('hex')]})
      }
      globalThis.bfgOwn680=process.env.OWN680==="1";const B=globalThis.bfgBench={resetClock:true,skipDraft:mega,observe:process.env.TRACE1187?hiveTrace():null,seatLabels:['SEAT0','SEAT1'],scen,left:1,lists,trials:[0,0],mode:ACT_ALL.indexOf(MODES[Math.floor(seed('mode/'+key)()*MODES.length)])};globalThis.bfgAtk=0;globalThis.bfgMind=side?[minds[1],minds[0]]:minds
      if(snaps)B.onMuster=chosen=>{
        if(B.playedScenario!==a.G.scen||a.G.scen===scen)return
        if(chapterBudget||chosen.length!==2||!chosen.every((b,i)=>b.team===i))throw Error('unverified chapter order '+key)
        chapterBudget={selected:scen,chapterLists:chosen.map(b=>b.list),muster:chosen.map(b=>a.buildPts(copy(b))),caps:chosen.map((_,i)=>a.LIMIT_(i))}
      }
      a.newGame();await a.scenarioPhase();await new Promise(r=>setTimeout(r,0))
      const lastTape=tape?.take();globalThis.bfgTape=null
      if(!B.done)throw Error('unfinished '+key)
      if(scen==='iyanden'&&(!a.G.ships.some(s=>s.team===1&&!s.fixed)||a.G.fleets?.[1]?.list!=='craftworld'))throw Error('empty or wrong deployed defenders: '+key)
      const m=/^SEAT([01]) WINS/.exec(a.G.result),g=B.games.at(-1)
      // Campaign setup owns the transition; never treat an unrelated result as this fixture's.
      const played=episode(RULES_EPOCH,gameDigest,scen,B,a.G)
      const eligible=played===scen||SCEN_LIST.includes(played)
      const valid=(m||/STALEMATE/.test(a.G.result))&&Number.isFinite(g.vpImp-g.vpChaos)
      if(mega&&(!valid||a.G.scen!==played||!eligible)){
        throw Error(`bad result ${key} ${scen} -> ${a.G.scen} (${played}) ${a.G.result} ${g.vpImp}:${g.vpChaos}`)
      }
      if(pilot)playedRows.push(observe(a,side,key,match,LIM))
      out.push({score:m?Number(+m[1]===side):.5,margin:side?g.vpChaos-g.vpImp:g.vpImp-g.vpChaos})
      if(process.env.GOLDEN&&key!=="warm"){const G=a.G,r=v=>Math.round(v*1e4)/1e4;console.log('GOLDEN '+JSON.stringify({key,side,scen,result:G.result,turn:G.turn,vp:[g.vpImp,g.vpChaos],ships:G.ships.map(s=>[s.cls??s.name,s.team,r(s.x),r(s.z),s.hp,s.dead?1:0,s.gone?1:0,JSON.stringify(s.crit??null)]),blasts:(G.blasts||[]).length,salvos:(G.salvos||[]).length,waves:(G.waves||[]).length}))}
      if(process.env.GAMEDUMP&&key!=="warm")console.error('GAME',JSON.stringify({key,side,scen,balance1338,...(process.env.GOALS940?{objectives:g.objectives,hive:a.G.scen==='fan90026'?{ends:B.observe?.events.paths?.map(k=>k.end),arrivals:B.observe?.events.arrivals,survived:B.observe?.events.survived,path:B.observe?.events.path,plans:B.observe?.events.plans,targets:B.observe?.events.targets,attempt:a.G.ships.some(t=>t.attempt971),breach:a.G.ships.some(t=>t.breach971),kill:a.G.ships.some(t=>t.kill971),raids:a.G.ships.find(t=>t.hive971)?.raids971||0}:undefined,prototype:a.G.scen==='fan70141'?{found:!!a.G.find1075,owner:a.G.prize1075?.team,escaped:!!a.G.prize1075?.escaped,destroyed:!!a.G.prize1075?.dead}:undefined,packet:!!a.G.link731,progress:[0,1].map(t=>{const ships=a.G.ships.filter(s=>s.team===t),count=fn=>ships.filter(fn).length;return {exit:count(s=>s.escaped&&!s.dead),cargo:count(s=>s.freight683&&s.escaped&&!s.dead),boarded:count(s=>s.won714),capitals:count(s=>s.won714&&!s.escort),out:count(s=>s.disengaged&&!s.escaped),alive:count(s=>!s.dead&&!s.disengaged&&!s.off)}})}:{}),turns:g.turns,result:a.G.result,vp:[g.vpImp,g.vpChaos],ships:[0,1].map(t=>a.G.ships.filter(s=>s.team===t&&!s.fixed).length),dead:[0,1].map(t=>a.G.ships.filter(s=>s.team===t&&s.dead).length)}));if(process.env.GAMEDUMP&&a.G.pk)console.error('PK',JSON.stringify({atk:a.ATK(),hp:a.G.pk.hp,max:a.G.pk.maxHp??a.G.pk.hits,charging:a.G.pk.charging,cool:a.G.pk.cool102,hit:a.G.hit102,dead:a.G.pk.dead,x:+a.G.pk.x.toFixed(2),z:+a.G.pk.z.toFixed(2),yaw:+a.G.pk.yaw.toFixed(2),log:a.G.pkLog}))
      if(snaps)globalThis.bfgSnap=null
      if(snaps?.length&&valid&&eligible&&a.G.scen===played&&RECORDED.has(played)){
        if(played!==scen&&!chapterBudget)throw Error('missing chapter muster '+key)
        if(chapterBudget&&!chapterBudget.chapterLists.every((list,i)=>list===a.G.fleets?.[i]?.list))throw Error('chapter fleets changed '+key)
        const budget=chapterBudget??{muster:lists.map(l=>a.buildPts(l)),caps:lists.map((_,i)=>a.LIMIT_(i))}
        const rec={node:process.version,purpose:process.env.GOLDEN?'independent':'candidate',v:2,rules:RULES_EPOCH,ruleset:a.rulesKeys(a.G),code:CODE,key,side,scen:a.G.scen,draw:ids,lists:lists.map((l,i)=>a.G.fleets?.[i]?.list??l?.list??(i?'incursion':'gothic')),...budget,bench:575,
        ...(learn?{gen:gen26,pilots:side?[...kinds].reverse():kinds,nets:[leafNet?.id,oldNet?.id??null]}:minds.includes("search")?{lookahead:{...globalThis.bfgSearch,...globalThis.bfgSearchStats}}:{}),minds:globalThis.bfgMind,weights:weightsTag,turns:g.turns,result:a.G.result,vp:[g.vpImp,g.vpChaos],pts:[0,1].map(t=>a.G.ships.filter(s=>s.team===t&&!s.fixed).reduce((n,s)=>n+(s.pts||0),0)),terrain:snaps[0].terrain,fleet:Object.fromEntries(statics),lastTape,snaps}
        save(rec)}
    }
    if(leafNet){clockTo(null);globalThis.bfgSearch=oneSearch;globalThis.bfgLeaf=globalThis.bfgPick=null}
    return {...(pilot?{played:playedRows}:{}),...(leafNet?{scen:selectedScenario({only,key}),rollouts:globalThis.bfgSearchStats?.rollouts||0,...leafStats}:{}),score:out.reduce((a,o)=>a+o.score,0)/out.length,margin:out.reduce((a,o)=>a+o.margin,0)/out.length}
  }
}else{
  const here=fileURLToPath(import.meta.url),N=+(process.env.WORKERS||4),pool=Array.from({length:N},()=>new Worker(here,workerOptions))
  /* Long runs ran out of RAM: each worker holds about 300 MB, so keep WORKERS within memory, and replace each worker after RECYCLE pairs so a slow leak can't build up. */
  const RECYCLE=+(process.env.RECYCLE||300),used=pool.map(()=>0)
  // play every job (one seeded pair each) across the workers; returns results in job order
  // a tuning battle that crashes is logged and left out like a runaway; more than 1 in 50 stops the run
  // have: results already in hand by job number, not played again; each(i,result) hears every finished pair
  async function run(jobs,{have={},each}={}){const res=Array.from(jobs,(_,i)=>have[i]);let next=0,crashed=0
    await Promise.all(pool.map(async (w,k)=>{while(next<jobs.length){const i=next++;if(have[i])continue;if(++used[k]>RECYCLE){await w.terminate();w=pool[k]=new Worker(here,workerOptions);used[k]=1}res[i]=await new Promise(ok=>{const guard=jobs[i].pilot?setTimeout(()=>{console.error('Stalled pair',jobs[i].key);process.exit(2)},1200000):null;const done=m=>{clearTimeout(guard);w.off('message',done);w.off('error',fail);ok(m)},fail=e=>done({error:String(e?.stack||e)});w.on('message',done);w.on('error',fail);if(jobs[i].pilot&&mega&&i%50===0)console.log('pair',jobs[i].key,new Date().toISOString());w.postMessage(jobs[i])});if(/RUNAWAY/.test(res[i].error||'')){console.error(res[i].error.split('\n')[0]+': scored as a draw');res[i]={score:.5,margin:0,runaway:1};await w.terminate();w=pool[k]=new Worker(here,workerOptions);used[k]=0}if(res[i].error&&(jobs[i].pilot||process.env.SKIP_CRASHED)&&++crashed<=Math.max(3,jobs.length/50)){console.error('CRASHED '+jobs[i].key+' '+(res[i].error.split('\n').slice(0,2).join(' '))+': skipped');res[i]={score:.5,margin:0,runaway:1};await w.terminate();w=pool[k]=new Worker(here,workerOptions);used[k]=0}if(res[i].error)throw Error(res[i].error);each?.(i,res[i]);if(jobs[i].review1326)console.log(JSON.stringify({only:jobs[i].only,mind:jobs[i].minds[0],...res[i]}))}}))
    return res}
  const stat=v=>{const m=v.reduce((a,b)=>a+b,0)/v.length,se=Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/(v.length*(v.length-1)));return {m,se}}
  const fixtures=(tag,pairs)=>RANDN?drawMatches(tag).flatMap((match,j)=>Array.from({length:pairs},(_,i)=>({match,key:tag+'/'+j+'/'+match+'/'+i}))):MATCHES.flatMap(match=>Array.from({length:pairs},(_,i)=>({match,key:tag+'/'+match+'/'+i})))
  // tuning fitness: VP margin per 100, plus WINW x (score - 1/2) x 2 (set WINW=1 with objective scenarios in SCENS)
  const WINW=+(process.env.WINW||0),fit=x=>x.margin/100+WINW*(x.score-.5)*2
  const evaluate=(minds,weights,fx,opp)=>run(fx.map(f=>({...f,minds,weights,opp,varied:process.env.VARIED==='1'})))
  // the tuner's opponents: OPP=heur (Normal, the default), sharp (a frozen copy of sharp) or mix (alternate pairs). The
  // frozen copy holds still for the whole run, so the target doesn't move: OPPW=<ledger or JSON> names its weights, else
  // the weights the run started from. Against Normal alone the tuner learns Normal's blind spots; the frozen copy makes
  // it learn play that beats a sharp opponent too
  const OPP=process.env.OPP||'heur'
  // GOALW=2: tuning draws a mission with a goal twice as often as a plain battle. START=hard: begin from, and spar with,
  // the weights the live Hard AI flies; without it a run begins from the untuned defaults.
  const GOALW=+(process.env.GOALW||1),START=process.env.START||'defaults'
  if(!Number.isInteger(GOALW)||GOALW<1||!['defaults','hard'].includes(START))throw Error('GOALW is a whole number from 1, START is defaults or hard')
  const loadW=s=>{if(s.trim().startsWith('{'))return JSON.parse(s);const last=JSON.parse(readFileSync(s,'utf8').trim().split('\n').at(-1));return last.pilot?JSON.parse(readFileSync(s+'.result','utf8')).weights:last.weights}
  // weights: one set for every fixture, or a function giving each fixture its own
  const versus=(weights,fx,opp,keep)=>run(fx.map((f,i)=>({...f,minds:['sharp',OPP==='heur'?'heur':OPP==='sharp'||i%2?'sharp':'heur'],get weights(){return typeof weights==='function'?weights(i):weights},...(OPP==='heur'?{}:{opp}),varied:process.env.VARIED==='1'})),keep)
  const [mode,...args]=process.argv.slice(2)
  if(mode==='factions'){console.log('trained:',FACS.join(' ')||'(one faction: no faction factor)');console.log('never in MATCHES:',ALL_FACS.filter(f=>!FACS.includes(f)).join(' ')||'none');for(const w of pool)w.terminate();process.exit(0)}
  try{
  if(mode==='review1325'){
    if(process.env.SNAP)throw Error('No training snapshots')
    const {fan678}=await import('./fan678.js'), keys=Object.keys(fan678).filter(k=>!heldTrial(k)).filter(k=>!process.env.RECOVER1325||process.env.RECOVER1325.split(',').includes(k))
    for(const mind of process.env.RECOVER1325?['sharp']:['heur','sharp']){
      const jobs=keys.map(only=>({...fixtures('review1325/'+only,1)[0],only,minds:[mind,'heur']}))
      await run(jobs.map(j=>({...j,review1326:true})))
    }
  }
  if(mode==='pilot-preflight'){
    if(!mega||process.env.SNAP||RULES_EPOCH!==208||SCEN_LIST.length!==209)throw Error('isolated frozen reference required; no snapshots')
    const {collect}=await import('./pilotTune.mjs')
    const {reference,matchedConfig}=await import('./audit/pilotReference.mjs')
    await reference(args[0]);matchedConfig({runtime:process.versions.node,epoch:RULES_EPOCH,code:createHash('sha256').update(readFileSync('game.js')).digest('hex'),scenarios:SCEN_LIST,opponent:OPP,match:MATCHES,modes:MODES,varied:process.env.VARIED,win:WINW})
    const jobs=['fan10211','fan10216','fan50021','fan50501'].map(only=>({key:'warmcheck/'+only,only,match:'gothic,incursion',pilot:true}))
    const left=await versus({risk:.55},jobs,{}),right=await versus({risk:.45},jobs,{})
    const info=collect(left,right,jobs)
    if(info.skipped.length||jobs.some((j,i)=>left[i].played.some(o=>o.scenario===j.only)))throw Error('campaign validation lost a leg')
    console.log('frozen campaign preflight',JSON.stringify(info.seats))
  }
  if(mode==='pools'){
    for(const only of SCEN_LIST){const jobs=fixtures('pool922',1).map(f=>({...f,minds:['sharp','heur'],varied:true,only}));await run(jobs);console.log('ok',only)}
  }
  // Goal missions, one battle from each seat on fixed seeds, all against Normal. Normal and the live Hard never change
  // during a run, so they play once and later checks reuse their record.
  async function goalCheck(weights,past){
    const wdl=res=>[1,.5,0].map(v=>res.filter(q=>q.score===v).length).join('-')
    const maps=SCEN_LIST.filter(s=>GOAL_SCENS.has(s)),foes=['gothic,incursion','incursion,gothic','craftworld,harvest','greentide,bastion']
    const jobs=bot=>maps.flatMap((only,i)=>[0,1].map(seat922=>({only,seat922,match:foes[i%foes.length],key:'goalcheck/'+only+'/'+seat922,varied:true,minds:[bot==='normal'?'heur':'sharp','heur'],weights:bot==='tuned'?weights:bot==='hard'?liveHard():null})))
    let fixed=past
    if(!fixed){const r=await run([...jobs('normal'),...jobs('hard')]),n=r.length/2;fixed={normal:wdl(r.slice(0,n)),hard:wdl(r.slice(n))}}
    return {missions:maps.length,...fixed,tuned:wdl(await run(jobs('tuned')))}
  }
  async function gothic(k,weights,ledger){
    const arms=mode==='tune'&&!BUILDW?['normal','tuned','hard']:['normal','tuned']
    const jobs=[];for(let j=0;j<20;j++)for(const bot of arms)jobs.push({match:'gothic,gothic',key:(mode==='tune'&&!BUILDW?'control2m4545/':'control922/')+k+'/'+j,minds:[bot==='normal'?'heur':'sharp','heur'],weights:bot==='tuned'?weights:bot==='hard'?liveHard():null,seat922:j%2,only:'fleet',controlCap:1000,varied:false})
    const res=await run(jobs);const wdl=arms.map((_,i)=>[1,.5,0].map(score=>res.filter((q,j)=>j%arms.length===i&&q.score===score).length).join('-'))
    const row={games:k*2000,normal:wdl[0],sharp:wdl[1],...(wdl[2]?{hard:wdl[2]}:{})}
    if(arms.length===3){const old=existsSync(ledger+'.checks')?JSON.parse(readFileSync(ledger+'.checks','utf8').split('\n',1)[0]).goals:null
      row.goals=await goalCheck(weights,old&&{normal:old.normal,hard:old.hard})}
    appendFileSync(ledger+'.checks',JSON.stringify({...row,res})+'\n');console.log('CHECKPOINT',JSON.stringify(row))
  }
  if(mode==='selfplay'){
    // One generation's games. LEAF flies the champion, OLD an earlier one. Games go to SNAP; finished pairs to <out>, so it resumes.
    const [pairs,tag,out,gen]=args   // 'pairs' are battles here: the champion against itself plays one game, any other meeting is played from both seats
    if(!process.env.LEAF||!process.env.SEARCH||!process.env.SNAP||!(+gen>0))throw Error('usage: LEAF=net.json [OLD=net.json] SEARCH=C,K SNAP=<dir> node sharpbench.mjs selfplay <pairs> <tag> <out.ndjson> <generation>')
    const head={selfplay:tag,gen:+gen,net:readNet(process.env.LEAF).id,old:process.env.OLD?readNet(process.env.OLD).id:null,rules:RULES_EPOCH,search:process.env.SEARCH,missions:createHash('sha256').update(process.env.SCENS||'').digest('hex').slice(0,8)}
    const past=existsSync(out)?readFileSync(out,'utf8').split('\n').flatMap(l=>{try{return l?[JSON.parse(l)]:[]}catch{return []}}):[]
    if(past.length&&JSON.stringify(past[0])!==JSON.stringify(head))throw Error(out+' was started with other settings: '+JSON.stringify(past[0]))
    appendFileSync(out,past.length?'\n':JSON.stringify(head)+'\n')
    const fx=fixtures(tag,1);while(fx.length<+pairs)fx.push(...fixtures(tag+'/'+fx.length,1));fx.length=+pairs
    const have=Object.fromEntries(past.slice(1).filter(r=>fx[r.i]?.key===r.key).map(r=>[r.i,r]));let done=Object.keys(have).length
    await run(fx.map(f=>{const minds=pilots(seed('pilots/'+f.key)(),!!process.env.OLD);return {...f,minds,seat0:minds[1]==='net',weights:liveHard(),varied:true,gen26:+gen}}),{have,each:(i,r)=>{appendFileSync(out,JSON.stringify({i,key:fx[i].key,...r})+'\n');if(++done%25===0)console.log(new Date().toISOString().slice(5,16),done+' of '+pairs+' battles')}})
    console.log(done+' of '+pairs+' battles played')
  }
  if(mode==='match'){
    // Every finished pair is written at once, so a stopped run carries on from the same command.
    const [pairs,tag,out]=args,versus=process.env.OLD?'old':({normal:'heur',hard:'sharp'})[process.env.VERSUS]??'search',digest=createHash('sha256').update(readFileSync('game.js')).digest('hex').slice(0,12)
    if(!process.env.LEAF||!process.env.SEARCH||!out)throw Error('usage: LEAF=net.json SEARCH=C,K node sharpbench.mjs match <pairs> <tag> <out.ndjson>')
    const head={match:tag,net:readNet(process.env.LEAF).id,...(versus==='search'?{}:{versus:process.env.OLD?readNet(process.env.OLD).id:versus}),rules:RULES_EPOCH,code:digest,search:process.env.SEARCH,hand:process.env.HAND||process.env.SEARCH,matches:process.env.MATCHES||'',scens:process.env.SCENS||'fleet',varied:process.env.VARIED||'',modes:process.env.MODES||'',limits:process.env.LIMITS||process.env.LIMIT||''}
    const past=existsSync(out)?readFileSync(out,'utf8').split('\n').flatMap(l=>{try{return l?[JSON.parse(l)]:[]}catch{return []}}):[]
    if(past.length&&JSON.stringify(past[0])!==JSON.stringify(head))throw Error(out+' was started with other settings: '+JSON.stringify(past[0]))
    if(!past.length)appendFileSync(out,JSON.stringify(head)+'\n');else appendFileSync(out,'\n')
    const fx=fixtures(tag,1);while(fx.length<+pairs)fx.push(...fixtures(tag+'/'+fx.length,1));fx.length=+pairs
    const have=Object.fromEntries(past.slice(1).filter(r=>fx[r.i]?.key===r.key).map(r=>[r.i,r])),rows=Object.values(have)
    const tell=()=>console.log(new Date().toISOString().slice(5,16),rows.length+' of '+pairs+' pairs',JSON.stringify(verdict(rows)))
    if(rows.length)tell()
    await run(fx.map(f=>({...f,minds:['net',versus],weights:liveHard(),varied:process.env.VARIED==='1'})),{have,each:(i,r)=>{const row={i,key:fx[i].key,...r};rows.push(row);appendFileSync(out,JSON.stringify(row)+'\n');if(rows.length%10===0)tell()}})
    tell()
  }
  if(mode==='compare'){const [A,B,pairs,tag,w]=args,fx=fixtures(tag,+pairs).slice(+(process.env.SKIP||0)),r=await evaluate([A,B],w?JSON.parse(w):null,fx,process.env.OPPW?loadW(process.env.OPPW):null);if(process.env.PER)r.forEach((x,i)=>console.error('PAIR',fx[i].key,x.margin))
    const s=stat(r.map(x=>x.score)),v=stat(r.map(x=>x.margin))
    console.log(`${A} vs ${B}: ${r.length*2} games, score ${(100*s.m).toFixed(1)}%${r.length>1?' ±'+(196*s.se).toFixed(1):''}, VP margin ${v.m.toFixed(1)}${r.length>1?' ±'+(1.96*v.se).toFixed(1):' (one pair; no interval)'}`)}
  // the sum-to-zero step above: per weight, the mean of its scenario log-multipliers goes into the weight
  const idx=Object.fromEntries(PARAMS.map((p,i)=>[p.k,i]))
  function centre(u){u=u.slice()
    // one sum-to-zero group per factor: scenarios (#), our faction (@), the enemy's (!); each over the levels trained
    // scenario levels: within each sub-family (mean to the sub-family), unless the scenario has no code (mean to the weight);
    // then sub-families within each family, then families over all. Leaves first, so each mean climbs one level at a time
    const groups=[],lev=s=>s.split(':')[0],role=s=>':'+s.split(':')[1]
    if(SCENW.length){const coded=SCEN_LEVELS.filter(s=>SCEN_FAM[lev(s)]),loose=SCEN_LEVELS.filter(s=>!SCEN_FAM[lev(s)])
      const by=(xs,key)=>{const m=new Map();for(const s of xs){const k=key(s);if(!m.has(k))m.set(k,[]);m.get(k).push(s)}return m}
      for(const [p,xs] of by(coded,s=>'#S'+SCEN_FAM[lev(s)]+role(s)))groups.push({m:xs.map(s=>'#'+s),p})
      for(const [p,xs] of by(SUB_LEVELS,s=>'#F'+s.slice(1,3)+role(s)))groups.push({m:xs.map(s=>'#'+s),p})
      groups.push({m:[...FAM_LEVELS.map(s=>'#'+s),...loose.map(s=>'#'+s)],p:null})}
    for(const [f,ls] of LIST_GROUPS){groups.push({m:ls.map(id=>'@L'+id),p:'@'+f});groups.push({m:ls.map(id=>'!L'+id),p:'!'+f})}
    if(FACW.length){groups.push({m:FACS.map(f=>'@'+f),p:null});groups.push({m:FACS.map(f=>'!'+f),p:null})}
    if(RULEW.length)groups.push({m:MODES.map(m=>'%a:'+m),p:null})
    for(const {m:g,p:par} of groups)for(const n of Object.keys(SPACE)){const xs=g.map(s=>idx[n+s]).filter(i=>i!=null);if(!xs.length)continue
      const m=xs.reduce((a,i)=>a+u[i]*PARAMS[i].scale,0)/xs.length;if(!m)continue
      for(const i of xs)u[i]-=m/PARAMS[i].scale
      if(par){const i=idx[n+par];if(i!=null){const q=PARAMS[i];u[i]=Math.min(q.hi/q.scale,Math.max(q.lo/q.scale,u[i]+m/q.scale))}continue}
      if(SIGNED.includes(n)){const i=idx[n],p=PARAMS[i];u[i]=Math.min(p.hi/p.scale,Math.max(p.lo/p.scale,u[i]+m/p.scale));continue}   // additive: the mean moves into the base
      for(const k of [n,...FEAT.map(f=>n+'_'+f)])if(k in idx){const i=idx[k],p=PARAMS[i];u[i]=Math.min(p.hi/p.scale,Math.max(p.lo/p.scale,u[i]*Math.exp(m)))}}
    return u}
  // New runs only. Existing records stay read-only here; the already running
  // reference is isolated on its own frozen source, not a hot-reload target.
  const digest=s=>createHash('sha256').update(s).digest('hex')
  const pilotConfig=()=>({runtime:process.versions.node,scenarios:SCEN_LIST,modes:MODES,opponent:OPP,win:WINW,epoch:RULES_EPOCH,match:MATCHES,goalWeight:GOALW,start:START,varied:process.env.VARIED,limits:process.env.LIMITS,limit:process.env.LIMIT,cap:process.env.TURNCAP,code:digest(readFileSync('game.js'))})
  if(mode==='pilot-wins'){
    if(BUILDW||!mega||!RANDN||process.env.SNAP||process.env.SEARCH||process.env.OPPW||OPP!=='mix'||process.env.VARIED!=='1'||process.env.SWAP1338||process.env.OWN680)throw Error('isolated mixed pilot confirmation required; no snapshots')
    const {confirm}=await import('./audit/pilotWins.mjs')
    await confirm({args,params:PARAMS,config:pilotConfig(),lists:POOL,factions:LIST_FAC,run,seed,digest})
  }
  if(mode==='tune'&&!BUILDW){
    const [steps,pairs,ledger]=args
    if(SCEN_LIST.some(s=>!TRAIN_FAN_SCENS.includes(s)&&!ALL_SCENS.includes(s)))throw Error('excluded scenario')
    await pilotTune({draw:GOALW>1?key=>drawScenario(seed,key,SCEN_LIST,GOAL_SCENS,GOALW):null,start:START==='hard'?liveHard():null,steps:+steps,pairs:+pairs,ledger,params:PARAMS,seed,fixtures,fit,stat,gothic,mega,digest,
      versus:(weights,fx,frozen,keep)=>versus(weights,fx.map(f=>({...f,pilot:true})),frozen,keep),
      config:pilotConfig()})
  }
  if(mode==='tune'&&BUILDW){
    // SPSA: every step moves all weights at once by +-c of their range (random signs), plays both versions on the same
    // fresh seeds against Normal, and steps every weight toward the better side by the VP-margin difference. Two
    // evaluations a step however many weights. A step moves a weight at most a tenth of its range, so one noisy step
    // can't throw it across the range. The ledger keeps every step; a rerun resumes from its last line.
    const [steps,pairs,ledger]=args,rows=existsSync(ledger)?readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[]
    if(rows[0]?.pilot)throw Error('separate builder ledger required')
    if(mega&&((RANDN||MATCHES.length)*+pairs!==500||process.env.VARIED!=='1'))throw Error('fixture count: 500 pairs a step (20 matchups x 25, or random:100 x 5)')
    if(mega&&rows.length&&rows.length%10===0&&(!existsSync(ledger+'.checks')||JSON.parse(readFileSync(ledger+'.checks','utf8').trim().split('\n').at(-1)).games<rows.length*2000))await gothic(rows.length,rows.at(-1).weights,ledger)
    // FROM=<older ledger>: start a fresh ledger from that run's last weights (an aborted run's are better than the defaults),
    // matched by name, so weights the older run did not have (faction or new scenario offsets) start at their defaults.
    // The step schedule and the seeds carry on from where that run stopped, so it neither re-trains on its seeds nor
    // restarts with large steps that would throw away what it learned
    const from=!rows.length&&process.env.FROM?readFileSync(process.env.FROM,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):null
    const start=rows.length?rows:from||[],K0=rows.length?(rows[0].k0||0):from?(from.at(-1).k0||0)+from.length:0
    if(from)console.error('starting from',process.env.FROM,'step',K0,':',PARAMS.filter(p=>p.k in from.at(-1).weights).length,'weights carried,',PARAMS.filter(p=>!(p.k in from.at(-1).weights)&&/#[^:]+:[ad]$/.test(p.k)&&p.k.replace(/:[ad]$/,'') in from.at(-1).weights).length,'role offsets copied from one scenario offset,',PARAMS.filter(p=>!(p.k in from.at(-1).weights)&&!(p.k.replace(/:[ad]$/,'') in from.at(-1).weights)).length,'new at defaults')
    // a run from before the role split has name#scen: both roles start from it (name#scen:a and :d), as a guess
    const was=k=>{const w=start.at(-1)?.weights;if(!w)return undefined;if(k in w)return w[k];const m=/^(.+#[^:]+):[ad]$/.exec(k);return m&&m[1] in w?w[m[1]]:undefined}
    let u=PARAMS.map(p=>(was(p.k)??p.v0)/p.scale)
    if(mega&&start.length&&start.at(-1).u?.length===u.length)u=start.at(-1).u
    // the frozen opponent is fixed once per ledger (kept beside it), so a resumed run faces the same copy
    let frozen=null;if(OPP!=='heur'){if(existsSync(ledger+'.opp'))frozen=JSON.parse(readFileSync(ledger+'.opp','utf8'));else{frozen=process.env.OPPW?loadW(process.env.OPPW):start.length?start.at(-1).weights:{};writeFileSync(ledger+'.opp',JSON.stringify(frozen))}
      console.error('opponents:',OPP==='mix'?'Normal and frozen sharp, alternating pairs':'frozen sharp only')}
    const val=u=>Object.fromEntries(PARAMS.map((p,i)=>[p.k,+Math.min(p.hi,Math.max(p.lo,u[i]*p.scale)).toFixed(4)]))
    for(let k=rows.length;k<+steps;k++){
      const kk=k+K0,rnd=seed('spsa/'+RUN_TAG+kk),d=PARAMS.map(()=>rnd()<.5?-1:1),c=.1/Math.pow(kk+1,.101),aK=.03/Math.pow(kk+11,.602)
      const fx=fixtures('tune'+RUN_TAG+kk,+pairs),plus=await versus(val(u.map((x,i)=>x+c*d[i])),fx,frozen),minus=await versus(val(u.map((x,i)=>x-c*d[i])),fx,frozen)
      const fp=stat(plus.map(fit)).m,fm=stat(minus.map(fit)).m,diff=stat(plus.map((x,i)=>fit(x)-fit(minus[i])))
      u=u.map((x,i)=>{const p=PARAMS[i],n=x+Math.max(-.1,Math.min(.1,aK*(fp-fm)/(2*c*d[i])));return Math.min(p.hi/p.scale,Math.max(p.lo/p.scale,n))})
      u=centre(u)
      const row={k,k0:K0,fPlus:+(fp*100).toFixed(1),fMinus:+(fm*100).toFixed(1),diffSE:+(diff.se*100).toFixed(1),weights:val(u),u}
      // owner 17 Dec: record games with every step's weights, to graph weight movement against games played (each fixture is two games, seats swapped)
      row.games=2*(plus.length+minus.length);row.gamesTotal=(globalThis.gamesTotal1361??=(start.at(-1)?.gamesTotal??0))+row.games;globalThis.gamesTotal1361=row.gamesTotal
      if(mega){row.trainingGames=2000*(k+1);row.scenarios=SCEN_LIST;row.winWeight=WINW;row.scores=[plus,minus].map(r=>stat(r.map(x=>x.score)).m);if(!u.every(Number.isFinite)||!Number.isFinite(row.diffSE))throw Error('nonfinite step')}
      appendFileSync(ledger,JSON.stringify(row)+'\n');console.log(JSON.stringify({k,fPlus:row.fPlus,fMinus:row.fMinus,diffSE:row.diffSE,scores:row.scores}))
      if(mega&&(k+1)%10===0)await gothic(k+1,row.weights,ledger)}
    console.log('weights',JSON.stringify(val(u)))}
  if(mode==='converge'){
    // has the run settled? Reads the ledger only (no games). SPSA's step sizes shrink by design, so small steps alone prove
    // nothing. Per window of WIN steps (default 50) it reports, over the weights the run tunes (u, each over its range):
    //  path: mean distance each weight travelled; net: mean start-to-end distance; dir = net/path (1 = still drifting one way,
    //  near 0 = jittering in place); moving: share of weights whose net move beats 2% of range and half their path;
    //  signal: share of steps where the +/- versions differed by more than 2 SE (~5% by chance alone at an optimum).
    // "settled" needs two windows in a row with dir < .3, moving < 5% and signal < 10%; then confirm with `progress`.
    const [ledger]=args,W=+(process.env.WIN||50),rows=readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse).filter(r=>r.u?.length===PARAMS.length)
    if(rows.length<W+1)throw Error('need '+(W+1)+' steps of the current weight set, have '+rows.length)
    const R=PARAMS.map(p=>(p.hi-p.lo)/p.scale||1),out=[]
    for(let e=rows.length-1;e-W>=0&&out.length<6;e-=W){const b=e-W,win=rows.slice(b,e+1)
      const path=R.map((r,i)=>win.slice(1).reduce((a,x,j)=>a+Math.abs(x.u[i]-win[j].u[i]),0)/r),net=R.map((r,i)=>Math.abs(win.at(-1).u[i]-win[0].u[i])/r)
      const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,pm=mean(path),nm=mean(net)
      const moving=net.filter((n,i)=>n>.02&&n>path[i]/2).length/net.length,signal=win.slice(1).filter(x=>Math.abs(x.fPlus-x.fMinus)>2*x.diffSE).length/(win.length-1)
      out.unshift({steps:(win[0].k+win[0].k0)+'-'+(win.at(-1).k+win.at(-1).k0),path:+pm.toFixed(4),net:+nm.toFixed(4),dir:+(nm/(pm||1)).toFixed(2),moving:+moving.toFixed(3),signal:+signal.toFixed(2)})}
    for(const o of out)console.log(JSON.stringify(o))
    // every side of every scenario, and each faction (as and against), settles on its own: a defender can find its best
    // play long before the attacker does. Group the weights (common; scenario:a attacker / :d defender; !fac playing as;
    // @fac playing against) and require every group to settle in the last two windows, not just the average.
    const grp=k=>k.includes('#')?'scenario '+k.split('#')[1]:k.includes('%')?'rules '+k.split('%')[1]:k.includes('@')?'as '+k.split('@')[1]:k.includes('!')?'vs '+k.split('!')[1]:'common'
    const groups={};PARAMS.forEach((p,i)=>(groups[grp(p.k)]??=[]).push(i))
    const gstat=(e,i)=>{const b=e-W,path=rows.slice(b+1,e+1).reduce((a,x,j)=>a+Math.abs(x.u[i]-rows[b+j].u[i]),0)/R[i],net=Math.abs(rows[e].u[i]-rows[b].u[i])/R[i];return {path,net}}
    const unsettled=[];for(const [g,ix] of Object.entries(groups)){let bad=false
      for(const e of [rows.length-1,rows.length-1-W]){if(e-W<0){bad=true;break}const st=ix.map(i=>gstat(e,i)),pm=st.reduce((a,x)=>a+x.path,0),nm=st.reduce((a,x)=>a+x.net,0),mv=st.filter(x=>x.net>.02&&x.net>x.path/2).length/st.length
        if(nm/(pm||1)>=.3||mv>=.05)bad=true}
      if(bad)unsettled.push(g)}
    console.log('groups:',Object.keys(groups).length,'· not settled:',unsettled.length?unsettled.slice(0,30).join(', ')+(unsettled.length>30?' …':''):'none')
    const ok=o=>o.dir<.3&&o.moving<.05&&o.signal<.1,settled=out.length>=2&&ok(out.at(-1))&&ok(out.at(-2))&&!unsettled.length
    const top=PARAMS.map((p,i)=>({k:p.k,net:Math.abs(rows.at(-1).u[i]-rows.at(-1-W).u[i])/R[i]})).sort((a,b)=>b.net-a.net).slice(0,8)
    console.log('still moving most:',top.map(t=>t.k+' '+(100*t.net).toFixed(1)+'%').join(', '))
    console.log(settled?'SETTLED: confirm with `progress` (latest vs '+(2*W)+' steps ago); stop if it shows no gain':'NOT SETTLED: keep tuning')}
  if(mode==='progress'){
    // is the run still improving? The latest weights against the ledger's weights BACK steps earlier (default 100), on fresh
    // paired seeds, against the same opponents as tuning. No gain beyond 2 SE plus a settled `converge` = the run is done.
    const [pairs,ledger,back]=args,rows=readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse),b=+(back||100)
    if(rows.length<=b)throw Error('ledger has '+rows.length+' steps, need more than '+b)
    const frozen=OPP==='heur'?null:existsSync(ledger+'.opp')?JSON.parse(readFileSync(ledger+'.opp','utf8')):{},fx=fixtures('progress'+rows.length,+pairs)
    const [old,now]=[await versus(resultAt(rows,rows.length-b),fx,frozen),await versus(resultAt(rows),fx,frozen)],d=stat(now.map((x,i)=>100*(fit(x)-fit(old[i]))))
    console.log(JSON.stringify({from:rows.at(-1-b).k,to:rows.at(-1).k,marginGain:+d.m.toFixed(2),se:+d.se.toFixed(2),improving:d.m>2*d.se}))}
  if(mode==='holdout'){
    // the tuned weights against the defaults on seeds no generation used; adopt only if the gain holds here
    const [pairs,ledger]=args,rows=readFileSync(ledger,'utf8').trim().split('\n').map(JSON.parse),w=resultAt(rows),fx=fixtures(mega?'blind922':'holdout',+pairs)
    const frozen=OPP==='heur'?null:existsSync(ledger+'.opp')?JSON.parse(readFileSync(ledger+'.opp','utf8')):process.env.OPPW?loadW(process.env.OPPW):{}
    // with a frozen opponent the bar is that copy (the incumbent), not the defaults: adopt only what beats what we have
    const [d0,d1]=[await versus(frozen,fx,frozen),await versus(w,fx,frozen)],d=stat(d1.map((x,i)=>100*(fit(x)-fit(d0[i]))))
    if(mega){writeFileSync(ledger+'.blind',JSON.stringify({fx,d0,d1}));console.log('paired score delta',stat(d1.map((x,i)=>x.score-d0[i].score)))}
    const s=k=>stat(k.map(x=>x.score)).m*100
    console.log(JSON.stringify({weights:w,baseline:frozen?'frozen copy':'defaults',defaultScore:+s(d0).toFixed(1),tunedScore:+s(d1).toFixed(1),marginGain:+d.m.toFixed(2),se:+d.se.toFixed(2),adopt:d.m>2*d.se}))}
  if(mode==='build'){
    // fleet-list search for one list, the sharp mind flying both sides so only the list differs: <list> <candidates>
    // <pairs> <out.ndjson> [weightsJSON]. Random legal builds race by successive halving (each round the better half
    // plays twice the pairs, fresh seeds, against random builds of the opponents in MATCHES whose first list is <list>),
    // then the winner plays the list's default build on fresh seeds. Report only: never a points change.
    const [list,cands,pairs,out,w]=args,weights=w?JSON.parse(w):null,opp=RANDN?POOL:MATCHES.filter(m=>m.split(',')[0]===list).map(m=>m.split(',')[1])
    if(!opp.length)throw Error('no MATCHES start with '+list)
    let field=(await run(Array.from({length:+cands},(_,i)=>({gen:list,key:RUN_TAG+list+'/'+i})))).map((r,i)=>({i,build:r.build,fit:0,n:0}))
    for(let round=0,p=+pairs;field.length>1;round++,p*=2){
      for(const c of field){const fx=opp.flatMap(o=>Array.from({length:p},(_,j)=>({match:list+','+o,key:'build'+round+'/'+o+'/'+j})))
        const r=(await run(fx.map(f=>({...f,minds:['sharp','sharp'],weights,varied:true,seat0:true,fixed:c.build})))).filter(x=>!x.skip);c.fit=r.length?stat(r.map(fit)).m:-1e9;c.n=r.length}
      field.sort((a,b)=>b.fit-a.fit);appendFileSync(out,JSON.stringify({round,pairs:p,field:field.map(c=>({i:c.i,fit:+c.fit.toFixed(3),units:c.build.units.map(u=>u.ships.join('+'))}))})+'\n')
      console.log('round',round,field.map(c=>c.i+':'+c.fit.toFixed(2)).join(' '));field=field.slice(0,Math.ceil(field.length/2))}
    const best=field[0],fx=opp.flatMap(o=>Array.from({length:+pairs*4},(_,j)=>({match:list+','+o,key:'buildfinal/'+o+'/'+j})))
    const job=f=>({...f,minds:['sharp','sharp'],weights,varied:true,seat0:true})
    let [rb,rd]=[await run(fx.map(f=>({...job(f),fixed:best.build}))),await run(fx.map(f=>({...job(f),gen:undefined})))];const ok=rb.map(x=>!x.skip);rb=rb.filter((x,i)=>ok[i]);rd=rd.filter((x,i)=>ok[i])
    const d=stat(rb.map((x,i)=>100*(fit(x)-fit(rd[i]))))
    // rd plays a random build each seed (varied), so this is the winner against the average random build
    const row={final:true,i:best.i,units:best.build.units.map(u=>u.ships.join('+')),gainVsRandom:+d.m.toFixed(2),se:+d.se.toFixed(2),better:d.m>2*d.se}
    appendFileSync(out,JSON.stringify(row)+'\n');console.log(JSON.stringify(row))}
  }finally{for(const w of pool)w.terminate()}
}
