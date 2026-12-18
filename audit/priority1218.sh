set -eu
node --check online.js
for t in party1223 privacy1219 fresh1218 backup242 resume277 rejoin245 duels990 private394 duel391 duelbays1068 damage1086 recovery814 tables1193 delivery167;do node audit/$t.mjs;done
bash audit/retention1179.sh
