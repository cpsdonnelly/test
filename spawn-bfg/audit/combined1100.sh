set -e
bash audit/batch1093.sh
SCENS=fan30202 MATCHES=random:1 WORKERS=2 GOALS940=1 GAMEDUMP=1 timeout 65 node sharpbench.mjs compare sharp sharp 1 bal
