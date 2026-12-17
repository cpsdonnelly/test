set -eu
# In the ORIGINAL frozen pilot folder, never mix game code or epochs.
cd "$1"
r=$(mktemp -d "$PWD/init846.XXXXXX"); echo "$r"
mkdir "$r/snaps"; cp snaps/*.gz "$r/snaps/"
MODES=init SNAPRATE=1 SNAP="$r/snaps" WORKERS=3 SCENS=fleet MATCHES=random:20 node sharpbench.mjs compare sharp heur 1 independent846 > "$r/compare.log"
HOLDRULES=a:init node learned/export.mjs "$r/snaps" "$r/data"
node --input-type=module - "$r" <<'JS'
import fs from 'node:fs';import assert from 'node:assert/strict';const read=f=>JSON.parse(fs.readFileSync(f+'/meta.json')),a=read('datarules'),b=read(process.argv[2]+'/data');assert.deepEqual(a.codes&&Object.keys(a.codes),Object.keys(b.codes));for(const k of ['train','val','test'])assert.deepEqual(a.splits[k],b.splits[k]);assert(b.splits.holdout.positions>0);assert.equal(b.usable-a.usable,40)
JS
node learned/score566.mjs "$r/data" netrules/net.json > "$r/result.json"; cat "$r/result.json"
