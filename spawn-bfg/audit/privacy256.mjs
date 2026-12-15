// Run from the world root: node audit/privacy256.mjs. No persistent writes or platform calls.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {settle} from '../honours.js'
import {citations} from '../citations.js'
const s=fs.readFileSync('online.js','utf8')
function cut(a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i);return s.slice(i,j)}
const code={fresh:cut("const active=[...having('online')]",' const pair=seat')+'return active.includes(peer)',
 active:cut('const r=logbook(),rival=', ' if(!selecting&&!box(\'open\'')+'return !!rival',
 backup:cut('const r=logbook(),rival=', ' if(!selecting&&!box(\'open\'')+'return !!otherLog',
 waiting:cut("const q=[...having('online')].find(o=>o!==seat",'  if(q)')+'return !!q',
 grace:cut('if(!B.end&&!other.online?.quit)for(const q',' grace+=dt;')}
let n=0,violations={}
for(const [path,src] of Object.entries(code)){
 const run=Function('seat','peer','having','logbook','options','unpack','h','me','B','other','books','side',src)
 for(const privateMatch of [true,false])for(const own of [1,null])for(const rival of [1,2,null])for(const mismatch of [false,true]){
 const p=id=>({party:id?{id}:null}),me=p(own),seat={player:me,online:{list:1,salt:11,foe:12,privateMatch,side:0}},peer={player:p(rival),online:{list:1,salt:12,foe:path==='fresh'?0:mismatch?13:11,side:1,privateMatch}}
 peer.signal=peer.online
 const books=[seat,{}],having=k=>k==='online'?(path==='backup'?[seat]:[seat,peer]):[peer]
 const out=run(seat,peer,having,()=>seat.online,[{}],()=>true,{},me,{}, {},books,0)
 const linked=path==='grace'?books[1]===peer:out
 const matches=path==='fresh'||!mismatch,eligible=!privateMatch||!!own&&own===rival
 if(path==='fresh'&&mismatch)continue
 n++;if(matches&&!eligible&&linked)violations[path]=(violations[path]||0)+1
 else assert.equal(linked,matches&&eligible,path)
 }
}
console.log(n,'queue and resume candidate cases; accepted private restores without current same party:',violations)
let cases=0
for(const end of ['Victory','Draw','Defeat','Opponent left'])for(const side of [0,1])for(const privateMatch of [true,false])for(const friends of [true,false])for(const infected of [true,false]){
 const them={},r={last:0,foe:0,splitWins:true,flags:[],friendBattles:4,elo:1000,wins:4,duelWins:4,factions:Array(12).fill(0)}
 globalThis.me={friends:friends?[them]:[]};globalThis.having=()=>[{player:me,ribbons:r}]
 const B={side,books:[0,1].map(i=>({player:i===side?me:them,online:{privateMatch,startElo:1000,infected:i!==side&&infected,list:1,salt:i+5}})),end}
 settle(B);const first=structuredClone(r);settle({...B});assert.deepEqual(first,r)
 const won=end==='Victory',rated=end!=='Opponent left',flag=k=>!!r.flags[citations.indexOf(k)]
 assert.equal(r.elo,won?1016:end==='Defeat'?984:1000);assert.equal(r.duelWins,4+Number(won));assert.equal(flag('friend'),rated&&friends);assert.equal(flag('friendly'),won&&friends);assert.equal(flag('virus'),infected&&won);assert.equal(flag('onlinewin'),won);cases++
}
console.log(cases,'simulated result and immediate duplicate checks')
assert.deepEqual(violations,{},'private reconnect not gated like new pairings (original captains only)')
