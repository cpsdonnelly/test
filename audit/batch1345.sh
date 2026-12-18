f=0
node audit/plate1345.mjs || f=1
bash audit/batch1344.sh || f=1
exit $f
