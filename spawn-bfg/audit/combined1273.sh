set -e
node --check online.js
for t in heading1266 maps1253 duels990 duel391 duelbays1068 damage1086 private394 party1223 privacy1219 fresh1218 backup242 resume277 rejoin245; do echo $t; node audit/$t.mjs; done
bash audit/retention1179.sh
