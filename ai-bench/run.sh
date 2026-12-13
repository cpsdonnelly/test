#!/bin/bash
# run.sh mindA mindB pairsPerJob prefix  -> 4 jobs over list matchups
B=/tmp/claude-0/s/195335038991/scratchpad/bench; cd /home/user/spawn-bfg
A=$1; O=$2; N=$3; P=$4; shift 4
M=${MATCHES:-"gothic,incursion incursion,gothic gothic,gothic incursion,incursion"}
for L in $M; do node $B/bench.mjs . $A $O $N $P $L | tail -1 & done; wait
