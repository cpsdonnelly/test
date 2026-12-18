set -u
for t in sails954 orbit941 turn947 equipment950;do node audit/$t.mjs >/tmp/$t.954 2>&1 && echo PASS $t || tail -c 750 /tmp/$t.954;done
SCENS=fan40111 MATCHES=random:2 VARIED=1 GOALS940=1 GAMEDUMP=1 WORKERS=2 timeout 100 node sharpbench.mjs compare sharp sharp 1 bal >/tmp/convoy954 2>&1;grep '^GAME ' /tmp/convoy954 |cut -c1-440;tail -c 400 /tmp/convoy954
