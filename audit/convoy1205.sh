set -eu
d=$(mktemp -d);echo "$d"
SCENS='fan40111 fan40011' GAMEDUMP=1 GOALS940=1 WORKERS=3 MATCHES=random:8 timeout 120 node sharpbench.mjs compare sharp sharp 1 lanes1205 >$d/log 2>&1 || { tail -c400 $d/log;exit 1; }
grep '^GAME ' $d/log|head -2|cut -c1-510
python3 - "$d/log" <<'PY'
import json,sys
for l in open(sys.argv[1]):
 if l.startswith('GAME '):
  r=json.loads(l[5:]);
  if r['side']==0:print(r['scen'],r['result'],r['turns'],[(s['exit'],s['cargo'])for s in r['progress']])
PY
node audit/sails954.mjs
node audit/convoys1203.mjs
