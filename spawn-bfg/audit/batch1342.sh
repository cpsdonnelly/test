f=0
for test in locks1342 private1341 edge1340 private394 resume277 backup242 duel391 rejoin245; do node audit/$test.mjs || f=1; done
exit $f
