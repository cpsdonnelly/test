# Run from the isolated epoch 27 bench after collection has finished. No holdout or adoption of Sharp here.
set -eu
[ ! -e EXCLUDED.txt ]
cmp learned/rules-epoch.mjs ../world/learned/rules-epoch.mjs
# Re-export raw snapshots with the corrected feature version in an isolated evaluator.
install -d eval580
cp ../world/learned/*.mjs eval580/
grep -q "RULES_EPOCH = 27" learned/rules-epoch.mjs || { echo superseded; exit 0; }
test -e eval580/node_modules || ln -s ../deps559/node_modules eval580/node_modules
export NODE_PATH="$PWD/deps559/node_modules" BACKEND=wasm
FULL565=1 node ../world/audit/seats581.mjs snaps
node ../world/audit/causal580.mjs snaps
# Independent models: one misses the convoy family, one misses Initiative. Never pool their test scores.
for part in family initiative; do
 data=arrays27-$part; nets=nets-$part
 if [ "$part" = family ]; then export HOLD=convoy,hidden,gauntlet HOLDRULES=''; else export HOLD='' HOLDRULES=a:init; fi
node eval580/export.mjs snaps "$data"
node -e "let m=require('./$data/meta.json'); if(m.rules!==27||m.version!==10||!(m.usable>=20000)||m.oldRules||m.skipped||!m.splits.holdout.positions)throw Error('check data before training')"
FULL565=1 node ../world/audit/split565.mjs snaps "$data"
node eval580/test.mjs "$data"
D=64 L=2 EPOCHS=10 node eval580/train.mjs "$data" "$nets"/a
node eval580/test.mjs "$data" "$nets"/a/net.json
node eval580/score566.mjs "$data" "$nets"/a/net.json > "$nets"/a/frozen.json
node eval580/baselines.mjs "$data" > "$nets"/baselines.json
D=64 L=0 EPOCHS=10 node eval580/train.mjs "$data" "$nets"/noAttention
node eval580/test.mjs "$data" "$nets"/noAttention/net.json
node eval580/score566.mjs "$data" "$nets"/noAttention/net.json > "$nets"/noAttention/frozen.json
done
