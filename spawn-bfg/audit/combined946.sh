set -u
fail=0
for t in hulls946 bio467 field454 crew265 boarding162 orbit941 preview939;do node audit/$t.mjs >/tmp/$t-946 2>&1 && echo PASS $t || { fail=1;tail -16 /tmp/$t-946 |cut -c1-150; };done
EPOCH=33 SAMPLE=10000 node audit/pilots558.mjs /tmp/sweep815.*/snaps/*.gz || fail=1
SCENS=fan80002 MATCHES=random:2 VARIED=1 GOALS940=1 GAMEDUMP=1 WORKERS=2 timeout 110 node sharpbench.mjs compare sharp sharp 1 bal || fail=1
exit $fail
