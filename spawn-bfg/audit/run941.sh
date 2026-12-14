set -eu
export MATCHES='gothic,incursion incursion,gothic gothic,gothic incursion,incursion crusade,greentide greentide,renegades explorator,crusade13 harvest,armageddon hivefleet,bastion corsair,incursion kororvesh,gothic bakka,banisher craftworld,crusade13 gothic,kororvesh greentide,crusade crusade13,explorator armageddon,harvest bastion,hivefleet incursion,kabal5 expedition,bakka'
export FROM=sharp922.ndjson SHARP922=1 VARIED=1 SCENS=all WINW=3 WORKERS=4
sha256sum --quiet -c freeze.sha256
node trainer941.mjs factions
if ! test -s sharp-fac.ndjson; then
 node trainer941.mjs tune 0 25 sharp-fac.ndjson > initial941
 python3 - <<'PY'
import json
old=[json.loads(l) for l in open('sharp922.ndjson')];w=old[-1]['weights'];v=json.loads(open('initial941').read().split('weights ')[1]);assert len(old)==293 and len(w)==488 and all(v[k]==x for k,x in w.items()) and all(v[k]==0 for k in v.keys()-w.keys()) and len(v)==1710;print(len(w),'identical weights,',len(v)-len(w),'neutral offsets')
PY
fi
node trainer941.mjs tune 1000 25 sharp-fac.ndjson >> train.log
node trainer941.mjs holdout 100 sharp-fac.ndjson > holdout.log
tail -c 270 holdout.log
