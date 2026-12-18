set -u
d=$(mktemp -d /tmp/goals940-XXXX);echo "$d"
export WORKERS=3 MATCHES=random:2 GAMEDUMP=1 GOALS940=1 VARIED=1 BATCH_PAIR_MS=45000
for s in docks fan90125 fan90103 fan70511 fan30102 fan30103 fan30502 fan40011 fan40102 fan40111 fan20111 fan60211 fan80002 iyanden daemon131 bait navigate pelu;do
 timeout 100 env SCENS=$s node sharpbench.mjs compare sharp sharp 1 bal >"$d/$s" 2>&1 || echo failed $s
done
python3 audit/goals940.py "$d"
