set -e
bash audit/batch1093.sh
for s in fan30202 fan70141;do SCENS=$s MATCHES=random:1 WORKERS=2 GAMEDUMP=1 GOALS940=1 timeout 80 node sharpbench.mjs compare sharp sharp 1 bal;done
