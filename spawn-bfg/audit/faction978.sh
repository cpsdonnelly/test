set -u
d=$(mktemp -d /tmp/behaviour978-XXXX);echo $d;f=0
for t in guard359 guard400 guard415 lord401 lords403 mark262 mark273 marks428 raid270 raid324 raid398 raider277 warp283 credit420 tau205 ork325 ork328 brood173 escort518 wing275 broodReload174 orders257 orders465 orders589 target528 captain511 helm586 prices212 hulls946 restore977 edit972 preview939 orbit941 contact815 private394 rejoin245 recovery814 extra810;do timeout 35 node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;tail -c 410 $d/$t;f=1; };done;exit $f
