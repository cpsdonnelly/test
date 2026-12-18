set -u
out=$(mktemp -d /tmp/award915-XXXX);echo "$out";fail=0
for t in position916 credit420 trophy568 practice591 practice819 duel183 duel208 duel391 rejoin245 recovery814 extra810;do timeout 140 node audit/$t.mjs >"$out/$t" 2>&1 && echo PASS $t || { fail=1;tail -8 "$out/$t"|cut -c1-150; };done
node --input-type=module <<'JS' || fail=1
import {loadGame} from './audit/loadgame.mjs';import assert from 'node:assert/strict';globalThis.bfgBench={};const a=await loadGame(['newGame','G','hullTrack','hullLoss']);a.newGame();const s={team:0,hp:8,maxHp:8,crit:{},cls:'lunar'};Object.assign(a.G,{ships:[s],pending:null});a.hullLoss(s,1);assert.equal(s.hp,7);assert.equal(a.hullTrack(s),"■■■■■■■□");console.log(a.hullTrack(s));a.G.pending=new Map();a.hullLoss(s,3);assert.equal(s.hp,7);console.log(a.hullTrack(s));assert.equal((a.hullTrack(s).match(/☒/g)||[]).length,3)
JS
exit $fail
