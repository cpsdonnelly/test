set -e
bash audit/carry1079.sh
node audit/slots1082.mjs
node audit/lead1085.mjs
node audit/wing983.mjs
node audit/sol1044.mjs
node audit/hive971.mjs
node audit/damage1086.mjs
node audit/relief1083.mjs
node audit/hunt1067.mjs
for t in guidus1046 evac957 d976 cadia1071;do node audit/$t.mjs;done
SCENS=fan30511 MATCHES=random:1 WORKERS=2 GAMEDUMP=1 timeout 65 node sharpbench.mjs compare heur heur 1 bal
