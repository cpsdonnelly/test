set -eu
trap 'echo $? > mix.exit' EXIT
export OPP=mix MATCHES=random:100 SHARP922=1 VARIED=1 SCENS=all WINW=3 WORKERS=4
L=sharp-mix.ndjson
sha256sum --quiet -c source.sha256
sha256sum --quiet -c bench.sha256
node trainerRandom.mjs factions
if ! test -s "$L"; then
 FROM=sharp922.ndjson node trainerRandom.mjs tune 0 5 "$L" > initialMix
 python3 - <<'PY'
import json
old=list(map(json.loads,open('sharp922.ndjson')));w=old[-1]['weights'];o=json.load(open('sharp-mix.ndjson.opp'));v=json.loads(open('initialMix').read().split('weights ')[1]);assert len(old)==293 and o==w and len(w)==488 and len(v)==1710 and all(v[n]==x for n,x in w.items()) and all(v[n]==0 for n in v.keys()-w.keys());print('488 weights checked, 1222 new neutral; opponent verified')
PY
 chmod a-w "$L.opp"
 FROM=sharp922.ndjson node trainerRandom.mjs coverage953
fi
SNAP=snaps SNAPRATE=4 FROM=sharp922.ndjson node trainerRandom.mjs tune 1000 5 "$L" >> mix.log
node trainerRandom.mjs holdout 20 "$L" > mix.holdout
python3 - <<'PY'
import json,subprocess,os
h=json.loads(open('mix.holdout').read().splitlines()[-1]);w=h.pop('weights');print(h,flush=True)
assert h['baseline']=='frozen copy'
if h['adopt'] is True:
 with open('adoptedMix.json','w') as f:json.dump(w,f)
 subprocess.run(['node','trainerRandom.mjs','build','gothic','32','4','gothicMix.ndjson',json.dumps(w,separators=(',',':'))],env={**os.environ,'SCENS':'fleet'},check=True)
PY
