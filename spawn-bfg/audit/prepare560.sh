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
HOLD=convoy,hidden,gauntlet node eval580/export.mjs snaps arrays27
node -e "let m=require('./arrays27/meta.json'); if(m.rules!==27||m.version!==4||!(m.usable>=20000)||m.oldRules||m.skipped||!m.splits.holdout.positions)throw Error('check data before training')"
FULL565=1 node ../world/audit/seats581.mjs snaps
node ../world/audit/causal580.mjs snaps
FULL565=1 node ../world/audit/split565.mjs snaps arrays27
node eval580/test.mjs arrays27
D=64 L=2 EPOCHS=10 node eval580/train.mjs arrays27 nets/a
node eval580/test.mjs arrays27 nets/a/net.json
node eval580/score566.mjs arrays27 nets/a/net.json > nets/a/frozen.json
node eval580/baselines.mjs arrays27 > nets/baselines.json
D=64 L=0 EPOCHS=10 node eval580/train.mjs arrays27 nets/noAttention
node eval580/test.mjs arrays27 nets/noAttention/net.json
node eval580/score566.mjs arrays27 nets/noAttention/net.json > nets/noAttention/frozen.json
