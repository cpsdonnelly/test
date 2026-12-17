# Separate small, current curated-rules search benchmark. Never tunes, never appends to snapshots.
set -u
out=$(mktemp -d /tmp/search907-XXXX);echo "$out";fail=0
unset SNAP VARIED
export WORKERS=3 MATCHES=random:20 SCENS=all GAMEDUMP=1 SEARCH=8,4,3,1
for pair in heur:heur sharp:heur search:sharp;do
 timeout 1800 node sharpbench.mjs compare ${pair%:*} ${pair#*:} 1 eval907 >"$out/$pair.log" 2>&1 || { fail=1;tail -5 "$out/$pair.log"|cut -c1-150;continue; }
 tail -1 "$out/$pair.log"
done
exit $fail
