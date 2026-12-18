set -u
CAUSAL_EPOCH=33 node audit/pilot1332.mjs /tmp/sweep815.1fKPAu/snaps & p=$!
bash audit/control1332.sh & c=$!
wait $p; echo pilot=$?;wait $c;echo control=$?
