f=0
node audit/issus1346.mjs || f=1
bash audit/batch1345.sh || f=1
exit $f
