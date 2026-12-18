set -u
fail=0
for f in game.js fan678.js; do node --check "$f" || fail=1;done
for f in duel132 duel208 duel391 star877 cost870 profiles860 moon847 practice819 contact815 extra810 recovery814;do echo "$f"; node audit/$f.mjs || fail=1; done
for sc in fan10077 fan70511 fan10516 fan10085 fan90104 fan10506 fan90125 fan30104 fan90121 fan90185 fan50506 fan10511 fan20111 fan30103 fan10073 fan10101 fan10053 fan10021 fan10061 fan10171 fan10103 fan90041 fan90056;do SCENS=$sc MATCHES=random:1 GAMEDUMP=1 node sharpbench.mjs compare heur heur 1 fan || fail=1;done
node --input-type=module -e 'import {boarding795} from "./audit/boarding795.mjs";import {readFileSync} from "node:fs";console.log("boarding",boarding795(readFileSync("game.js","utf8"),(n,e)=>{console.error(n,e);process.exitCode=1}))' || fail=1
exit $fail
