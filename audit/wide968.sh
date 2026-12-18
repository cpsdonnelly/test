set -u
d=$(mktemp -d /tmp/wide968-XXXX);echo $d
node audit/remaining968.mjs
for t in allied343 base278 base295 boarding422 cap409 caps370 patrol238 gauntlet521 holds517 formations575 contact815 patrol271 pirate326 pirate513 spire290 spire351 support504 swarm463 sword441 hunter430 knight367 radical429 torp588 mark262 mark273 marks428 track388 warp283 hulk505 port555 reserves285 wing275 bridge178 field454 field339 crew184 crew265 roles377 score159; do timeout 35 node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c 300 $d/$t; };done
