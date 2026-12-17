set -eu
for t in preview939 boarding422 practice819 orbit941;do node audit/$t.mjs >/tmp/$t-944;done
SCENS=fan90103 VARIED=1 WORKERS=2 MATCHES=random:2 GOALS940=1 GAMEDUMP=1 timeout 150 node sharpbench.mjs compare sharp sharp 1 bal
