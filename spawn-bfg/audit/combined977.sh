set -u
f=0;d=$(mktemp -d /tmp/restore977-XXXX);echo $d
for t in restore977 position916 edit972 orbit941 practice819 preview939 commit934 rejoin123 rejoin245 private394 recovery814 extra810 cap409 caps370 brood173 brood239 broodReload174 escort518 wing255 wing275 roles377 knight367 radical429 helm586 traits948 equipment950 organ951 crew952 prices212 hulls946 fleet246 fleet256 recon973 exit975 hive971 cross967 d976; do timeout 40 node audit/$t.mjs >$d/$t 2>&1 && echo PASS $t || { echo FAIL $t;head -c 760 $d/$t;f=1; };done
head -c 230 $d/restore977;exit $f
