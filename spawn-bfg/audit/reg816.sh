set -e
export WORKERS=1 SCENS=fan10241 GAMEDUMP=1 MATCHES=random:1
node audit/contact815.mjs
for m in heur sharp;do node sharpbench.mjs compare $m heur 1 fan;done
VARIED=1 MATCHES=random:12 node sharpbench.mjs compare heur heur 1 bal
