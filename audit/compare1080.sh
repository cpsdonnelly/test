set -e
bash audit/carry1079.sh
node audit/cadia1071.mjs
SCENS=fan30202 MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 65 node sharpbench.mjs compare heur heur 1 bal
