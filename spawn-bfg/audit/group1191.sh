set -eu
out=$(mktemp -d);echo "$out"
f=0
for t in tiers1197 search1075 clash1073 cadia1071 guidus1046 belis1069 pirates1095 commands1066 tomb1160 hive971 prize1159 markers1065 delivery167;do node audit/$t.mjs >"$out/$t" 2>&1 && echo PASS "$t" || { tail -c550 "$out/$t";f=1; };done
bash audit/wide1108.sh >"$out/recovery" 2>&1 || { grep -A4 FAIL "$out/recovery";f=1; }
bash audit/retention1179.sh >"$out/labels" 2>&1 || f=1
if [ "$f" != 0 ];then exit 1;fi
for n in replay323 replay406 tables1193;do node audit/$n.mjs || exit 1;done
for t in decks1072 carrier1064 restore1077 last1120 escort1093;do node audit/$t.mjs || exit 1;done
