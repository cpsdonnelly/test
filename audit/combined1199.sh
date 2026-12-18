set -eu
d=$(mktemp -d /tmp/cohort1199.XXXXXX);echo "$d"
f=0
for script in group1191 faction978;do bash audit/$script.sh >$d/$script 2>&1 || f=1;grep -E 'FAIL|^PASS' $d/$script|tail -6;done
for t in convoys1203 remaining968 deadline1150 allow1151 relief1083 duels990 duelbays1068 damage1086 recovery814 organs1178;do node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { f=1;tail -c500 $d/$t; };done
cat $d/remaining968|head -c500
python3 - <<'PY'
import glob,json,collections
rows=[json.load(open(f)) for f in glob.glob('scenarios/data/*.json')];print('approval',collections.Counter(x.get('approved') for x in rows));print('map absent',[x['code'] for x in rows if not x.get('map')][:18]);assert len(rows)==211
PY
exit $f
