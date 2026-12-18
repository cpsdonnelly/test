set -eu
d=$(mktemp -d /tmp/end969-XXXX);echo $d
for script in wide968 batch964 combined958 close960;do bash audit/$script.sh >$d/$script 2>&1 || { tail -15 $d/$script;exit 1; };grep -E 'FAIL|PASS|GAME|checked:|fixtures:|records 211' $d/$script|tail -6;done
