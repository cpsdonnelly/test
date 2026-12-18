set -eu
bash audit/rematch891.sh |tee /tmp/trace892.log
python3 - "$(head -1 /tmp/trace892.log)" <<'PY'
import json,glob,sys,collections
for f in glob.glob(sys.argv[1]+'/bal-*.log'):
 rows=[json.loads(l[5:]) for l in open(f) if l.startswith('GAME ')];assert len(rows)==24;print(f,collections.Counter(str(r.get('trace892')) for r in rows if not r['side']))
PY
