#!/bin/bash
# pool.sh mindA mindB pairs prefix tag  (SHARP env passed through) -> pooled result over 12 matchups
B=/tmp/claude-0/s/195335038991/scratchpad/bench; cd /home/user/spawn-bfg
A=$1; O=$2; N=$3; P=$4; T=$5; mkdir -p $B/out/$T; rm -f $B/out/$T/*
M="gothic,incursion incursion,gothic gothic,gothic incursion,incursion crusade,greentide greentide,renegades explorator,crusade13 harvest,armageddon hivefleet,bastion corsair,incursion kororvesh,gothic bakka,banisher"
i=0; for L in $M; do OUT=$B/out/$T/$L.json node $B/bench.mjs . $A $O $N $P $L >/dev/null 2>$B/out/$T/$L.err & i=$((i+1)); if [ $((i%4)) = 0 ]; then wait; fi; done; wait
python3 - $B/out/$T "$T" <<'PY'
import json,glob,sys,math
P=[];M=[];per=[]
for f in sorted(glob.glob(sys.argv[1]+'/*.json')):
  d=json.load(open(f));P+=d['pairs'];M+=d['margins'];per.append((f.split('/')[-1][:-5],sum(d['pairs'])/len(d['pairs'])))
n=len(P);m=sum(P)/n;se=math.sqrt(sum((x-m)**2 for x in P)/(n*(n-1)));vm=sum(M)/n;ve=math.sqrt(sum((x-vm)**2 for x in M)/(n*(n-1)))
print(sys.argv[2],'games',2*n,'score %.1f%% ±%.1f'%(100*m,196*se),'VP %+.1f ±%.1f'%(vm,1.96*ve),' '.join('%s:%.0f'%(k.split(',')[0][:5]+'/'+k.split(',')[1][:5],100*v) for k,v in per))
PY
