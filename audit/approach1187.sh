set -u
d=$(mktemp -d /tmp/shell1187.XXXXXX);echo "$d"
f=0
bash audit/group1150.sh >"$d/group" 2>&1 & pid=$!
for n in retention1179;do bash audit/$n.sh >"$d/$n" 2>&1 || f=1;done
node audit/hive971.mjs || f=1
for k in finish1185 approach1187; do
TRACE1187=1 SCENS=fan90026 MATCHES=random:12 WORKERS=3 GAMEDUMP=1 GOALS940=1 timeout 110 node sharpbench.mjs compare sharp heur 1 $k >"$d/$k" 2>&1 || { tail -c700 "$d/$k";f=1;continue; }
python3 - "$d/$k" <<'PY' || f=1
import sys,json,collections
a=[json.loads(x[5:])['hive'] for x in open(sys.argv[1]) if x.startswith('GAME ')];assert len(a)==24
for mind in ['sharp','heur']:
 b=[x for x in a if x.get("path") and x["path"][0][1]==mind];assert len(b)==12;print(collections.Counter(t for x in b for t in x.get("ends",[])),sum(x.get("survived",0) for x in b));print(mind,len(b),collections.Counter(t for x in b for t in x.get('targets',[])),{k:sum(x[k] for x in b) for k in ['raids','attempt','kill','breach']},b[:1])
PY
done
wait $pid || { tail -c700 "$d/group";f=1; }
grep -E "FAIL|error:" "$d/group" && f=1;exit $f
