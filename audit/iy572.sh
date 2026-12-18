set -eu
for lim in 500 750 1000 1500 2000; do
 SHARP922=1 VARIED=1 BUILD=1 LIMITS="$lim" MATCHES='gothic,incursion crusade,armageddon' SCENS=iyanden LIMDEBUG=1 WORKERS=2 node sharpbench.mjs compare heur heur 2 iy572 > /tmp/mirror572.$lim 2>&1
 grep -q '8 games, score 50.0% ±0.0, VP margin 0.0 ±0.0' /tmp/mirror572.$lim
 if grep '^LIM' /tmp/mirror572.$lim | grep -v 'craftworld<'; then exit 1; fi
done
