set -eu
for t in orbit941 preview939 commit934 boarding162 boarding422 orders465 profiles860; do node audit/$t.mjs |tail -1;done
set -o pipefail
for s in fan70511 fan90103;do SCENS=$s MATCHES=random:2 VARIED=1 GOALS940=1 GAMEDUMP=1 WORKERS=2 timeout 140 node sharpbench.mjs compare sharp sharp 1 bal;done
