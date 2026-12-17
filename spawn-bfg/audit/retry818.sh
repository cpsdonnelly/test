set -eu
export VARIED=1 MATCHES=random:12 WORKERS=2 GAMEDUMP=1 BATCH_PAIR_MS=90000
for code in fan10025 fan10029;do SCENS=$code node sharpbench.mjs compare heur heur 1 bal;done
