# Offline only; run from a frozen copy of the Damage Control release with the Sharp bench.
set -eu
export VARIED=1 SHARP922=1 WORKERS=4
ledger=sharp922.ndjson
SCENS=fleet WINW=0 node sharpbench.mjs tune 280 25 "$ledger"
export SCENS='fleet engage raid blockade chance assault bait' WINW=3
node sharpbench.mjs tune 1000 25 "$ledger"
node sharpbench.mjs holdout 100 "$ledger"
