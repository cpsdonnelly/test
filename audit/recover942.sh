set -eu
root=$PWD
cd /tmp/frozen907-EA0j
d=/tmp/search907-RHDI/quick942;mkdir -p $d
# Don't warm up every scenario for every isolated seed. Validate against 2 and 3 first.
sed 's/if(!msg.gen\&\&!String(msg.match)/if(false\&\&!msg.gen\&\&!String(msg.match)/' one926.mjs > isolated942.mjs
export MATCHES=random:20 SCENS=all GAMEDUMP=1 SEARCH=8,4,3,1 WORKERS=1
run(){ SKIP=$1 timeout 180 node isolated942.mjs compare search sharp 1 eval907 >$d/$1 2>&1 || echo timeout-$1; }
run 2;run 3
python3 - "$d" <<'PY'
import json,sys,pathlib
d=pathlib.Path(sys.argv[1]);read=lambda f:[json.loads(l[5:]) for l in f.read_text().splitlines() if l.startswith('GAME ')]
for i in ['2','3']:
 r=read(d/i);assert len(r)==2 and all(x in read(d.parent/'search:sharp.log') for x in r)
PY
for i in 0 1 9 10 11 12 13 14 15 16 17 18 19;do run $i;done
cd "$root";python3 audit/search942.py
