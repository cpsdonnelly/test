set -eu
d=$(mktemp -d);echo $d
for pair in 'sharp heur' 'heur heur'; do SCENS=fan90026 MATCHES=random:8 WORKERS=3 GAMEDUMP=1 GOALS940=1 timeout 90 node sharpbench.mjs compare $pair 1 finish1185 >"$d/$pair" 2>&1;done
python3 - "$d" <<'PY'
import glob,json,sys
for f in glob.glob(sys.argv[1]+'/*'):
 a=[json.loads(x[5:]) for x in open(f) if x.startswith('GAME ')];assert len(a)==16
 print(f,[(k,sum(x['hive'][k] for x in a)) for k in ['attempt','breach','kill','raids']], [x['hive'] for x in a if '/0/' in x['key'] or '/1/' in x['key']][:4])
PY
