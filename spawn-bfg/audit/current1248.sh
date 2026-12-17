set -eu
before=$(sha256sum game.js fan678.js learned/rules-epoch.mjs)
export MODES=std
sed 's/1237\.md/1248.md/g;s/Epoch 189/Epoch 191/g' audit/core1237.sh | bash
sed 's/1237\.md/1248.md/g;s/matched1239.md/matched1248.md/g;s/Epoch 189/Epoch 191/g' audit/matched1239.sh | bash
test "$before" = "$(sha256sum game.js fan678.js learned/rules-epoch.mjs)" || { echo Changed;exit 1; }
bash audit/combined1241.sh
